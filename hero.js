(() => {
    const hero = document.querySelector('.slider.hx');
    if (!hero) return;
    const box = document.querySelector('dialog');
    const zoom = card => {
        box.firstElementChild.src = card.firstElementChild.src;
        box.showModal();
    };
    hero.querySelectorAll('.ph2').forEach(card => card.onclick = () => zoom(card));
    // swipe on phones
    let x = null;
    hero.addEventListener('touchstart', e => x = e.touches[0].clientX, { passive: true });
    hero.addEventListener('touchend', e => {
        const d = e.changedTouches[0].clientX - x;
        if (Math.abs(d) > 50) hero.querySelector(d > 0 ? '.prev' : '.next').click();
    });
})();
