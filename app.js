/* ═══════════════════════ APP CONTROLLER ═══════════════════════ */
document.addEventListener('DOMContentLoaded', () => {

    // ─── Navbar Scroll Behavior ───
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.module-section');
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navLinksContainer = document.getElementById('navLinks');

    hamburgerBtn.addEventListener('click', () => navLinksContainer.classList.toggle('open'));
    navLinksContainer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinksContainer.classList.remove('open')));

    // Active link on scroll
    const observerNav = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(l => l.classList.remove('active'));
                const link = document.querySelector(`.nav-link[data-section="${entry.target.id}"]`);
                if (link) link.classList.add('active');
            }
        });
    }, { threshold: 0.3, rootMargin: '-64px 0px 0px 0px' });
    sections.forEach(s => observerNav.observe(s));

    // Section reveal animation
    const observerReveal = new IntersectionObserver(entries => {
        entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
    }, { threshold: 0.1 });
    sections.forEach(s => observerReveal.observe(s));

    // Hero util counter is now handled by 3D scene in three-scene.js

    // ═══════════════════════ MODULE 01: LIFECYCLE ═══════════════════════
    const stateNodes = document.querySelectorAll('.state-node');
    const detailPanel = document.getElementById('stateDetailPanel');
    const stateToken = document.getElementById('stateToken');

    function showStateDetail(stateKey) {
        const info = STATE_INFO[stateKey];
        if (!info) return;
        document.getElementById('detailStateName').textContent = info.label;
        document.getElementById('detailStateName').style.color = info.color;
        document.getElementById('detailDesc').textContent = info.desc;
        const transDiv = document.getElementById('detailTransitions');
        transDiv.innerHTML = '';
        info.transitions.forEach(t => {
            const tInfo = STATE_INFO[t.target];
            transDiv.innerHTML += `
                <div class="transition-item">
                    <div class="ti-header">
                        <span class="ti-target">→ ${t.target}</span>
                        <span class="ti-action">${t.action}</span>
                    </div>
                    <span class="ti-desc">${t.desc}</span>
                </div>`;
        });
        if (info.transitions.length === 0) {
            transDiv.innerHTML = '<p style="color:var(--text-muted);font-size:13px;">No outgoing transitions. Final state.</p>';
        }
        stateNodes.forEach(n => n.classList.remove('active'));
        document.getElementById(`state-${stateKey.toLowerCase()}`).classList.add('active');
    }

    stateNodes.forEach(node => {
        node.addEventListener('click', () => showStateDetail(node.dataset.state.toUpperCase()));
    });
    showStateDetail('RUNNING'); // default

    // Draw arrows
    function drawArrows() {
        const svg = document.getElementById('arrowsSvg');
        const diagram = document.getElementById('stateDiagram');
        const dRect = diagram.getBoundingClientRect();
        svg.innerHTML = '';
        svg.setAttribute('viewBox', `0 0 ${diagram.offsetWidth} ${diagram.offsetHeight}`);

        const arrows = [
            { from: 'state-new', to: 'state-ready', label: 'Admitted' },
            { from: 'state-ready', to: 'state-running', label: 'Dispatched' },
            { from: 'state-running', to: 'state-ready', label: 'Interrupt', curve: -30 },
            { from: 'state-running', to: 'state-waiting', label: 'I/O Wait' },
            { from: 'state-waiting', to: 'state-ready', label: 'I/O Complete' },
            { from: 'state-running', to: 'state-terminated', label: 'Exit' }
        ];

        arrows.forEach(a => {
            const fromEl = document.getElementById(a.from);
            const toEl = document.getElementById(a.to);
            if (!fromEl || !toEl) return;
            const x1 = fromEl.offsetLeft + fromEl.offsetWidth / 2;
            const y1 = fromEl.offsetTop + fromEl.offsetHeight / 2;
            const x2 = toEl.offsetLeft + toEl.offsetWidth / 2;
            const y2 = toEl.offsetTop + toEl.offsetHeight / 2;
            const mx = (x1 + x2) / 2 + (a.curve || 0);
            const my = (y1 + y2) / 2 + (a.curve || 0);

            const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            path.setAttribute('d', `M${x1},${y1} Q${mx},${my} ${x2},${y2}`);
            path.setAttribute('fill', 'none');
            path.setAttribute('stroke', 'rgba(0,212,255,0.25)');
            path.setAttribute('stroke-width', '1.5');
            path.setAttribute('stroke-dasharray', '6,4');
            path.setAttribute('marker-end', 'url(#arrowhead)');
            svg.appendChild(path);

            // Label
            const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            text.setAttribute('x', mx);
            text.setAttribute('y', my - 8);
            text.setAttribute('text-anchor', 'middle');
            text.setAttribute('fill', '#94A3B8');
            text.setAttribute('font-size', '11');
            text.setAttribute('font-family', 'JetBrains Mono, monospace');
            text.textContent = a.label;
            svg.appendChild(text);
        });

        // Arrowhead marker
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        defs.innerHTML = `<marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="rgba(0,212,255,0.4)"/></marker>`;
        svg.prepend(defs);
    }
    setTimeout(drawArrows, 200);
    window.addEventListener('resize', drawArrows);

    // Auto-play lifecycle demo
    let autoPlayRunning = false;
    document.getElementById('btnAutoplay').addEventListener('click', () => {
        if (autoPlayRunning) return;
        autoPlayRunning = true;
        let step = 0;
        const path = LIFECYCLE_PATH;

        function animateStep() {
            if (step >= path.length) {
                stateToken.style.opacity = '0';
                autoPlayRunning = false;
                return;
            }
            const stateKey = path[step].toLowerCase();
            const node = document.getElementById(`state-${stateKey}`);
            if (!node) { step++; animateStep(); return; }

            const x = node.offsetLeft + node.offsetWidth / 2 - 7;
            const y = node.offsetTop + node.offsetHeight / 2 - 7;
            stateToken.style.left = x + 'px';
            stateToken.style.top = y + 'px';
            stateToken.style.opacity = '1';
            showStateDetail(path[step]);

            step++;
            setTimeout(animateStep, 1200);
        }
        animateStep();
    });

    // ═══════════════════════ MODULE 02: SCHEDULER ═══════════════════════
    const scheduler = new RoundRobinScheduler(4);
    let schedulerInterval = null;

    const defaultProcesses = [
        { name: 'P1', bt: 24, at: 0 },
        { name: 'P2', bt: 3, at: 1 },
        { name: 'P3', bt: 3, at: 2 }
    ];

    function initSchedulerProcesses() {
        scheduler.reset();
        scheduler.processes = [];
        defaultProcesses.forEach(p => {
            const proc = new Process(p.name, p.bt, p.at);
            scheduler.addProcess(proc);
        });
        renderProcessList();
        renderSchedulerViz();
    }

    function renderProcessList() {
        const list = document.getElementById('processList');
        list.innerHTML = '';
        scheduler.processes.forEach((p, i) => {
            list.innerHTML += `
                <div class="proc-row">
                    <div class="proc-row-left">
                        <span class="proc-dot" style="background:${p.color}; box-shadow:0 0 6px ${p.color}"></span>
                        <span class="proc-name">${p.name}</span>
                        <span class="proc-info">BT: ${p.burstTime}  AT: ${p.arrivalTime}</span>
                    </div>
                    <button class="btn-del" onclick="removeProcess(${i})">✕</button>
                </div>`;
        });
    }

    window.removeProcess = function(i) {
        scheduler.processes.splice(i, 1);
        renderProcessList();
    };

    function renderSchedulerViz() {
        // Ready queue pills
        const pills = document.getElementById('readyQueuePills');
        pills.innerHTML = '';
        scheduler.readyQueue.forEach(p => {
            pills.innerHTML += `<div class="rq-pill" style="border-color:${p.color}; color:${p.color}; background:${p.color}22">${p.name}</div>`;
        });

        // CPU Status
        const cpuLabel = document.getElementById('cpuActiveLabel');
        const cpuPid = document.getElementById('cpuExecPid');
        const cpuTime = document.getElementById('cpuSysTime');
        if (scheduler.currentProcess) {
            cpuLabel.innerHTML = `● ACTIVE`;
            cpuLabel.style.color = '#10B981';
            cpuPid.textContent = scheduler.currentProcess.name;
        } else {
            cpuLabel.innerHTML = `● IDLE`;
            cpuLabel.style.color = '#64748B';
            cpuPid.textContent = '—';
        }
        const t = scheduler.time;
        const h = String(Math.floor(t / 3600)).padStart(2, '0');
        const m = String(Math.floor((t % 3600) / 60)).padStart(2, '0');
        const s = String(t % 60).padStart(2, '0');
        cpuTime.innerHTML = `${h}:${m}:${s}<small>ms</small>`;

        // Gantt chart — animated timeline
        const chart = document.getElementById('ganttChart');
        const prevBlockCount = chart.children.length;
        chart.innerHTML = '';
        const totalTime = Math.max(scheduler.time, 1);
        scheduler.ganttLog.forEach((g, i) => {
            const w = ((g.end - g.start) / totalTime) * 100;
            const isNew = i >= prevBlockCount;
            const delay = isNew ? 0 : i * 0.06;
            const shimmerDelay = delay + 0.3;
            chart.innerHTML += `<div class="gantt-block" style="width:${w}%; background:${g.color}88; border-left-color:${g.color}; animation-delay:${delay}s; --shimmer-delay:${shimmerDelay}s">${g.name}</div>`;
        });

        // Time axis
        document.getElementById('ganttTimeAxis').textContent = scheduler.time > 0 ? scheduler.time : '';

        // Stats — with staggered animation
        const stats = scheduler.getStats();
        const statEls = [
            ['statAvgWait', `${stats.avgWait} <small>ms</small>`],
            ['statAvgTat', `${stats.avgTat} <small>ms</small>`],
            ['statThroughput', `${stats.throughput} <small>p/ms</small>`],
            ['statCpuUtil', `${stats.utilization}<small>%</small>`]
        ];
        statEls.forEach(([id, html], i) => {
            const el = document.getElementById(id);
            el.innerHTML = html;
            el.parentElement.style.animationDelay = `${i * 0.1}s`;
        });
    }

    // Quantum slider
    const quantumSlider = document.getElementById('quantumSlider');
    const quantumVal = document.getElementById('quantumVal');
    quantumSlider.addEventListener('input', () => {
        quantumVal.textContent = quantumSlider.value + ' ms';
        scheduler.quantum = parseInt(quantumSlider.value);
    });

    // Add process form
    document.getElementById('btnAddProcess').addEventListener('click', () => {
        const form = document.getElementById('addProcessForm');
        form.style.display = form.style.display === 'none' ? 'flex' : 'none';
    });
    document.getElementById('btnConfirmAdd').addEventListener('click', () => {
        const name = document.getElementById('inputProcName').value.trim() || `P${scheduler.processes.length + 1}`;
        const bt = parseInt(document.getElementById('inputBurst').value) || 5;
        const at = parseInt(document.getElementById('inputArrival').value) || 0;
        const proc = new Process(name, bt, at);
        scheduler.addProcess(proc);
        renderProcessList();
        document.getElementById('inputProcName').value = '';
        document.getElementById('inputBurst').value = '';
        document.getElementById('inputArrival').value = '';
        document.getElementById('addProcessForm').style.display = 'none';
    });

    // Run / Pause / Reset
    document.getElementById('btnRun').addEventListener('click', () => {
        if (schedulerInterval) return;
        if (scheduler.processes.every(p => p.state === STATES.TERMINATED)) initSchedulerProcesses();
        scheduler.running = true;
        scheduler.paused = false;
        scheduler.onTick = renderSchedulerViz;
        schedulerInterval = setInterval(() => {
            if (!scheduler.tick()) {
                clearInterval(schedulerInterval);
                schedulerInterval = null;
            }
        }, 500);
    });
    document.getElementById('btnPause').addEventListener('click', () => {
        if (schedulerInterval) {
            clearInterval(schedulerInterval);
            schedulerInterval = null;
        }
    });
    document.getElementById('btnReset').addEventListener('click', () => {
        clearInterval(schedulerInterval);
        schedulerInterval = null;
        initSchedulerProcesses();
    });

    initSchedulerProcesses();

    // ═══════════════════════ MODULE 03: CONTEXT SWITCH ═══════════════════════
    const cs = new ContextSwitcher();
    const pipeSteps = document.querySelectorAll('.pipe-step');
    const pipeLines = document.querySelectorAll('.pipe-line');

    function renderContextSwitch() {
        // Update register display
        ['PC', 'SP', 'AX', 'BX'].forEach(r => {
            const elA = document.getElementById(`regA_${r}`);
            const elB = document.getElementById(`regB_${r}`);
            elA.textContent = cs.processA.regs[r];
            elB.textContent = cs.processB.regs[r];
            elA.classList.toggle('highlight', cs.step >= 0 && cs.step <= 1);
            elB.classList.toggle('highlight', cs.step >= 3 && cs.step <= 4);
        });

        // States
        document.getElementById('stateA').textContent = cs.processA.state;
        document.getElementById('stateA').className = 'state-val ' + (cs.processA.state === 'ACTIVE' ? 'saved' : cs.processA.state === 'SAVED' ? 'saved' : 'loading');
        document.getElementById('stateB').textContent = cs.processB.state;
        document.getElementById('stateB').className = 'state-val ' + (cs.processB.state === 'ACTIVE' ? 'saved' : cs.processB.state === 'LOADING' ? 'loading' : '');

        // CPU chip (3D)
        const csStatus = document.getElementById('csStatus');
        if (cs.step >= 0 && cs.step < cs.totalSteps) {
            if (window._cs3dChip) window._cs3dChip.setSwitching();
            csStatus.textContent = '● SWITCHING...';
            csStatus.classList.add('switching');
        } else {
            if (window._cs3dChip) window._cs3dChip.setIdle();
            csStatus.textContent = '● IDLE';
            csStatus.classList.remove('switching');
        }

        // Pipeline steps
        pipeSteps.forEach((el, i) => {
            el.classList.remove('active', 'done');
            if (i < cs.step) el.classList.add('done');
            else if (i === cs.step) el.classList.add('active');
        });
        pipeLines.forEach((el, i) => {
            el.classList.toggle('filled', i < cs.step);
        });
    }

    cs.onChange = renderContextSwitch;
    document.getElementById('btnCsNext').addEventListener('click', () => cs.nextStep());
    document.getElementById('btnCsPrev').addEventListener('click', () => cs.prevStep());

    let csAutoInterval = null;
    document.getElementById('btnCsAuto').addEventListener('click', () => {
        if (csAutoInterval) { clearInterval(csAutoInterval); csAutoInterval = null; return; }
        cs.reset();
        csAutoInterval = setInterval(() => {
            cs.nextStep();
            // nextStep() wraps to -1 (idle) after the last step
            if (cs.step === -1) {
                clearInterval(csAutoInterval);
                csAutoInterval = null;
            }
        }, 1200);
    });

    renderContextSwitch();

    // ═══════════════════════ MODULE 04: CONCURRENCY ═══════════════════════
    const concSim = new ConcurrencySimulator(2);

    function renderConcurrency() {
        // Timeline
        const area = document.getElementById('timelineArea');
        area.innerHTML = '';
        const maxTime = Math.max(...concSim.timeline.map(c => c.total), 200);

        concSim.timeline.forEach(core => {
            const row = document.createElement('div');
            row.className = 'core-row';
            row.innerHTML = `<span class="core-label">Core ${core.core}</span><div class="core-track" id="track-${core.core}"></div>`;
            area.appendChild(row);
            const track = row.querySelector('.core-track');
            core.blocks.forEach(b => {
                const pct = (b.duration / maxTime) * 100;
                if (b.type === 'gap') {
                    track.innerHTML += `<div class="ct-gap" style="width:${pct}%"></div>`;
                } else {
                    track.innerHTML += `<div class="ct-block" style="width:${pct}%; background:${b.color}66; border-left-color:${b.color}">${b.name}</div>`;
                }
            });
        });

        // Time axis
        const axis = document.getElementById('timelineAxis');
        axis.innerHTML = '';
        const ticks = 5;
        for (let i = 0; i <= ticks; i++) {
            axis.innerHTML += `<span>${Math.round((maxTime / ticks) * i)}ms</span>`;
        }

        // Process table
        const tbody = document.getElementById('processTableBody');
        tbody.innerHTML = '';
        concSim.processes.forEach(p => {
            const stateClass = p.state.toLowerCase().replace(' ', '');
            tbody.innerHTML += `
                <tr>
                    <td class="pid-cell">${p.pid}</td>
                    <td class="cmd-cell">${p.name}</td>
                    <td><span class="state-badge ${stateClass}">${p.state}</span></td>
                    <td>${p.priority}</td>
                    <td>
                        <span class="progress-bar-mini"><span class="progress-fill" style="width:${p.progress}%; background:${p.color}"></span></span>
                        <span class="progress-pct">${p.progress}%</span>
                    </td>
                </tr>`;
        });
    }

    // Core selector
    document.querySelectorAll('.core-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.core-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            concSim.setCores(parseInt(btn.dataset.cores));
            renderConcurrency();
        });
    });
    renderConcurrency();

    // ═══════════════════════ MODULE 05: QUIZ ═══════════════════════
    const quiz = new QuizEngine(QUIZ_QUESTIONS);

    function renderQuiz() {
        const body = document.getElementById('quizBody');
        const q = quiz.current;
        const sub = quiz.submitted[quiz.currentIndex];
        const sel = quiz.answers[quiz.currentIndex];

        document.getElementById('quizProgressFill').style.width = quiz.progress + '%';
        document.getElementById('quizQuestionNum').textContent = `QUESTION ${quiz.currentIndex + 1} OF ${quiz.questions.length}`;

        let html = `<h3 class="quiz-question">${q.q}</h3><div class="quiz-options">`;
        const letters = ['A', 'B', 'C', 'D'];
        q.options.forEach((opt, i) => {
            let cls = 'quiz-option';
            if (sub) {
                if (i === q.correct) cls += ' correct';
                else if (i === sel && i !== q.correct) cls += ' wrong';
            } else if (i === sel) {
                cls += ' selected';
            }
            html += `<div class="${cls}" data-idx="${i}"><span class="option-letter">${letters[i]}</span><span class="option-text">${opt}</span></div>`;
        });
        html += '</div>';

        if (sub) {
            const isCorrect = sel === q.correct;
            html += `<div class="quiz-feedback ${isCorrect ? 'correct-fb' : 'wrong-fb'}">
                <strong>${isCorrect ? '✓ Correct!' : '✗ Incorrect.'}</strong> ${q.explanation}
            </div>`;
        }
        body.innerHTML = html;

        // Bind option clicks
        body.querySelectorAll('.quiz-option').forEach(el => {
            el.addEventListener('click', () => quiz.select(parseInt(el.dataset.idx)));
        });

        // Update button text
        const confirmBtn = document.getElementById('btnQuizConfirm');
        if (sub && quiz.isLast) {
            confirmBtn.textContent = 'VIEW RESULTS →';
        } else if (sub) {
            confirmBtn.textContent = 'NEXT QUESTION →';
        } else {
            confirmBtn.textContent = 'CONFIRM SELECTION →';
        }
    }

    quiz.onChange = renderQuiz;

    document.getElementById('btnQuizConfirm').addEventListener('click', () => {
        const sub = quiz.submitted[quiz.currentIndex];
        if (!sub) {
            quiz.confirm();
        } else if (quiz.isLast && quiz.allDone) {
            showQuizResult();
        } else {
            quiz.next();
        }
    });
    document.getElementById('btnQuizPrev').addEventListener('click', () => quiz.prev());

    function showQuizResult() {
        document.getElementById('quizContainer').style.display = 'none';
        const result = document.getElementById('quizResult');
        result.style.display = 'block';
        const total = quiz.questions.length;
        const score = quiz.score;
        const pct = Math.round((score / total) * 100);
        document.getElementById('resultScore').textContent = `${score}/${total}`;
        document.getElementById('resultPct').textContent = `${pct}%`;
        document.getElementById('resultMsg').textContent = pct >= 80 ? 'Excellent!' : pct >= 60 ? 'Great Job!' : 'Keep Learning!';

        // Animate ring
        const circle = document.getElementById('resultCircle');
        const circumference = 2 * Math.PI * 70;
        const offset = circumference - (pct / 100) * circumference;
        setTimeout(() => { circle.style.transition = 'stroke-dashoffset 1.5s ease'; circle.style.strokeDashoffset = offset; }, 100);
    }

    document.getElementById('btnRetake').addEventListener('click', () => {
        quiz.reset();
        document.getElementById('quizContainer').style.display = 'block';
        document.getElementById('quizResult').style.display = 'none';
        const circle = document.getElementById('resultCircle');
        circle.style.transition = 'none';
        circle.style.strokeDashoffset = '440';
    });

    renderQuiz();
});
