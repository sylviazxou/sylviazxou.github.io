const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

function setUpOrbit(field) {
    const nodes = Array.from(field.querySelectorAll('[data-slot]'));
    const buttons = document.querySelectorAll('[data-orbit-step]');
    const slots = 6;
    const rotate = direction => {
        for (const node of nodes) {
            node.dataset.slot = (Number(node.dataset.slot) + direction + slots) % slots;
        }
    };

    if (nodes.length < 2) return;
    field.classList.add('is-draggable');
    for (const button of buttons) {
        button.hidden = false;
        button.addEventListener('click', () => rotate(Number(button.dataset.orbitStep)));
    }

    let gesture;
    let suppressClick = false;
    field.addEventListener('pointerdown', event => {
        if (!event.isPrimary || event.button !== 0) return;
        suppressClick = false;
        gesture = { id: event.pointerId, x: event.clientX, y: event.clientY };
    });
    field.addEventListener('dragstart', event => event.preventDefault());
    field.addEventListener('pointermove', event => {
        if (event.pointerId !== gesture?.id || field.hasPointerCapture(event.pointerId)) return;
        const horizontal = Math.abs(event.clientX - gesture.x);
        const vertical = Math.abs(event.clientY - gesture.y);
        if (horizontal > 18 && horizontal > vertical * 1.25) {
            suppressClick = true;
            field.setPointerCapture(event.pointerId);
            field.classList.add('is-dragging');
        }
    });
    field.addEventListener('pointerup', event => {
        if (event.pointerId !== gesture?.id) return;
        const distance = event.clientX - gesture.x;
        if (suppressClick && Math.abs(distance) >= 34) rotate(Math.sign(distance));
        gesture = undefined;
        field.classList.remove('is-dragging');
    });
    field.addEventListener('pointercancel', () => {
        gesture = undefined;
        suppressClick = false;
        field.classList.remove('is-dragging');
    });
    field.addEventListener('click', event => {
        if (!suppressClick || event.detail === 0) return;
        event.preventDefault();
        suppressClick = false;
    }, true);
}

function setUpRail(room) {
    const rail = room.querySelector('.museum-rail');
    const controls = room.querySelector('.room-steps');
    if (!rail || !controls) return;
    const previous = controls.querySelector('[data-rail-step="-1"]');
    const next = controls.querySelector('[data-rail-step="1"]');

    function update() {
        const end = rail.scrollWidth - rail.clientWidth;
        controls.hidden = end <= 2;
        previous.disabled = rail.scrollLeft <= 2;
        next.disabled = rail.scrollLeft >= end - 2;
    }

    function move(direction) {
        const origin = rail.getBoundingClientRect().left - rail.scrollLeft;
        const stops = Array.from(rail.children, item => item.getBoundingClientRect().left - origin);
        if (direction < 0) stops.reverse();
        const end = rail.scrollWidth - rail.clientWidth;
        const nextStop = stops.find(stop => direction * (stop - rail.scrollLeft) > 2);
        const left = Math.max(0, Math.min(end, nextStop ?? (direction < 0 ? 0 : end)));
        rail.scrollTo({ left, behavior: motion.matches ? 'instant' : 'smooth' });
    }

    previous.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    rail.addEventListener('scroll', update, { passive: true });
    new ResizeObserver(update).observe(rail);
    update();
}

function setUpCollection(room) {
    const toggle = room.querySelector('.rotation-toggle');
    const domains = Array.from(room.querySelectorAll('.room-entry')).filter(entry => entry.querySelector('.domain-controls'));
    if (domains.length === 0) return;
    let paused = false;
    const rotations = domains.map(setUpDomain);

    function updateRotation() {
        toggle.hidden = motion.matches;
        toggle.textContent = paused ? 'Resume rotation' : 'Pause rotation';
        for (const update of rotations) update();
    }

    function setUpDomain(entry, index) {
        const list = entry.querySelector('.domain-objects');
        const objects = Array.from(list.children);
        const controls = entry.querySelector('.domain-controls');
        const count = controls.querySelector('.domain-count');
        const announcement = controls.querySelector('.domain-announcement');
        const interval = 10500 + index * 3100;
        let active = 0;
        let visible = false;
        let timer;

        function show(direction, announce = false) {
            objects[active].removeAttribute('data-visible');
            active = (active + direction + objects.length) % objects.length;
            objects[active].setAttribute('data-visible', '');
            count.textContent = `${active + 1} / ${objects.length}`;
            if (announce) {
                announcement.textContent = `Object ${active + 1} of ${objects.length}. ${objects[active].querySelector('h4').textContent}.`;
            }
        }

        function schedule() {
            clearTimeout(timer);
            if (paused || motion.matches || !visible || document.hidden || entry.matches(':hover, :focus-within')) return;
            timer = setTimeout(() => {
                show(1);
                schedule();
            }, interval);
        }

        list.classList.add('is-rotating');
        controls.hidden = false;
        show(0);
        for (const button of controls.querySelectorAll('button')) {
            button.addEventListener('click', () => {
                show(Number(button.dataset.objectStep), true);
                schedule();
            });
        }
        for (const event of ['pointerenter', 'pointerleave', 'focusin', 'focusout']) {
            entry.addEventListener(event, () => requestAnimationFrame(schedule));
        }
        new IntersectionObserver(([state]) => {
            visible = state.intersectionRatio >= .6;
            schedule();
        }, { threshold: .6 }).observe(entry);
        return schedule;
    }

    toggle.addEventListener('click', () => {
        paused = !paused;
        updateRotation();
    });
    motion.addEventListener('change', updateRotation);
    document.addEventListener('visibilitychange', updateRotation);
    updateRotation();
}

const orbit = document.querySelector('[data-orbit-field]');
if (orbit) setUpOrbit(orbit);
for (const room of document.querySelectorAll('.museum-room')) setUpRail(room);
setUpCollection(document.querySelector('.museum-room--collections'));
