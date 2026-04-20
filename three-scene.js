/* ═══════════════════════ PREMIUM 3D SCENES — THREE.JS ═══════════════════════ */
/* High-fidelity interactive 3D CPU for hero & context switching module        */

(function () {
    if (typeof THREE === 'undefined') { console.warn('Three.js not loaded'); return; }

    /* ────────────────── Shared Helpers ────────────────── */
    function createGlowSprite(color, size, opacity) {
        const c = document.createElement('canvas');
        c.width = 128; c.height = 128;
        const ctx = c.getContext('2d');
        const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
        g.addColorStop(0, `rgba(${(color >> 16) & 255},${(color >> 8) & 255},${color & 255},${opacity})`);
        g.addColorStop(0.35, `rgba(${(color >> 16) & 255},${(color >> 8) & 255},${color & 255},${opacity * 0.35})`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
        const tex = new THREE.CanvasTexture(c);
        const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
        const s = new THREE.Sprite(mat);
        s.scale.set(size, size, 1);
        return s;
    }

    /* ═══════════════════════════════════════════════════════════════════════ */
    /*                        HERO 3D CPU — PREMIUM                          */
    /* ═══════════════════════════════════════════════════════════════════════ */
    function initHeroCPU() {
        const container = document.getElementById('hero3d');
        if (!container) return;

        const w = container.clientWidth || 400;
        const h = container.clientHeight || 400;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 100);
        camera.position.set(0, 2.8, 5.2);
        camera.lookAt(0, -0.1, 0);

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(w, h);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setClearColor(0x000000, 0);
        container.appendChild(renderer.domElement);

        /* ── Lighting ── */
        scene.add(new THREE.AmbientLight(0x8899bb, 1.8));

        const keyLight = new THREE.DirectionalLight(0xeef4ff, 2.5);
        keyLight.position.set(4, 6, 5);
        scene.add(keyLight);

        const fill = new THREE.DirectionalLight(0x6688cc, 1.2);
        fill.position.set(-3, 3, -2);
        scene.add(fill);

        const rim = new THREE.DirectionalLight(0x9966ff, 1.5);
        rim.position.set(-2, 1, -4);
        scene.add(rim);

        const underGlow = new THREE.PointLight(0x00D4FF, 2.5, 8);
        underGlow.position.set(0, -1.2, 1);
        scene.add(underGlow);

        const topGlow = new THREE.PointLight(0x7C3AED, 1.0, 10);
        topGlow.position.set(2, 4, 0);
        scene.add(topGlow);

        /* ── CPU Group ── */
        const cpu = new THREE.Group();

        /* ── Layer 1: PCB Substrate ── Dark green-blue with golden traces */
        const subGeo = new THREE.BoxGeometry(2.8, 0.08, 2.8);
        const subMat = new THREE.MeshPhongMaterial({
            color: 0x142640, emissive: 0x0A1828, emissiveIntensity: 0.5,
            specular: 0x334466, shininess: 30
        });
        const substrate = new THREE.Mesh(subGeo, subMat);
        substrate.position.y = -0.35;
        cpu.add(substrate);

        // Substrate edge accent
        const edgeMat = new THREE.MeshPhongMaterial({ color: 0x1D3856, emissive: 0x0D2038, emissiveIntensity: 0.4, specular: 0x224466, shininess: 40 });
        const edge = new THREE.Mesh(new THREE.BoxGeometry(2.84, 0.015, 2.84), edgeMat);
        edge.position.y = -0.305;
        cpu.add(edge);

        /* ── Gold trace lines on substrate ── */
        const traceColor = 0xC8A040;
        const traceMat = new THREE.MeshBasicMaterial({ color: traceColor, transparent: true, opacity: 0.4 });
        for (let i = -7; i <= 7; i++) {
            if (Math.abs(i) > 2) {
                const t = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.003, 0.006), traceMat);
                t.position.set(0, -0.305, i * 0.17);
                cpu.add(t);
            }
        }

        /* ── Layer 2: Package / Interposer ── Dark metallic blue */
        const pkgMat = new THREE.MeshPhongMaterial({
            color: 0x1A3350, emissive: 0x0E2040, emissiveIntensity: 0.6,
            specular: 0x3366aa, shininess: 60
        });
        const pkg = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.12, 2.3), pkgMat);
        pkg.position.y = -0.24;
        cpu.add(pkg);

        /* ── Layer 3: IHS (Heat Spreader Lid) ── Premium reflective metal */
        const ihsMat = new THREE.MeshPhongMaterial({
            color: 0x2E4B6E, emissive: 0x162A44, emissiveIntensity: 0.8,
            specular: 0x88AACC, shininess: 120
        });
        const ihs = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.055, 2.0), ihsMat);
        ihs.position.y = -0.12;
        cpu.add(ihs);

        // IHS raised frame border
        const frameMat = new THREE.MeshPhongMaterial({ color: 0x3A5878, emissive: 0x1E3450, emissiveIntensity: 0.6, specular: 0x6688AA, shininess: 80 });
        [
            { s: [2.02, 0.025, 0.06], p: [0, -0.08, 0.97] },
            { s: [2.02, 0.025, 0.06], p: [0, -0.08, -0.97] },
            { s: [0.06, 0.025, 1.88], p: [0.97, -0.08, 0] },
            { s: [0.06, 0.025, 1.88], p: [-0.97, -0.08, 0] },
        ].forEach(f => {
            const m = new THREE.Mesh(new THREE.BoxGeometry(...f.s), frameMat);
            m.position.set(...f.p);
            cpu.add(m);
        });

        /* ── Layer 4: Silicon Die (The GLOWING Core) ── */
        const dieCanvas = document.createElement('canvas');
        dieCanvas.width = 512; dieCanvas.height = 512;
        const dc = dieCanvas.getContext('2d');

        // Base — deep cyan-dark
        dc.fillStyle = '#0A3048';
        dc.fillRect(0, 0, 512, 512);

        // Grid lines
        dc.strokeStyle = 'rgba(0,220,255,0.18)';
        dc.lineWidth = 0.8;
        for (let i = 0; i < 512; i += 16) {
            dc.beginPath(); dc.moveTo(i, 0); dc.lineTo(i, 512); dc.stroke();
            dc.beginPath(); dc.moveTo(0, i); dc.lineTo(512, i); dc.stroke();
        }

        // 4 Chiplet cores
        [[64, 64], [288, 64], [64, 288], [288, 288]].forEach(([cx, cy]) => {
            dc.fillStyle = 'rgba(0,200,255,0.1)';
            dc.fillRect(cx, cy, 158, 158);
            dc.strokeStyle = 'rgba(0,220,255,0.35)';
            dc.lineWidth = 1.5;
            dc.strokeRect(cx + 1, cy + 1, 156, 156);
            // Core transistor blocks
            for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
                dc.fillStyle = `rgba(0,210,255,${0.06 + Math.random() * 0.1})`;
                dc.fillRect(cx + 6 + c * 38, cy + 6 + r * 38, 34, 34);
            }
        });

        // I/O bus crosses
        dc.strokeStyle = 'rgba(0,210,255,0.2)';
        dc.lineWidth = 2;
        [128, 256, 384].forEach(v => {
            dc.beginPath(); dc.moveTo(0, v); dc.lineTo(512, v); dc.stroke();
            dc.beginPath(); dc.moveTo(v, 0); dc.lineTo(v, 512); dc.stroke();
        });

        const dieTex = new THREE.CanvasTexture(dieCanvas);
        // MeshBasicMaterial so it's ALWAYS self-lit — never depends on lighting
        const dieMat = new THREE.MeshBasicMaterial({ map: dieTex, color: 0x44CCEE });
        const die = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.045, 1.1), dieMat);
        die.position.y = -0.04;
        cpu.add(die);

        // Bright bevel rim around die
        const bevelMat = new THREE.MeshBasicMaterial({ color: 0x00CCEE });
        [
            { s: [1.12, 0.018, 0.012], p: [0, -0.015, 0.555] },
            { s: [1.12, 0.018, 0.012], p: [0, -0.015, -0.555] },
            { s: [0.012, 0.018, 1.1], p: [0.56, -0.015, 0] },
            { s: [0.012, 0.018, 1.1], p: [-0.56, -0.015, 0] },
        ].forEach(b => {
            const m = new THREE.Mesh(new THREE.BoxGeometry(...b.s), bevelMat);
            m.position.set(...b.p);
            cpu.add(m);
        });

        // Large glow sprite under die
        const dieGlow = createGlowSprite(0x00D4FF, 3.0, 0.5);
        dieGlow.position.y = 0.1;
        cpu.add(dieGlow);

        // Secondary purple glow
        const purpleGlow = createGlowSprite(0x7C3AED, 2.2, 0.15);
        purpleGlow.position.y = 0.3;
        cpu.add(purpleGlow);

        /* ── BGA Solder Balls (reduced count for performance) ── */
        const pinMat = new THREE.MeshPhongMaterial({
            color: 0xE8C050, emissive: 0x806020, emissiveIntensity: 0.6,
            specular: 0xFFEE88, shininess: 100
        });
        const pinGeo = new THREE.SphereGeometry(0.03, 8, 8);
        for (let x = -5; x <= 5; x += 2) {
            for (let z = -5; z <= 5; z += 2) {
                if (Math.abs(x) <= 2 && Math.abs(z) <= 2) continue;
                const pin = new THREE.Mesh(pinGeo, pinMat);
                pin.position.set(x * 0.2, -0.4, z * 0.2);
                cpu.add(pin);
            }
        }

        /* ── Corner capacitors (just 4, subtle) ── */
        const capMat = new THREE.MeshPhongMaterial({ color: 0x222838, emissive: 0x111422, emissiveIntensity: 0.3, specular: 0x445566, shininess: 40 });
        const capTermMat = new THREE.MeshPhongMaterial({ color: 0xBBBBCC, emissive: 0x556688, emissiveIntensity: 0.3, specular: 0xDDDDEE, shininess: 80 });
        [[-1.2, -1.2], [1.2, -1.2], [-1.2, 1.2], [1.2, 1.2]].forEach(([cx, cz]) => {
            const grp = new THREE.Group();
            grp.add(new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.035, 0.04), capMat));
            const t1 = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.035, 0.04), capTermMat);
            const t2 = t1.clone();
            t1.position.x = -0.042; t2.position.x = 0.042;
            grp.add(t1, t2);
            grp.position.set(cx, -0.32, cz);
            cpu.add(grp);
        });

        /* ── Orbit Ring ── */
        const ringMat = new THREE.MeshBasicMaterial({ color: 0x00D4FF, transparent: true, opacity: 0.35 });
        const ring = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.008, 8, 128), ringMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.y = 0.02;
        cpu.add(ring);

        // Secondary ring (purple, offset)
        const ring2Mat = new THREE.MeshBasicMaterial({ color: 0x7C3AED, transparent: true, opacity: 0.15 });
        const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.005, 8, 128), ring2Mat);
        ring2.rotation.x = Math.PI / 2;
        ring2.rotation.z = 0.12;
        ring2.position.y = 0.08;
        cpu.add(ring2);

        // Orbit particles with glow
        const orbitParts = [];
        for (let i = 0; i < 5; i++) {
            const g = new THREE.Group();
            g.add(new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 8), new THREE.MeshBasicMaterial({ color: 0x00D4FF })));
            g.add(createGlowSprite(0x00D4FF, 0.45, 0.7));
            cpu.add(g);
            orbitParts.push({ g, angle: (Math.PI * 2 / 5) * i, r: i < 3 ? 1.75 : 1.95, speed: 0.35 + i * 0.1 });
        }

        /* ── Holographic CPU Label ── */
        const lblCanvas = document.createElement('canvas');
        lblCanvas.width = 512; lblCanvas.height = 128;
        const lc = lblCanvas.getContext('2d');
        lc.clearRect(0, 0, 512, 128);
        lc.font = 'bold 52px JetBrains Mono, Consolas, monospace';
        lc.textAlign = 'center';
        lc.fillStyle = 'rgba(0,212,255,0.85)';
        lc.fillText('CPU_0', 256, 55);
        lc.font = '22px JetBrains Mono, monospace';
        lc.fillStyle = 'rgba(148,163,184,0.5)';
        lc.fillText('KERNEL INSIGHT × v4.2', 256, 95);
        const lblMat = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(lblCanvas), transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false });
        const label = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 0.42), lblMat);
        label.position.set(0, 0.75, 0);
        cpu.add(label);

        /* ── UTIL bar ── */
        const utilCanvas = document.createElement('canvas');
        utilCanvas.width = 384; utilCanvas.height = 64;
        const uc = utilCanvas.getContext('2d');
        const utilTex = new THREE.CanvasTexture(utilCanvas);
        const utilMat = new THREE.MeshBasicMaterial({ map: utilTex, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false });
        const utilPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.18), utilMat);
        utilPlane.position.set(0, 0.48, 0);
        cpu.add(utilPlane);

        /* ── Tilt & position ── */
        cpu.rotation.x = 0.5;
        cpu.rotation.y = -0.3;
        scene.add(cpu);

        /* ── Mouse tracking ── */
        let mx = 0, my = 0;
        container.addEventListener('mousemove', e => {
            const r = container.getBoundingClientRect();
            mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
            my = ((e.clientY - r.top) / r.height - 0.5) * 2;
        });
        container.addEventListener('mouseleave', () => { mx = 0; my = 0; });

        /* ── Animate ── */
        const clock = new THREE.Clock();
        let util = 45;

        function animate() {
            requestAnimationFrame(animate);
            const t = clock.getElapsedTime();

            // Smooth rotation follow
            cpu.rotation.y += (-0.3 + mx * 0.35 - cpu.rotation.y) * 0.04;
            cpu.rotation.x += (0.5 + my * 0.12 - cpu.rotation.x) * 0.04;

            // Floating
            cpu.position.y = Math.sin(t * 0.6) * 0.06;

            // Die color breathing (cyan pulse)
            const pulse = 0.65 + Math.sin(t * 1.5) * 0.35;
            dieMat.color.setRGB(pulse * 0.33, pulse * 0.87, pulse);

            // Glow breathing
            dieGlow.material.opacity = 0.35 + Math.sin(t * 1.5) * 0.15;
            purpleGlow.material.opacity = 0.1 + Math.sin(t * 1.2 + 1) * 0.05;

            // Orbit particles
            orbitParts.forEach(p => {
                p.angle += 0.007 * p.speed;
                p.g.position.set(
                    Math.cos(p.angle) * p.r,
                    0.02 + Math.sin(t * 2 + p.angle) * 0.05,
                    Math.sin(p.angle) * p.r
                );
            });

            // Ring rotation
            ring.rotation.z = t * 0.04;
            ring2.rotation.z = -t * 0.025 + 0.12;

            // Ring opacity pulse
            ringMat.opacity = 0.25 + Math.sin(t * 0.8) * 0.1;
            ring2Mat.opacity = 0.1 + Math.sin(t * 1.2 + 1) * 0.05;

            // UTIL readout
            util += (Math.random() - 0.48) * 0.3;
            util = Math.max(28, Math.min(88, util));
            uc.clearRect(0, 0, 384, 64);
            uc.fillStyle = 'rgba(0,212,255,0.06)';
            uc.fillRect(20, 42, 344, 8);
            const grad = uc.createLinearGradient(20, 0, 20 + 344 * (util / 100), 0);
            grad.addColorStop(0, 'rgba(0,212,255,0.65)');
            grad.addColorStop(1, 'rgba(124,58,237,0.65)');
            uc.fillStyle = grad;
            uc.fillRect(20, 42, 344 * (util / 100), 8);
            uc.font = '24px JetBrains Mono, Consolas, monospace';
            uc.fillStyle = 'rgba(148,163,184,0.6)';
            uc.textAlign = 'left';
            uc.fillText('UTIL', 20, 32);
            uc.textAlign = 'right';
            uc.fillStyle = 'rgba(0,212,255,0.85)';
            uc.fillText(util.toFixed(1) + '%', 364, 32);
            utilTex.needsUpdate = true;

            // Under-glow pulse
            underGlow.intensity = 2.0 + Math.sin(t * 1.5) * 0.5;

            renderer.render(scene, camera);
        }
        animate();

        window.addEventListener('resize', () => {
            const nw = container.clientWidth, nh = container.clientHeight;
            if (nw > 0 && nh > 0) { camera.aspect = nw / nh; camera.updateProjectionMatrix(); renderer.setSize(nw, nh); }
        });
    }

    /* ═══════════════════════════════════════════════════════════════════════ */
    /*                   CONTEXT SWITCH 3D CPU — PREMIUM                     */
    /* ═══════════════════════════════════════════════════════════════════════ */
    function initContextCPU() {
        const container = document.getElementById('cs3dChip');
        if (!container) return;

        const w = container.clientWidth || 140, h = container.clientHeight || 140;
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(35, w / h, 0.1, 100);
        camera.position.set(0, 1.8, 3.2);
        camera.lookAt(0, 0, 0);

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(w, h);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setClearColor(0x000000, 0);
        container.appendChild(renderer.domElement);

        scene.add(new THREE.AmbientLight(0x8899bb, 1.5));
        const dl = new THREE.DirectionalLight(0xeef4ff, 2.2);
        dl.position.set(2, 4, 3); scene.add(dl);
        const dl2 = new THREE.DirectionalLight(0x9966ff, 0.8);
        dl2.position.set(-2, 1, -2); scene.add(dl2);
        const pg = new THREE.PointLight(0x00D4FF, 1.5, 6);
        pg.position.set(0, -1, 1); scene.add(pg);

        const chip = new THREE.Group();

        // Package body
        const bodyMat = new THREE.MeshPhongMaterial({ color: 0x1A3350, emissive: 0x0E2040, emissiveIntensity: 0.6, specular: 0x3366aa, shininess: 60 });
        chip.add(new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.09, 1.5), bodyMat));

        // IHS
        const ihsMat = new THREE.MeshPhongMaterial({ color: 0x2E4B6E, emissive: 0x162A44, emissiveIntensity: 0.8, specular: 0x88AACC, shininess: 120 });
        const ihs = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.035, 1.3), ihsMat);
        ihs.position.y = 0.065;
        chip.add(ihs);

        // Die — self-lit
        const dieMat = new THREE.MeshBasicMaterial({ color: 0x22AACC });
        const die = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.03, 0.7), dieMat);
        die.position.y = 0.09;
        chip.add(die);

        // Die glow
        const glow = createGlowSprite(0x00D4FF, 1.6, 0.45);
        glow.position.y = 0.18;
        chip.add(glow);

        // Circuit traces
        const tMat = new THREE.MeshBasicMaterial({ color: 0x00DDFF, transparent: true, opacity: 0.4 });
        for (let i = -2; i <= 2; i++) {
            const h = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.002, 0.004), tMat);
            h.position.set(0, 0.105, i * 0.12);
            chip.add(h);
            const v = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.002, 0.65), tMat);
            v.position.set(i * 0.12, 0.105, 0);
            chip.add(v);
        }

        // Edge pins
        const pinMat = new THREE.MeshPhongMaterial({ color: 0xE8C050, emissive: 0x806020, emissiveIntensity: 0.6, specular: 0xFFEE88, shininess: 100 });
        const pinGeo = new THREE.BoxGeometry(0.025, 0.06, 0.012);
        for (let s = 0; s < 4; s++) for (let i = -4; i <= 4; i++) {
            const pin = new THREE.Mesh(pinGeo, pinMat);
            if (s === 0) pin.position.set(i * 0.14, -0.08, 0.78);
            else if (s === 1) pin.position.set(i * 0.14, -0.08, -0.78);
            else if (s === 2) { pin.rotation.y = Math.PI / 2; pin.position.set(0.78, -0.08, i * 0.14); }
            else { pin.rotation.y = Math.PI / 2; pin.position.set(-0.78, -0.08, i * 0.14); }
            chip.add(pin);
        }

        chip.rotation.x = 0.55;
        scene.add(chip);

        // State API
        let targetColor = new THREE.Color(0x22AACC);
        window._cs3dChip = {
            setActive: () => { targetColor = new THREE.Color(0x22AACC); },
            setSwitching: () => { targetColor = new THREE.Color(0xFFAA22); },
            setIdle: () => { targetColor = new THREE.Color(0x1A7799); }
        };

        const clock = new THREE.Clock();
        function animate() {
            requestAnimationFrame(animate);
            const t = clock.getElapsedTime();

            chip.rotation.y = Math.sin(t * 0.4) * 0.25;
            chip.position.y = Math.sin(t * 0.7) * 0.03;

            dieMat.color.lerp(targetColor, 0.04);
            glow.material.opacity = 0.3 + Math.sin(t * 2) * 0.12;
            pg.intensity = 1.2 + Math.sin(t * 2) * 0.3;

            renderer.render(scene, camera);
        }
        animate();

        window.addEventListener('resize', () => {
            const nw = container.clientWidth, nh = container.clientHeight;
            if (nw > 0 && nh > 0) { camera.aspect = nw / nh; camera.updateProjectionMatrix(); renderer.setSize(nw, nh); }
        });
    }

    /* ═══════════════════════════════════════════════════════════════════════ */
    /*                    FLOATING PARTICLE NETWORK                          */
    /* ═══════════════════════════════════════════════════════════════════════ */
    function initParticleField() {
        const container = document.getElementById('particleBg');
        if (!container) return;

        const w = window.innerWidth, h = window.innerHeight;
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(60, w / h, 0.1, 100);
        camera.position.z = 30;

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
        renderer.setSize(w, h); renderer.setPixelRatio(1); renderer.setClearColor(0x000000, 0);
        container.appendChild(renderer.domElement);

        // Glow dot texture
        const pc = document.createElement('canvas');
        pc.width = 64; pc.height = 64;
        const px = pc.getContext('2d');
        const pg = px.createRadialGradient(32, 32, 0, 32, 32, 32);
        pg.addColorStop(0, 'rgba(0,212,255,0.8)');
        pg.addColorStop(0.3, 'rgba(0,212,255,0.2)');
        pg.addColorStop(1, 'rgba(0,0,0,0)');
        px.fillStyle = pg; px.fillRect(0, 0, 64, 64);
        const ptTex = new THREE.CanvasTexture(pc);

        const N = 120;
        const pos = new Float32Array(N * 3), vel = [];
        for (let i = 0; i < N; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 55;
            pos[i * 3 + 1] = (Math.random() - 0.5) * 35;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 22;
            vel.push({ x: (Math.random() - 0.5) * 0.01, y: (Math.random() - 0.5) * 0.008, z: (Math.random() - 0.5) * 0.005 });
        }

        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        const mat = new THREE.PointsMaterial({ map: ptTex, color: 0x00D4FF, size: 0.5, transparent: true, opacity: 0.5, sizeAttenuation: true, blending: THREE.AdditiveBlending, depthWrite: false });
        scene.add(new THREE.Points(geo, mat));

        // Connection lines
        const maxL = 250;
        const lp = new Float32Array(maxL * 6);
        const lg = new THREE.BufferGeometry();
        lg.setAttribute('position', new THREE.BufferAttribute(lp, 3));
        const lm = new THREE.LineBasicMaterial({ color: 0x00D4FF, transparent: true, opacity: 0.04, blending: THREE.AdditiveBlending, depthWrite: false });
        scene.add(new THREE.LineSegments(lg, lm));

        let scrollY = 0;
        window.addEventListener('scroll', () => { scrollY = window.pageYOffset; }, { passive: true });

        function animate() {
            requestAnimationFrame(animate);
            const p = geo.attributes.position.array;
            let li = 0;
            for (let i = 0; i < N; i++) {
                p[i * 3] += vel[i].x; p[i * 3 + 1] += vel[i].y; p[i * 3 + 2] += vel[i].z;
                if (Math.abs(p[i * 3]) > 27.5) vel[i].x *= -1;
                if (Math.abs(p[i * 3 + 1]) > 17.5) vel[i].y *= -1;
                if (Math.abs(p[i * 3 + 2]) > 11) vel[i].z *= -1;
            }
            for (let i = 0; i < N && li < lp.length - 6; i++) {
                for (let j = i + 1; j < N && li < lp.length - 6; j++) {
                    const dx = p[i * 3] - p[j * 3], dy = p[i * 3 + 1] - p[j * 3 + 1], dz = p[i * 3 + 2] - p[j * 3 + 2];
                    if (dx * dx + dy * dy + dz * dz < 18) {
                        lp[li++] = p[i * 3]; lp[li++] = p[i * 3 + 1]; lp[li++] = p[i * 3 + 2];
                        lp[li++] = p[j * 3]; lp[li++] = p[j * 3 + 1]; lp[li++] = p[j * 3 + 2];
                    }
                }
            }
            for (let i = li; i < lp.length; i++) lp[i] = 0;
            geo.attributes.position.needsUpdate = true;
            lg.attributes.position.needsUpdate = true;
            camera.position.y = -scrollY * 0.003;
            renderer.render(scene, camera);
        }
        animate();

        window.addEventListener('resize', () => {
            const nw = window.innerWidth, nh = window.innerHeight;
            camera.aspect = nw / nh; camera.updateProjectionMatrix(); renderer.setSize(nw, nh);
        });
    }

    /* ═══════════════════════════════════════════════════════════════════════ */
    /*                           INITIALIZATION                              */
    /* ═══════════════════════════════════════════════════════════════════════ */
    function init() { initHeroCPU(); initContextCPU(); initParticleField(); }
    if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', init);
    else setTimeout(init, 50);
})();
