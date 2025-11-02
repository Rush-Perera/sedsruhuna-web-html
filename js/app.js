// Smooth Scrolling for Nav Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (!href || href === '#') return;
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Form Submission (Placeholder - Add real functionality if needed)
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Message sent! (This is a placeholder)');
    });
}

// Rocket Animation Trigger on Scroll (Optional enhancement)
const rocket = document.querySelector('.rocket');
if (rocket) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduceMotion) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 80) rocket.style.animationPlayState = 'running';
        });
    } else {
        rocket.style.animation = 'none';
    }
}

// Parallax tilt for hero content
const hero = document.querySelector('.hero');
const heroContent = document.querySelector('.hero-content');
if (hero && heroContent) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduceMotion) {
        hero.addEventListener('mousemove', (e) => {
            const rect = hero.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            heroContent.style.transform = `rotateX(${y * -4}deg) rotateY(${x * 6}deg) translateZ(0)`;
        });
        hero.addEventListener('mouseleave', () => {
            heroContent.style.transform = 'none';
        });
    }
}

// Active nav link on scroll
const sections = Array.from(document.querySelectorAll('section[id]'));
const navLinks = Array.from(document.querySelectorAll('nav a[href^="#"]'));
const setActive = () => {
    const y = window.scrollY + 120; // offset for fixed nav
    let current = sections[0]?.id;
    for (const sec of sections) {
        const top = sec.offsetTop;
        if (y >= top) current = sec.id;
    }
    navLinks.forEach(a => {
        if (!current) return;
        const isActive = a.getAttribute('href') === `#${current}`;
        a.style.background = isActive ? 'linear-gradient(180deg, var(--accent-2), var(--accent))' : '';
        a.style.color = isActive ? '#001018' : '';
        a.style.boxShadow = isActive ? '0 0 40px rgba(34,211,238,0.25)' : '';
    });
};
window.addEventListener('scroll', setActive);
window.addEventListener('load', setActive);

// Hero background slider
(function initHeroSlider(){
    const container = document.querySelector('.hero-bg');
    const hero = document.querySelector('.hero');
    const dotsWrap = document.querySelector('.hero-dots');
    const detailEl = document.querySelector('.hero-details .detail');
    const heroTitle = document.getElementById('hero-title');
    const subtitleEl = document.querySelector('.hero-content p');
    if (!container || !hero || !dotsWrap) return;
            const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const slides = Array.from(container.querySelectorAll('.slide'));
        if (slides.length <= 1) {
            if (slides[0]) slides[0].classList.add('active');
            const t = slides[0]?.getAttribute('data-detail') || '';
            const st = slides[0]?.getAttribute('data-subtitle') || '';
        if (detailEl) detailEl.innerHTML = t;
        if (heroTitle) heroTitle.textContent = t.replace(/<br.*?>/gi, ' ');
            if (subtitleEl) subtitleEl.innerHTML = st;
            return;
        }
    const INTERVAL_MS = 5000;
            // find initial active slide (fallback to 0)
            let idx = Math.max(0, slides.findIndex(s => s.classList.contains('active')));
            slides.forEach((s, i) => s.classList.toggle('active', i === idx));
            // set initial detail
            const t = slides[idx]?.getAttribute('data-detail') || '';
            const st = slides[idx]?.getAttribute('data-subtitle') || '';
            if (detailEl) detailEl.innerHTML = t;
            if (heroTitle) heroTitle.textContent = t.replace(/<br.*?>/gi, ' ');
            if (subtitleEl) subtitleEl.innerHTML = st;
            // build dots
            const dots = slides.map((_, i) => {
        const b = document.createElement('button');
                if (i === idx) b.classList.add('active');
                b.addEventListener('click', () => { pause(); go(i); resume(); });
        dotsWrap.appendChild(b);
        return b;
    });

        if (reduceMotion) {
            // disable transitions but keep functional rotation
            slides.forEach(s => { s.style.transition = 'none'; });
        }

        function go(n){
            if (n === idx) return;
        slides[idx].classList.remove('active');
        dots[idx].classList.remove('active');
        idx = (n + slides.length) % slides.length;
        slides[idx].classList.add('active');
        dots[idx].classList.add('active');
        if (detailEl) {
            // small fade transition for text swap
            detailEl.style.opacity = '0';
            detailEl.style.transform = 'translateY(6px)';
            const nextText = slides[idx]?.getAttribute('data-detail') || '';
            const nextSubtitle = slides[idx]?.getAttribute('data-subtitle') || '';
            // Also fade out subtitle
            if (subtitleEl) {
                subtitleEl.style.opacity = '0';
                subtitleEl.style.transform = 'translateY(6px)';
            }
            setTimeout(() => {
                detailEl.innerHTML = nextText;
                detailEl.style.opacity = '1';
                detailEl.style.transform = 'translateY(0)';
                if (subtitleEl) {
                    subtitleEl.innerHTML = nextSubtitle;
                    subtitleEl.style.opacity = '1';
                    subtitleEl.style.transform = 'translateY(0)';
                }
            }, 150);
        }
        if (heroTitle) {
            const raw = slides[idx]?.getAttribute('data-detail') || '';
            heroTitle.textContent = raw.replace(/<br.*?>/gi, ' ');
        }
    }

        let timer = setInterval(() => go(idx + 1), INTERVAL_MS);
    function pause(){ clearInterval(timer); }
        function resume(){ timer = setInterval(() => go(idx + 1), INTERVAL_MS); }

})();

