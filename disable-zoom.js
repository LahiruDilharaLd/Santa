// Disable zoom using keyboard (Ctrl +, Ctrl -, Ctrl 0)
document.addEventListener('keydown', function (e) {
    if (e.ctrlKey && (
        e.key === '+' ||
        e.key === '-' ||
        e.key === '=' ||
        e.key === '0'
    )) {
        e.preventDefault();
    }
});

// Disable zoom using mouse wheel + Ctrl
document.addEventListener('wheel', function (e) {
    if (e.ctrlKey) {
        e.preventDefault();
    }
}, { passive: false });

// Disable zoom using touch gestures (pinch zoom)
document.addEventListener('touchstart', function (e) {
    if (e.touches.length > 1) {
        e.preventDefault();
    }
}, { passive: false });

document.addEventListener('touchmove', function (e) {
    if (e.touches.length > 1) {
        e.preventDefault();
    }
}, { passive: false });
