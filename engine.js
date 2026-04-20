/* ═══════════════════════ SIMULATION ENGINE ═══════════════════════ */
/* Pure logic — no DOM references. UI subscribes via callbacks.       */

// ─── Process States ───
const STATES = { NEW: 'NEW', READY: 'READY', RUNNING: 'RUNNING', WAITING: 'WAITING', TERMINATED: 'TERMINATED' };

// ─── State Machine Transitions ───
const STATE_INFO = {
    NEW: {
        color: '#94A3B8', label: 'NEW',
        desc: 'Process has been created but not yet admitted to the ready queue by the OS.',
        transitions: [
            { target: 'READY', action: 'Admitted', desc: 'OS admits the process into the ready queue for scheduling.' }
        ]
    },
    READY: {
        color: '#F59E0B', label: 'READY',
        desc: 'Process is loaded in memory and waiting in the ready queue for CPU time.',
        transitions: [
            { target: 'RUNNING', action: 'Dispatched', desc: 'Scheduler selects this process and dispatches it to the CPU.' }
        ]
    },
    RUNNING: {
        color: '#10B981', label: 'RUNNING',
        desc: 'Process has been dispatched to CPU and instructions are executing.',
        transitions: [
            { target: 'READY', action: 'Interrupt', desc: 'Time slice expired or preempted by higher priority process.' },
            { target: 'WAITING', action: 'I/O Request', desc: 'Process blocked waiting for I/O completion or event.' },
            { target: 'TERMINATED', action: 'Exit', desc: 'Execution completed or fatal exception occurred.' }
        ]
    },
    WAITING: {
        color: '#F59E0B', label: 'WAITING',
        desc: 'Process is blocked, waiting for an I/O operation or event to complete.',
        transitions: [
            { target: 'READY', action: 'I/O Complete', desc: 'I/O operation finished, process returns to ready queue.' }
        ]
    },
    TERMINATED: {
        color: '#F43F5E', label: 'TERMINATED',
        desc: 'Process has completed execution or has been killed. Resources will be reclaimed.',
        transitions: []
    }
};

const LIFECYCLE_PATH = ['NEW', 'READY', 'RUNNING', 'WAITING', 'READY', 'RUNNING', 'TERMINATED'];

// ─── Process Class ───
class Process {
    static nextPid = 1;
    static COLORS = ['#00D4FF', '#7C3AED', '#10B981', '#F59E0B', '#3B82F6', '#F43F5E', '#06B6D4', '#A78BFA'];

    constructor(name, burstTime, arrivalTime = 0) {
        this.pid = Process.nextPid++;
        this.name = name;
        this.burstTime = burstTime;
        this.remainingTime = burstTime;
        this.arrivalTime = arrivalTime;
        this.state = STATES.NEW;
        this.color = Process.COLORS[(this.pid - 1) % Process.COLORS.length];
        this.waitTime = 0;
        this.turnaroundTime = 0;
        this.completionTime = 0;
        this.startTime = -1;
    }
}

// ─── Round-Robin Scheduler ───
class RoundRobinScheduler {
    constructor(quantum = 4) {
        this.quantum = quantum;
        this.processes = [];
        this.readyQueue = [];
        this.currentProcess = null;
        this.currentQuantumLeft = 0;
        this.time = 0;
        this.ganttLog = []; // {pid, name, color, start, end}
        this.completed = [];
        this.running = false;
        this.paused = false;
        this.contextSwitches = 0;
        this.onTick = null; // callback
    }

    addProcess(proc) {
        this.processes.push(proc);
    }

    reset() {
        this.time = 0;
        this.readyQueue = [];
        this.currentProcess = null;
        this.currentQuantumLeft = 0;
        this.ganttLog = [];
        this.completed = [];
        this.running = false;
        this.paused = false;
        this.contextSwitches = 0;
        Process.nextPid = 1;
    }

    getStats() {
        if (this.completed.length === 0) return { avgWait: 0, avgTat: 0, throughput: 0, utilization: 0 };
        const totalWait = this.completed.reduce((s, p) => s + p.waitTime, 0);
        const totalTat = this.completed.reduce((s, p) => s + p.turnaroundTime, 0);
        const n = this.completed.length;
        const busyTime = this.ganttLog.reduce((s, g) => s + (g.end - g.start), 0);
        return {
            avgWait: (totalWait / n).toFixed(2),
            avgTat: (totalTat / n).toFixed(2),
            throughput: this.time > 0 ? (n / this.time).toFixed(2) : 0,
            utilization: this.time > 0 ? Math.min(100, Math.round((busyTime / this.time) * 100)) : 0
        };
    }

