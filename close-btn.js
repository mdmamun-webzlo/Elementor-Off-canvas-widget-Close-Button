document.addEventListener('DOMContentLoaded', function () {
  document.body.addEventListener('click', function (e) {
    const closeBtn = e.target.closest('.close-icon, .e-off-canvas__overlay');
    if (!closeBtn) return;

    const offCanvas = closeBtn.closest('.e-off-canvas');
    if (!offCanvas) return;

    // Set aria-hidden to true — triggers your CSS to hide it
    offCanvas.setAttribute('aria-hidden', 'true');
  });
});
