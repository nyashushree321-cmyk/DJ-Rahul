(() => {
    const g = document.getElementById('gallery');
    if (!g) return;
    g.classList.add('g3');
    g.querySelector(':scope > h2').outerHTML = '<div class="g-head"><h2>Gallery</h2><p class="g-script">Unforgettable <em>Moments</em></p><p class="g-tags">Music • Dance • Celebrations</p></div>';
    const logos = { 'Shiro': 'shiro.jpeg', 'Fashion Bar & Lounge (Le Meridien)': 'fashionlaungebar.jpeg', 'Loft 38': 'loft38.jpeg', 'The Black Rabbit': 'black rabbit.jpeg' };
    const box = document.querySelector('dialog');
    const sets = [...g.querySelectorAll('.set')];
    sets.forEach(set => {
        const title = set.querySelector('h3');
        title.className = 'g-title';
        const logo = logos[title.textContent.trim()];
        if (logo) title.insertAdjacentHTML('afterbegin', `<img src="images/${encodeURI(logo)}" alt="">`);
        const stage = set.querySelector('.grid');
        stage.className = 'g-stage';
        const cards = [...stage.querySelectorAll('.ph')];
        const real = cards.length;
        // events with very few photos repeat them, so both sides are always filled
        while (cards.length < 4) cards.push(stage.appendChild(cards[cards.length - real].cloneNode(true)));
        cards.forEach(card => card.style.setProperty('--img', `url("${card.querySelector('img').src}")`));
        const total = cards.length;
        const dots = document.createElement('div');
        dots.className = 'g-dots';
        let now = 0, seen = false;
        const show = i => {
            now = (i + total) % total;
            cards.forEach((card, k) => {
                let p = (k - now + total) % total;
                if (p > total / 2) p -= total;
                // with only two photos, keep one on the right
                card.style.setProperty('--p', p);
                card.style.setProperty('--a', Math.abs(p));
                card.classList.toggle('now', p === 0);
                card.classList.toggle('far', Math.abs(p) > 1);
                card.tabIndex = Math.abs(p) > 1 ? -1 : 0;
                
            });
            [...dots.children].forEach((d, k) => d.classList.toggle('on', k === now % real));
        };
        cards.forEach((card, i) => {
            if (i < real) {
                const dot = dots.appendChild(document.createElement('button'));
                dot.type = 'button';
                dot.ariaLabel = 'Photo ' + (i + 1);
                dot.onclick = () => show(i);
            }
            card.onclick = () => {
                if (i !== now) return show(i);
                box.querySelector('img').src = card.querySelector('img').src;
                box.showModal();
            };
        });
        [['‹', -1, 'Previous'], ['›', 1, 'Next']].forEach(([text, step, label]) => {
            const b = stage.appendChild(document.createElement('button'));
            b.type = 'button';
            b.className = 'g-arr ' + label.toLowerCase();
            b.textContent = text;
            b.ariaLabel = label + ' photo';
            b.onclick = () => show(now + step);
        });
        stage.insertAdjacentHTML('beforeend', '<i class="g-ring" aria-hidden="true"></i>');
        set.appendChild(dots);
        show(0);
        new IntersectionObserver(([e]) => {
            seen = e.isIntersecting;
            if (seen) set.classList.add('seen');
        }, { threshold: .25 }).observe(set);
        setInterval(() => {
            if (seen && !box.open) show(now + 1);
        }, 2800);
    });
    // the event names now jump to their own section
    g.querySelectorAll('.tabs button').forEach((b, i) => b.onclick = () => sets[i].scrollIntoView({ behavior: 'smooth', block: 'center' }));
})();
