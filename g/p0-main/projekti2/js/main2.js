// Wait for the DOM to load before running scripts
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Modal Logic
    const seeMoreBtn = document.getElementById('seeMoreBtn');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');

    // Open modal
    seeMoreBtn.addEventListener('click', function () {
        modalOverlay.classList.add('open');
    });

    // Close modal via X button
    modalClose.addEventListener('click', function () {
        modalOverlay.classList.remove('open');
    });

    // Close modal via clicking outside
    modalOverlay.addEventListener('click', function (e) {
        if (e.target === modalOverlay) {
            modalOverlay.classList.remove('open');
        }
    });

    // 2. Progress Bar Animation
    let pct = 40;
    const progressFill = document.getElementById('progressFill');

    setInterval(function () {
        pct = pct >= 100 ? 0 : pct + 0.05;
        if (progressFill) {
            progressFill.style.width = pct + '%';
        }
    }, 300);

    // 3. Pause Ticker on Hover
    const tickerInner = document.querySelector('.ticker-inner');
    
    if (tickerInner) {
        tickerInner.addEventListener('mouseenter', function () {
            tickerInner.style.animationPlayState = 'paused';
        });
        tickerInner.addEventListener('mouseleave', function () {
            tickerInner.style.animationPlayState = 'running';
        });
    }
});