    tick() {
        // Admit newly arrived processes
        for (const p of this.processes) {
            if (p.arrivalTime === this.time && p.state === STATES.NEW) {
                p.state = STATES.READY;
                this.readyQueue.push(p);
            }
        }

        // If current process finished its burst or quantum
        if (this.currentProcess) {
            this.currentProcess.remainingTime--;
            this.currentQuantumLeft--;

            if (this.currentProcess.remainingTime <= 0) {
                // Process completed
                this.currentProcess.state = STATES.TERMINATED;
                this.currentProcess.completionTime = this.time + 1;
                this.currentProcess.turnaroundTime = this.currentProcess.completionTime - this.currentProcess.arrivalTime;
                this.currentProcess.waitTime = this.currentProcess.turnaroundTime - this.currentProcess.burstTime;
                this.ganttLog[this.ganttLog.length - 1].end = this.time + 1;
                this.completed.push(this.currentProcess);
                this.currentProcess = null;
            } else if (this.currentQuantumLeft <= 0) {
                // Quantum expired — preempt
                this.currentProcess.state = STATES.READY;
                this.readyQueue.push(this.currentProcess);
                this.ganttLog[this.ganttLog.length - 1].end = this.time + 1;
                this.currentProcess = null;
                this.contextSwitches++;
            }
        }

        // Dispatch next process from ready queue
        if (!this.currentProcess && this.readyQueue.length > 0) {
            this.currentProcess = this.readyQueue.shift();
            this.currentProcess.state = STATES.RUNNING;
            if (this.currentProcess.startTime === -1) this.currentProcess.startTime = this.time;
            this.currentQuantumLeft = this.quantum;
            this.ganttLog.push({
                pid: this.currentProcess.pid,
                name: this.currentProcess.name,
                color: this.currentProcess.color,
                start: this.time,
                end: this.time
            });
        }

        this.time++;

        // Check if simulation is done
        const allDone = this.processes.every(p => p.state === STATES.TERMINATED);
        if (allDone) {
            this.running = false;
        }

        if (this.onTick) this.onTick();
        return !allDone;
    }
}

// ─── Context Switcher ───
class ContextSwitcher {
    constructor() {
        this.step = -1; // -1 = idle, 0-4 = steps
        this.totalSteps = 5;
        this.processA = {
            name: 'Process A', pid: 1024,
            regs: { PC: '0x400A2C', SP: '0x7FFEF', AX: '0x00001', BX: '0x00004' },
            state: 'ACTIVE'
        };
        this.processB = {
            name: 'Process B', pid: 2048,
            regs: { PC: '0x800B1A', SP: '0x7FEE0', AX: '0x00010', BX: '0x00000' },
            state: 'WAITING'
        };
        this.savedRegsA = null;
        this.onChange = null;
    }

    nextStep() {
        if (this.step < this.totalSteps - 1) {
            this.step++;
            this._applyStep();
        } else {
            // At final step — wrap back to idle
            this.step = -1;
            this._reset();
        }
    }

    prevStep() {
        if (this.step > 0) {
            this.step--;
            this._applyStep();
        } else if (this.step === 0) {
            this.step = -1;
            this._reset();
        }
    }

    reset() {
        this.step = -1;
        this._reset();
    }

    _reset() {
        this.processA.state = 'ACTIVE';
        this.processB.state = 'WAITING';
        this.processA.regs = { PC: '0x400A2C', SP: '0x7FFEF', AX: '0x00001', BX: '0x00004' };
        this.processB.regs = { PC: '0x800B1A', SP: '0x7FEE0', AX: '0x00010', BX: '0x00000' };
        if (this.onChange) this.onChange();
    }

    _applyStep() {
        switch (this.step) {
            case 0: // Save PC
                this.processA.state = 'SAVING';
                break;
            case 1: // Save Registers
                this.processA.state = 'SAVED';
                break;
            case 2: // Update PCB
                this.processA.state = 'SAVED';
                this.processB.state = 'LOADING';
                break;
            case 3: // Load Regs
                this.processB.state = 'LOADING';
                break;
            case 4: // Restore PC
                this.processA.state = 'SAVED';
                this.processB.state = 'ACTIVE';
                break;
        }
        if (this.onChange) this.onChange();
    }
}

