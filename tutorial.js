/* ═══════════════════════ INTERACTIVE TUTORIAL SYSTEM ═══════════════════════ */
/* Guided tour: blurred background + crisp spotlight clone + animated cursor */

(function () {
    const style = document.createElement('style');
    style.textContent = `
/* ── Body class just locks scroll; blur is handled by scrim backdrop-filter ── */

/* ── Tutorial Overlay (sits above the blurred content) ── */
.tut-overlay {
    position: fixed; inset: 0; z-index: 10000;
    pointer-events: none; opacity: 0;
    transition: opacity 0.4s ease;
}
.tut-overlay.active { opacity: 1; pointer-events: auto; }

/* Dark scrim with backdrop blur — clip-path cuts a hole for the spotlight */
.tut-scrim {
    position: fixed; inset: 0; z-index: 10001;
    background: rgba(6, 8, 18, 0.55);
    backdrop-filter: blur(5px); -webkit-backdrop-filter: blur(5px);
    transition: clip-path 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease;
}

/* Highlight frame — empty border positioned over the real element */
.tut-clone-wrap {
    position: fixed; z-index: 10002;
    border-radius: 12px;
    transition: all 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    box-shadow: 0 0 0 3px rgba(0,212,255,0.45), 0 0 30px rgba(0,212,255,0.12);
    pointer-events: none;
}
.tut-clone-wrap::before {
    content: ''; position: absolute; inset: -3px;
    border: 2px solid rgba(0,212,255,0.4); border-radius: 14px;
    animation: tutPulseRing 2s ease-in-out infinite;
    pointer-events: none; z-index: 1;
}
@keyframes tutPulseRing {
    0%, 100% { opacity: 0.4; box-shadow: 0 0 8px rgba(0,212,255,0.1); }
    50% { opacity: 0.8; box-shadow: 0 0 16px rgba(0,212,255,0.25); }
}

/* Tooltip */
.tut-tooltip {
    position: fixed; z-index: 10004;
    width: 320px; padding: 20px 22px 16px;
    background: linear-gradient(145deg, rgba(12,20,38,0.98), rgba(8,14,28,0.98));
    border: 1px solid rgba(0,212,255,0.2);
    border-radius: 14px;
    box-shadow: 0 12px 40px rgba(0,0,0,0.55), 0 0 50px rgba(0,212,255,0.06);
    color: #e2e8f0; font-family: 'DM Sans', sans-serif;
    transform: translateY(8px); opacity: 0;
    transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1);
    pointer-events: auto;
}
.tut-tooltip.visible { transform: translateY(0); opacity: 1; }
.tut-tooltip-step {
    font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: 1.5px;
    color: rgba(0,212,255,0.7); text-transform: uppercase; margin-bottom: 6px;
}
.tut-tooltip-title {
    font-family: 'Space Grotesk', sans-serif; font-size: 16px; font-weight: 600;
    color: #fff; margin-bottom: 8px; line-height: 1.3;
}
.tut-tooltip-desc {
    font-size: 13px; color: #94a3b8; line-height: 1.55; margin-bottom: 16px;
}
.tut-tooltip-nav {
    display: flex; justify-content: space-between; align-items: center; gap: 8px;
}
.tut-btn {
    font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 1px;
    padding: 7px 16px; border-radius: 8px; cursor: pointer; border: none;
    transition: all 0.25s ease; text-transform: uppercase;
}
.tut-btn-skip { background: transparent; color: #64748b; }
.tut-btn-skip:hover { color: #94a3b8; }
.tut-btn-next {
    background: linear-gradient(135deg, #00D4FF, #7C3AED);
    color: #fff; font-weight: 600;
}
.tut-btn-next:hover { filter: brightness(1.15); transform: translateY(-1px); }
.tut-btn-prev {
    background: rgba(255,255,255,0.06); color: #94a3b8; border: 1px solid rgba(255,255,255,0.08);
}
.tut-btn-prev:hover { background: rgba(255,255,255,0.1); color: #e2e8f0; }
.tut-progress { display: flex; gap: 4px; align-items: center; }
.tut-dot {
    width: 6px; height: 6px; border-radius: 50%;
    background: rgba(255,255,255,0.15); transition: all 0.3s ease;
}
.tut-dot.active { background: #00D4FF; width: 18px; border-radius: 3px; }
.tut-dot.done { background: rgba(0,212,255,0.35); }

/* Animated cursor */
.tut-cursor {
    position: fixed; z-index: 10005; pointer-events: none;
    width: 28px; height: 28px;
    transition: all 0.6s cubic-bezier(0.22, 1, 0.36, 1);
    opacity: 0;
}
.tut-cursor.visible { opacity: 1; }
.tut-cursor svg { width: 100%; height: 100%; filter: drop-shadow(0 2px 8px rgba(0,212,255,0.5)); }
.tut-cursor::after {
    content: ''; position: absolute; left: 2px; top: 22px;
    width: 8px; height: 8px; border-radius: 50%;
    background: rgba(0,212,255,0.6);
    animation: tutCursorPulse 1.2s ease-in-out infinite;
}
@keyframes tutCursorPulse {
    0%, 100% { transform: scale(0.8); opacity: 0.4; }
    50% { transform: scale(1.5); opacity: 0.8; }
}

/* Help trigger */
.tut-trigger {
    position: fixed; bottom: 24px; right: 24px; z-index: 9999;
    width: 56px; height: 56px; border-radius: 50%;
    background: linear-gradient(135deg, rgba(0,212,255,0.25), rgba(124,58,237,0.25));
    border: 2px solid rgba(0,212,255,0.5);
    color: #00D4FF; font-size: 22px; font-weight: 700;
    cursor: pointer; display: flex; align-items: center; justify-content: center;
    backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
    transition: all 0.3s ease;
    box-shadow: 0 4px 20px rgba(0,212,255,0.2), 0 0 40px rgba(0,212,255,0.1);
    font-family: 'Space Grotesk', sans-serif;
    animation: tutTriggerPulse 2.5s ease-in-out infinite;
}
.tut-trigger:hover {
    transform: scale(1.15); border-color: rgba(0,212,255,0.8);
    box-shadow: 0 4px 30px rgba(0,212,255,0.4), 0 0 60px rgba(0,212,255,0.2);
    animation: none;
}
@keyframes tutTriggerPulse {
    0%, 100% { box-shadow: 0 4px 20px rgba(0,212,255,0.2), 0 0 40px rgba(0,212,255,0.1); }
    50% { box-shadow: 0 4px 30px rgba(0,212,255,0.4), 0 0 60px rgba(0,212,255,0.25); transform: scale(1.08); }
}

/* Welcome popup */
.tut-welcome {
    position: fixed; bottom: 90px; right: 16px; z-index: 9999;
    padding: 14px 18px; max-width: 240px;
    background: linear-gradient(135deg, rgba(15,23,42,0.97), rgba(10,15,30,0.97));
    border: 1px solid rgba(0,212,255,0.3); border-radius: 12px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.4), 0 0 40px rgba(0,212,255,0.08);
    font-family: 'DM Sans', sans-serif; font-size: 13px; color: #e2e8f0;
    transform: translateY(10px) scale(0.95); opacity: 0;
    transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1);
    pointer-events: none;
}
.tut-welcome.visible { transform: translateY(0) scale(1); opacity: 1; pointer-events: auto; }
.tut-welcome::after {
    content: ''; position: absolute; bottom: -8px; right: 22px;
    width: 16px; height: 16px; background: rgba(15,23,42,0.97);
    border-right: 1px solid rgba(0,212,255,0.3); border-bottom: 1px solid rgba(0,212,255,0.3);
    transform: rotate(45deg);
}
.tut-welcome-title { font-weight: 600; color: #00D4FF; margin-bottom: 4px; font-size: 14px; }
.tut-welcome-text { color: #94a3b8; line-height: 1.4; }
.tut-welcome-btn {
    margin-top: 10px; padding: 6px 14px; font-size: 11px; font-weight: 600;
    background: linear-gradient(135deg, #00D4FF, #7C3AED); color: #fff;
    border: none; border-radius: 6px; cursor: pointer;
    font-family: 'JetBrains Mono', monospace; letter-spacing: 0.5px;
}
.tut-welcome-close {
    position: absolute; top: 6px; right: 10px; background: none; border: none;
    color: #64748b; cursor: pointer; font-size: 14px; padding: 2px;
}

/* Module help buttons */
.tut-module-btn {
    font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: 1.2px;
    padding: 5px 12px; border-radius: 6px; cursor: pointer;
    background: rgba(0,212,255,0.08); color: rgba(0,212,255,0.7);
    border: 1px solid rgba(0,212,255,0.15); transition: all 0.25s ease;
    text-transform: uppercase; margin-left: 12px; vertical-align: middle;
}
.tut-module-btn:hover {
    background: rgba(0,212,255,0.15); color: #00D4FF;
    border-color: rgba(0,212,255,0.35);
}
`;
    document.head.appendChild(style);

    /* ── Tutorial Steps ── */
    const TUTORIALS = {
        'module-monitor': [
            { el: '#stateDiagram', title: 'Process State Diagram', desc: 'This interactive diagram shows the 5 fundamental process states: NEW, READY, RUNNING, WAITING, and TERMINATED. Click any state node to learn about it and see its valid transitions.' },
            { el: '#state-new', title: 'NEW State', desc: 'Every process begins here. The OS has created the process structure but hasn\'t admitted it to the ready queue yet.' },
            { el: '#state-ready', title: 'READY State', desc: 'The process is loaded in memory and waiting in the ready queue for the CPU. The scheduler picks from this queue to decide which process runs next.' },
            { el: '#state-running', title: 'RUNNING State', desc: 'The process is actively executing on the CPU. It can transition to READY (preempted), WAITING (I/O), or TERMINATED (completed).' },
            { el: '#state-waiting', title: 'WAITING State', desc: 'The process is blocked, waiting for an I/O operation or event to complete. Once the event occurs, it moves back to the READY queue.' },
            { el: '#state-terminated', title: 'TERMINATED State', desc: 'The process has finished execution or has been killed. The OS deallocates its resources and removes it from the process table.' },
            { el: '#btnAutoplay', title: 'Auto-Play Demo', desc: 'Click this button to watch the process token automatically traverse through the entire lifecycle — from NEW all the way to TERMINATED.' },
            { el: '#stateDetailPanel', title: 'State Details Panel', desc: 'This panel shows detailed information about the currently selected state, including its description and valid transitions with explanations.' }
        ],
        'module-scheduler': [
            { el: '.scheduler-config', title: 'Process Configuration', desc: 'Configure your scheduling simulation here. Set the time quantum, add or remove processes, and control execution.' },
            { el: '.config-field:has(#quantumSlider)', title: 'Time Quantum Slider', desc: 'Adjust the time quantum (in ms) for Round-Robin scheduling. A smaller quantum means more frequent context switches, while a larger one gives processes more CPU time per turn.' },
            { el: '#processList', title: 'Process Queue', desc: 'View all processes waiting to be scheduled. Each shows its name, burst time (BT), and arrival time (AT). Click ⊕ above to add new processes.' },
            { el: '#btnRun', title: 'Run Scheduler', desc: 'Click RUN to start the Round-Robin scheduling simulation. Watch as processes are dispatched to the CPU, preempted, and completed in real-time.' },
            { el: '.cpu-status-bar', title: 'CPU Status Monitor', desc: 'Real-time CPU dashboard showing which process is currently executing, the system clock, and the core status (IDLE or RUNNING).' },
            { el: '.ready-queue', title: 'Ready Queue Strip', desc: 'Visual representation of processes waiting in the ready queue. As the scheduler dispatches and preempts processes, you\'ll see them move in and out.' },
            { el: '.gantt-panel', title: 'Execution Timeline', desc: 'The Gantt chart shows the complete execution history. Each colored block represents a process\'s time on the CPU. Watch the animated blocks slide in during simulation!' },
            { el: '.stats-row', title: 'Performance Metrics', desc: 'Key scheduling metrics: Average Wait Time, Average Turnaround Time (TAT), Throughput (processes/ms), and CPU Utilization percentage.' }
        ],
        'module-registers': [
            { el: '.pcb-a', title: 'Process A — Current Process', desc: 'Process A is currently ACTIVE on the CPU. Its register values (PC, SP, AX, BX) are loaded in the CPU registers. During a context switch, these must be saved first.' },
            { el: '#cs3dChip', title: '3D CPU Chip', desc: 'This interactive 3D chip represents the CPU core. It glows cyan when idle and shifts to amber during an active context switch, visualizing the CPU state in real-time.' },
            { el: '.pcb-b', title: 'Process B — Next Process', desc: 'Process B is WAITING to be loaded onto the CPU. After Process A\'s registers are saved, Process B\'s saved registers will be restored to the CPU.' },
            { el: '.pipeline-section', title: 'Execution Pipeline', desc: 'The 5-step pipeline shows the exact sequence of a context switch: Save PC → Save Regs → Update PCB → Load Regs → Restore PC. Watch each step light up during the animation.' },
            { el: '#btnCsAuto', title: 'Auto-Play Context Switch', desc: 'Click AUTO to watch the full context switch animation play automatically. The 3D chip changes color, registers update, and pipeline steps highlight in sequence.' }
        ],
        'module-memory': [
            { el: '.core-selector', title: 'Core Configuration', desc: 'Switch between 1, 2, or 4 CPU cores to see how parallelism changes. More cores = more simultaneous execution = higher throughput.' },
            { el: '.concurrency-panel', title: 'Multi-Core Timeline', desc: 'Visual timeline showing which processes executed on which cores, and when. Gaps indicate idle time or context switches between processes.' },
            { el: '.process-table', title: 'Process Queue', desc: 'Displays all concurrent processes with their PID, command name, state, priority, and execution progress. Watch them update in real-time.' }
        ],
        'module-quiz': [
            { el: '#quizContainer', title: 'Knowledge Check', desc: 'Test your understanding of OS Process Management concepts covered in all modules. Answer multiple-choice questions about scheduling, context switching, and more.' },
            { el: '.quiz-progress-bar', title: 'Quiz Progress', desc: 'Track your progress through the questions. The progress bar fills up as you complete each question.' }
        ]
    };

    let currentModule = null;
    let currentStep = 0;
    let overlay = null, scrim = null, cloneWrap = null, tooltip = null, cursor = null;

    function buildOverlay() {
        if (overlay) return;
        overlay = document.createElement('div');
        overlay.className = 'tut-overlay';

        scrim = document.createElement('div');
        scrim.className = 'tut-scrim';
        scrim.addEventListener('click', function(e) {
            if (e.target === scrim) endTutorial();
        });

        cloneWrap = document.createElement('div');
        cloneWrap.className = 'tut-clone-wrap';

        tooltip = document.createElement('div');
        tooltip.className = 'tut-tooltip';
        tooltip.addEventListener('click', function(e) {
            e.stopPropagation();
        });

        cursor = document.createElement('div');
        cursor.className = 'tut-cursor';
        cursor.innerHTML = `<svg viewBox="0 0 24 24" fill="none"><path d="M5 3l14 9-6 1.5L10 20l-2-6-3-.5z" fill="#00D4FF" stroke="#fff" stroke-width="0.5"/></svg>`;

        overlay.appendChild(scrim);
        overlay.appendChild(cloneWrap);
        // Place tooltip and cursor directly on body (above overlay) so scrim can't block them
        document.body.appendChild(overlay);
        document.body.appendChild(cursor);
        document.body.appendChild(tooltip);
    }

    function showStep(stepIndex) {
        const steps = TUTORIALS[currentModule];
        if (!steps || stepIndex < 0 || stepIndex >= steps.length) return;
        currentStep = stepIndex;
        const step = steps[stepIndex];
        const el = document.querySelector(step.el);
        if (!el) { if (stepIndex < steps.length - 1) showStep(stepIndex + 1); return; }

        // Scroll into view first
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });

        setTimeout(() => {
            const rect = el.getBoundingClientRect();
            const pad = 10;

            // Compute the hole boundaries (with padding around the element)
            const hLeft   = Math.max(0, rect.left - pad);
            const hTop    = Math.max(0, rect.top - pad);
            const hRight  = Math.min(window.innerWidth, rect.right + pad);
            const hBottom = Math.min(window.innerHeight, rect.bottom + pad);

            // Cut a rectangular hole in the scrim so the REAL element shows through
            scrim.style.clipPath = `polygon(
                0% 0%, 0% 100%,
                ${hLeft}px 100%, ${hLeft}px ${hTop}px,
                ${hRight}px ${hTop}px, ${hRight}px ${hBottom}px,
                ${hLeft}px ${hBottom}px, ${hLeft}px 100%,
                100% 100%, 100% 0%
            )`;

            // Position the highlight frame (empty — no clone) over the real element
            cloneWrap.innerHTML = '';
            cloneWrap.style.left   = hLeft + 'px';
            cloneWrap.style.top    = hTop + 'px';
            cloneWrap.style.width  = (hRight - hLeft) + 'px';
            cloneWrap.style.height = (hBottom - hTop) + 'px';

            // Cursor position
            cursor.style.left = (rect.right - 8) + 'px';
            cursor.style.top = (rect.bottom - 4) + 'px';
            cursor.classList.add('visible');

            // Tooltip
            positionTooltip(rect, step, stepIndex, steps.length);
        }, 400);
    }

    function positionTooltip(rect, step, idx, total) {
        let dots = '';
        for (let i = 0; i < total; i++) {
            const cls = i === idx ? 'active' : i < idx ? 'done' : '';
            dots += `<div class="tut-dot ${cls}"></div>`;
        }
        const isLast = idx === total - 1;
        const isFirst = idx === 0;

        tooltip.innerHTML = `
            <div class="tut-tooltip-step">Step ${idx + 1} of ${total}</div>
            <div class="tut-tooltip-title">${step.title}</div>
            <div class="tut-tooltip-desc">${step.desc}</div>
            <div class="tut-tooltip-nav">
                <div style="display:flex;gap:6px;">
                    ${isFirst ? '' : '<button class="tut-btn tut-btn-prev" data-action="prev">◄ Back</button>'}
                    <button class="tut-btn tut-btn-skip" data-action="end">Skip</button>
                </div>
                <div class="tut-progress">${dots}</div>
                <button class="tut-btn tut-btn-next" data-action="${isLast ? 'end' : 'next'}">
                    ${isLast ? 'Done ✓' : 'Next ►'}
                </button>
            </div>
        `;
        // Attach event listeners directly (more reliable than inline onclick)
        tooltip.querySelectorAll('[data-action]').forEach(function(btn) {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                e.preventDefault();
                var action = btn.getAttribute('data-action');
                if (action === 'next') nextStep();
                else if (action === 'prev') prevStep();
                else if (action === 'end') endTutorial();
            });
        });
        tooltip.classList.remove('visible');

        setTimeout(() => {
            const tw = 320;
            const th = tooltip.offsetHeight || 200;
            const vw = window.innerWidth;
            const vh = window.innerHeight;
            const gap = 14;
            let left, top;

            // Try placing to the right of the element
            if (rect.right + gap + tw < vw) {
                left = rect.right + gap;
                top = Math.max(gap, Math.min(rect.top, vh - th - gap));
            }
            // Try to the left
            else if (rect.left - gap - tw > 0) {
                left = rect.left - gap - tw;
                top = Math.max(gap, Math.min(rect.top, vh - th - gap));
            }
            // Try below
            else if (rect.bottom + gap + th < vh) {
                top = rect.bottom + gap;
                left = Math.max(gap, Math.min(vw / 2 - tw / 2, vw - tw - gap));
            }
            // Try above
            else if (rect.top - gap - th > gap) {
                top = rect.top - gap - th;
                left = Math.max(gap, Math.min(vw / 2 - tw / 2, vw - tw - gap));
            }
            // Fallback: center right
            else {
                left = Math.min(vw - tw - gap, Math.max(gap, rect.right + gap));
                top = Math.max(gap, (vh - th) / 2);
            }

            tooltip.style.left = left + 'px';
            tooltip.style.top = top + 'px';
            tooltip.classList.add('visible');
        }, 120);
    }

    function nextStep() {
        const steps = TUTORIALS[currentModule];
        if (currentStep < steps.length - 1) showStep(currentStep + 1);
    }

    function prevStep() {
        if (currentStep > 0) showStep(currentStep - 1);
    }

    function startTutorial(moduleId) {
        if (!TUTORIALS[moduleId]) return;
        buildOverlay();
        currentModule = moduleId;
        currentStep = 0;
        overlay.classList.add('active');
        document.body.classList.add('tut-active');
        document.body.style.overflow = 'hidden';
        showStep(0);
    }

    function endTutorial() {
        if (!overlay) return;
        overlay.classList.remove('active');
        document.body.classList.remove('tut-active');
        cursor.classList.remove('visible');
        tooltip.classList.remove('visible');
        cloneWrap.innerHTML = '';
        scrim.style.clipPath = '';
        document.body.style.overflow = '';
        currentModule = null;
    }

    document.addEventListener('keydown', e => {
        if (!currentModule) return;
        if (e.key === 'Escape') endTutorial();
        if (e.key === 'ArrowRight' || e.key === 'Enter') nextStep();
        if (e.key === 'ArrowLeft') prevStep();
    });

    window._tutorial = { start: startTutorial, end: endTutorial, next: nextStep, prev: prevStep };

    function addHelpButtons() {
        ['module-monitor', 'module-scheduler', 'module-registers', 'module-memory', 'module-quiz'].forEach(id => {
            const section = document.getElementById(id);
            if (!section) return;
            const label = section.querySelector('.module-label');
            if (!label) return;
            const btn = document.createElement('button');
            btn.className = 'tut-module-btn';
            btn.innerHTML = '? GUIDE';
            btn.addEventListener('click', () => startTutorial(id));
            label.appendChild(btn);
        });

        const trigger = document.createElement('button');
        trigger.className = 'tut-trigger';
        trigger.innerHTML = '?';
        trigger.title = 'Interactive Tutorial';
        function launchNearest() {
            const mods = ['module-monitor', 'module-scheduler', 'module-registers', 'module-memory', 'module-quiz'];
            const sy = window.scrollY + window.innerHeight / 2;
            let best = mods[0], bd = Infinity;
            mods.forEach(id => { const el = document.getElementById(id); if (!el) return; const d = Math.abs(el.offsetTop - sy); if (d < bd) { bd = d; best = id; } });
            startTutorial(best);
        }
        trigger.addEventListener('click', () => { if (welcomeEl) welcomeEl.classList.remove('visible'); launchNearest(); });
        document.body.appendChild(trigger);

        let welcomeEl = document.createElement('div');
        welcomeEl.className = 'tut-welcome';
        welcomeEl.innerHTML = `
            <button class="tut-welcome-close" onclick="this.parentElement.classList.remove('visible')">&times;</button>
            <div class="tut-welcome-title">\ud83d\udc4b Welcome!</div>
            <div class="tut-welcome-text">Need help? Click here to start an interactive guided tour of each module.</div>
            <button class="tut-welcome-btn" id="tutWelcomeStart">START TOUR \u25ba</button>
        `;
        document.body.appendChild(welcomeEl);
        document.getElementById('tutWelcomeStart').addEventListener('click', () => { welcomeEl.classList.remove('visible'); launchNearest(); });
        setTimeout(() => { welcomeEl.classList.add('visible'); setTimeout(() => welcomeEl.classList.remove('visible'), 8000); }, 2000);
    }

    if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', addHelpButtons);
    else setTimeout(addHelpButtons, 100);
})();
