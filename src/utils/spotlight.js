const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

export function handleCardMouseMove(event, maxTilt = 10) {
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const percentX = (x / rect.width - 0.5) * 2;
    const percentY = (y / rect.height - 0.5) * 2;
    const rotateY = (percentX * maxTilt).toFixed(2);
    const rotateX = (-percentY * maxTilt).toFixed(2);
    const glossX = ((x / rect.width) * 100).toFixed(1);
    const glossY = ((y / rect.height) * 100).toFixed(1);

    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
    card.style.setProperty('--tilt-x', `${rotateX}deg`);
    card.style.setProperty('--tilt-y', `${rotateY}deg`);
    card.style.setProperty('--gloss-x', `${glossX}%`);
    card.style.setProperty('--gloss-y', `${glossY}%`);
}

export function handleCardMouseLeave(event) {
    const card = event.currentTarget;
    card.style.setProperty('--tilt-x', '0deg');
    card.style.setProperty('--tilt-y', '0deg');
}