// ─── Quiz Engine ───
const QUIZ_QUESTIONS = [
    {
        q: 'What happens to the CPU registers during a context switch?',
        options: [
            'They are permanently deleted from memory',
            'They are saved to the PCB of the current process and restored from the next process PCB',
            'They remain unchanged in the CPU',
            'They are reset to zero values'
        ],
        correct: 1,
        explanation: 'During a context switch, the OS saves all CPU registers of the currently running process into its Process Control Block (PCB), then loads the saved registers of the next scheduled process from its PCB.'
    },
    {
        q: 'In Round-Robin scheduling, what happens when a process\'s time quantum expires?',
        options: [
            'The process is terminated immediately',
            'The process moves to the waiting state',
            'The process is preempted and moved to the back of the ready queue',
            'The process gets an additional time quantum'
        ],
        correct: 2,
        explanation: 'When a process\'s time quantum expires in Round-Robin scheduling, the process is preempted (interrupted) and moved to the back of the ready queue, allowing the next process in the queue to execute.'
    },
    {
        q: 'When optimizing context switching overhead in a multi-core environment, which register state minimalization technique is considered most effective?',
        options: [
            'Full Register State Preservation',
            'Lazy FPU Context Saving',
            'Synchronous Thread Blockage',
            'Preemptive Memory Paging'
        ],
        correct: 1,
        explanation: 'Lazy FPU saving defers floating-point register preservation until absolutely necessary, reducing context switching overhead significantly in multi-core environments.'
    },
    {
        q: 'Which process state indicates that a process is waiting for an I/O operation to complete?',
        options: [
            'Ready',
            'Running',
            'Waiting (Blocked)',
            'Terminated'
        ],
        correct: 2,
        explanation: 'The Waiting (or Blocked) state indicates that a process cannot continue execution until an external event (typically I/O completion) occurs. The process is moved out of the ready queue until the event is signaled.'
    },
    {
        q: 'What is the primary purpose of the Process Control Block (PCB)?',
        options: [
            'To store the program source code',
            'To maintain all information needed to manage and track a process',
            'To allocate memory to user applications',
            'To schedule disk I/O operations'
        ],
        correct: 1,
        explanation: 'The PCB is a data structure maintained by the OS for each process. It stores the process state, program counter, CPU registers, memory management info, I/O status, and scheduling information — everything needed to manage the process lifecycle.'
    }
];

class QuizEngine {
    constructor(questions) {
        this.questions = questions;
        this.currentIndex = 0;
        this.answers = new Array(questions.length).fill(-1);
        this.submitted = new Array(questions.length).fill(false);
        this.score = 0;
        this.onChange = null;
    }

    get current() { return this.questions[this.currentIndex]; }
    get isLast() { return this.currentIndex === this.questions.length - 1; }
    get isFirst() { return this.currentIndex === 0; }
    get progress() { return ((this.currentIndex + 1) / this.questions.length) * 100; }
    get allDone() { return this.submitted.every(Boolean); }

    select(optionIndex) {
        if (!this.submitted[this.currentIndex]) {
            this.answers[this.currentIndex] = optionIndex;
            if (this.onChange) this.onChange();
        }
    }

    confirm() {
        if (this.answers[this.currentIndex] === -1) return false;
        if (this.submitted[this.currentIndex]) return true;
        this.submitted[this.currentIndex] = true;
        if (this.answers[this.currentIndex] === this.current.correct) {
            this.score++;
        }
        if (this.onChange) this.onChange();
        return true;
    }

    next() {
        if (this.currentIndex < this.questions.length - 1) {
            this.currentIndex++;
            if (this.onChange) this.onChange();
        }
    }

    prev() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            if (this.onChange) this.onChange();
        }
    }

    reset() {
        this.currentIndex = 0;
        this.answers = new Array(this.questions.length).fill(-1);
        this.submitted = new Array(this.questions.length).fill(false);
        this.score = 0;
        if (this.onChange) this.onChange();
    }
}

// ─── Concurrency Simulator ───
class ConcurrencySimulator {
    constructor(cores = 2) {
        this.cores = cores;
        this.processes = [
            { pid: '0x4F2A', name: 'nginx_worker', state: 'Running', priority: 'High', progress: 85, color: '#10B981', burstTotal: 80 },
            { pid: '0x1B9C', name: 'db_sync_daemon', state: 'Waiting', priority: 'Normal', progress: 42, color: '#F59E0B', burstTotal: 120 },
            { pid: '0x8D31', name: 'cache_flush', state: 'Terminated', priority: 'Low', progress: 100, color: '#F43F5E', burstTotal: 40 },
            { pid: '0xA210', name: 'log_rotator', state: 'Running', priority: 'Normal', progress: 60, color: '#3B82F6', burstTotal: 60 },
            { pid: '0xF4C8', name: 'metrics_agent', state: 'Running', priority: 'High', progress: 30, color: '#7C3AED', burstTotal: 100 }
        ];
        this.timeline = [];
        this._generateTimeline();
    }

    setCores(n) {
        this.cores = n;
        this._generateTimeline();
    }

    _generateTimeline() {
        this.timeline = [];
        const activeProcs = this.processes.filter(p => p.state !== 'Terminated');
        for (let c = 0; c < this.cores; c++) {
            const coreBlocks = [];
            let t = 0;
            // Distribute processes across cores
            const assigned = activeProcs.filter((_, i) => i % this.cores === c);
            for (const p of assigned) {
                const dur = Math.floor(p.burstTotal * (p.progress / 100));
                if (t > 0 && Math.random() > 0.6) {
                    coreBlocks.push({ type: 'gap', start: t, duration: 10 });
                    t += 10;
                }
                coreBlocks.push({ type: 'exec', pid: p.pid, name: p.name, color: p.color, start: t, duration: Math.max(dur, 20) });
                t += Math.max(dur, 20);
            }
            this.timeline.push({ core: c, blocks: coreBlocks, total: t });
        }
    }
}
