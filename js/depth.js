"use strict";
(() => {
    const root = document.documentElement;
    const on = () => root.classList.contains('fx-on');
    const SPOT = '.kv,.list-row,.tr-row,.detail-section,.set-row';
    let frame = 0;
    let last = null;
    const paint = () => {
        frame = 0;
        const target = last?.target;
        if (!last || !(target instanceof Element))
            return;
        const el = target.closest(SPOT);
        if (!el)
            return;
        const box = el.getBoundingClientRect();
        el.style.setProperty('--dx', `${last.clientX - box.left}px`);
        el.style.setProperty('--dy', `${last.clientY - box.top}px`);
    };
    addEventListener('pointermove', (e) => {
        if (!on() || e.pointerType !== 'mouse')
            return;
        last = e;
        frame ||= requestAnimationFrame(paint);
    }, { passive: true });
    const app = document.getElementById('app');
    if (!app)
        return;
    const pulse = document.createElement('div');
    pulse.className = 'dp-pulse';
    pulse.setAttribute('aria-hidden', 'true');
    pulse.innerHTML = '<svg viewBox="0 0 240 24" preserveAspectRatio="none"><path pathLength="100" d="M0 12h88l8-8 12 17 9-13 6 4h117"/></svg>';
    document.body.append(pulse);
    let seen = '';
    new MutationObserver(() => {
        const title = app.querySelector('h1,h2')?.textContent ?? '';
        if (!on() || title === seen)
            return;
        seen = title;
        pulse.classList.remove('go');
        void pulse.offsetWidth;
        pulse.classList.add('go');
    }).observe(app, { childList: true });
})();