// Mobile drawer menu
(function initMobileDrawer(){
    const toggle = document.querySelector('.menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const scrim = document.querySelector('.scrim');
    const focusableSel = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
    if (!toggle || !drawer || !scrim) return;

    function open(){
        drawer.hidden = false;
        drawer.classList.add('show');
        scrim.classList.add('show');
        toggle.classList.add('active');
        toggle.setAttribute('aria-expanded', 'true');
        document.body.classList.add('lock-scroll');
        const first = drawer.querySelector(focusableSel);
        first && first.focus();
        document.addEventListener('keydown', onKey);
    }
    function close(){
        drawer.classList.remove('show');
        scrim.classList.remove('show');
        toggle.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('lock-scroll');
        document.removeEventListener('keydown', onKey);
        setTimeout(() => { drawer.hidden = true; }, 250);
        toggle.focus();
    }
    function onKey(e){ if (e.key === 'Escape') close(); }

    toggle.addEventListener('click', () => {
        const expanded = toggle.getAttribute('aria-expanded') === 'true';
        expanded ? close() : open();
    });
        scrim.addEventListener('click', close);
        drawer.addEventListener('click', (e) => {
            const el = e.target;
            if (!(el instanceof Element)) return;
            if (el.matches('[data-close-drawer]') || el.closest('a[href^="#"]')) close();
        });
})();

// Cosmic background canvas renderer
(function initCosmicCanvas(){
    const canvas = document.getElementById('cosmicCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const particles = [];
    const BASE_PARTICLE_COUNT = 260;
    let particleTarget = BASE_PARTICLE_COUNT;
    let motionScale = 1;
    let pointerDecay = 0.94;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, influence: 0 };

    let width = 0;
    let height = 0;
    let maxRadius = 0;
    let animationId = null;

    function resetParticle(particle){
        particle.theta = Math.random() * Math.PI * 2;
        particle.distance = (Math.random() * 0.65 + 0.35) * maxRadius;
        particle.angular = (Math.random() * 0.003 + 0.0004) * (Math.random() > 0.5 ? 1 : -1) * (0.55 + motionScale * 0.9);
        particle.depth = Math.random();
        particle.hue = 200 + Math.random() * 50;
        particle.trail = (Math.random() * 0.4 + 0.35) * maxRadius * 0.08 * (0.7 + motionScale * 0.5);
        return particle;
    }

    function seedParticles(){
        particles.length = 0;
        for (let i = 0; i < particleTarget; i++) {
            particles.push(resetParticle({}));
        }
    }

    function setTransform(){
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.scale(dpr, dpr);
    }

    function renderStatic(){
        setTransform();
        ctx.clearRect(0, 0, width, height);
        const gradient = ctx.createRadialGradient(width / 2, height / 2, maxRadius * 0.05, width / 2, height / 2, maxRadius * 0.6);
        gradient.addColorStop(0, 'rgba(56,189,248,0.25)');
        gradient.addColorStop(0.35, 'rgba(37,99,235,0.12)');
        gradient.addColorStop(1, 'rgba(5,6,12,0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
    }

    function resize(){
        width = window.innerWidth;
        height = window.innerHeight;
        maxRadius = Math.sqrt(width * width + height * height);
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        pointer.x = pointer.tx = width / 2;
        pointer.y = pointer.ty = height / 2;
    }

    function animate(){
        animationId = requestAnimationFrame(animate);
        setTransform();
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = 'rgba(3,7,18,0.28)';
        ctx.fillRect(0, 0, width, height);

        pointer.x += (pointer.tx - pointer.x) * 0.07;
        pointer.y += (pointer.ty - pointer.y) * 0.07;
        pointer.influence *= pointerDecay;
        const centerX = width / 2 + (pointer.x - width / 2) * 0.18;
        const centerY = height / 2 + (pointer.y - height / 2) * 0.18;
        const twist = ((pointer.x / width) - 0.5) * 0.02;
        const warp = 1 + pointer.influence * 0.8 * motionScale;

        ctx.globalCompositeOperation = 'lighter';
        ctx.lineCap = 'round';

        for (let i = 0; i < particles.length; i++) {
            const particle = particles[i];
            const drift = (0.9 + particle.depth * 1.4) * warp * (0.55 + motionScale * 0.75);
            particle.distance -= drift;
            particle.theta += particle.angular + twist;

            if (particle.distance < 24) {
                resetParticle(particle);
                continue;
            }

            const cos = Math.cos(particle.theta);
            const sin = Math.sin(particle.theta);
            const x = centerX + cos * particle.distance;
            const y = centerY + sin * particle.distance;
            const trailX = centerX + cos * (particle.distance + particle.trail);
            const trailY = centerY + sin * (particle.distance + particle.trail);

            ctx.strokeStyle = `hsla(${particle.hue}, 82%, ${60 + particle.depth * 20}%, ${0.22 + particle.depth * 0.35})`;
            ctx.lineWidth = Math.max(0.6, (1.8 - particle.depth) * 0.9);
            ctx.beginPath();
            ctx.moveTo(trailX, trailY);
            ctx.lineTo(x, y);
            ctx.stroke();
        }

        ctx.globalCompositeOperation = 'screen';
        const glow = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, maxRadius * 0.4);
        glow.addColorStop(0, 'rgba(14,165,233,0.18)');
        glow.addColorStop(0.45, 'rgba(125,211,252,0.08)');
        glow.addColorStop(1, 'rgba(8,11,22,0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
    }

    function start(){
        if (animationId) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }
        renderStatic();
        animate();
    }

    function stop(){
        if (animationId) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }
    }

    function onPreferenceChange(event){
        stop();
        syncPreferences(event.matches);
        start();
    }

    function onPointer(e){
        pointer.tx = e.clientX;
        pointer.ty = e.clientY;
        pointer.influence = 1;
    }

    function syncPreferences(prefersReduce){
        motionScale = prefersReduce ? 0.45 : 1;
        pointerDecay = prefersReduce ? 0.9 : 0.94;
        particleTarget = prefersReduce ? Math.round(BASE_PARTICLE_COUNT * 0.65) : BASE_PARTICLE_COUNT;
        seedParticles();
        renderStatic();
    }

    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('pointerdown', onPointer, { passive: true });
    window.addEventListener('pointerout', (event) => {
        if (event.relatedTarget) return;
        pointer.tx = width / 2;
        pointer.ty = height / 2;
    });
    window.addEventListener('blur', () => {
        pointer.tx = width / 2;
        pointer.ty = height / 2;
    });

    window.addEventListener('resize', () => {
        resize();
        syncPreferences(reduceMotion.matches);
        start();
    });

    if (typeof reduceMotion.addEventListener === 'function') {
        reduceMotion.addEventListener('change', onPreferenceChange);
    } else if (typeof reduceMotion.addListener === 'function') {
        reduceMotion.addListener(onPreferenceChange);
    }

    resize();
    syncPreferences(reduceMotion.matches);
    start();
})();