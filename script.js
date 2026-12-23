const $ = s => document.querySelectorAll(s);
const fit = c => {
    c.width = c.clientWidth;
    c.height = c.clientHeight;
    return c.getContext('2d')
};

function draw(t) {
    t /= 1000;
    $('.ring').forEach(c => {
        const x = fit(c),
            p = c.parentElement.querySelector('.pic'),
            R = p ? p.offsetWidth / 2 + 10 : Math.min(c.width, c.height) * .34;
        x.translate(p ? p.offsetLeft + p.offsetWidth / 2 : c.width / 2, p ? p.offsetTop + p.offsetHeight / 2 : c.height / 2);
        x.lineWidth = 3;
        for (let i = 0; i < 140; i++) {
            const a = i / 140 * 6.283 + t * .15,
                l = 8 + Math.abs(Math.sin(i * .35 + t * 4) * Math.sin(i * .11 - t * 2)) * R * .5;
            x.strokeStyle = `hsl(${255+40*Math.sin(a*2)},95%,72%)`;
            x.beginPath();
            x.moveTo(Math.cos(a) * R, Math.sin(a) * R);
            x.lineTo(Math.cos(a) * (R + l), Math.sin(a) * (R + l));
            x.stroke()
        }
    });
    $('.wave').forEach(c => {
        const x = fit(c);
        for (let k = 0; k < 7; k++) {
            x.strokeStyle = k % 2 ? '#4ee6ff' : '#a855f7';
            x.globalAlpha = 1 - k * .11;
            x.beginPath();
            for (let p = 0; p <= c.width; p += 6) x.lineTo(p, 110 + Math.sin(p * .012 + t * 2 + k * .45) * 70 * Math.sin(p * .004 - t + k * .1));
            x.stroke()
        }
    });
    requestAnimationFrame(draw)
}
requestAnimationFrame(draw);
$('.tilt').forEach(e => {
    e.onpointermove = v => {
        const r = e.getBoundingClientRect();
        e.style.transform = `perspective(700px) rotateY(${((v.clientX-r.left)/r.width-.5)*14}deg) rotateX(${(.5-(v.clientY-r.top)/r.height)*14}deg)`
    };
    e.onpointerleave = () => e.style.transform = ''
});
const slides = $('.slide');
if (slides.length) {
    let n = 0,
        timer;
    const box = document.querySelector('.dots');
    slides.forEach((_, i) => {
        const b = box.appendChild(document.createElement('button'));
        b.ariaLabel = 'Slide ' + (i + 1);
        b.onclick = () => go(i)
    });
    const go = i => {
        n = (i + slides.length) % slides.length;
        slides.forEach((s, k) => s.classList.toggle('on', k == n));
        [...box.children].forEach((b, k) => b.classList.toggle('on', k == n));
        clearTimeout(timer);
        timer = setTimeout(() => go(n + 1), 6000)
    };
    document.querySelector('.prev').onclick = () => go(n - 1);
    document.querySelector('.next').onclick = () => go(n + 1);
    go(0)
}
const tabs = $('.tabs button'),
    sets = $('.set'),
    show = i => {
        tabs.forEach((b, k) => b.classList.toggle('on', k == i));
        sets.forEach((s, k) => s.classList.toggle('on', k == i))
    };
tabs.forEach((b, i) => b.onclick = () => show(i));
if (tabs.length) show(0);
const d = document.querySelector('dialog');
$('.ph').forEach(b => b.onclick = () => {
    d.firstChild.src = b.firstChild.src;
    d.showModal()
});
d.onclick = () => d.close();
const io = new IntersectionObserver(l => l.forEach(e => {
    if (e.isIntersecting) {
        const t = e.target;
        t.classList.add('in');
        io.unobserve(t);
        setTimeout(() => t.classList.remove('flip', 'in'), 900)
    }
}));
$('.cards li').forEach(e => {
    e.classList.add('flip');
    io.observe(e)
});
// 3D sound landscape: neon ridges rolling towards the viewer
const land = t => {
    t /= 1000;
    $('.land').forEach(c => {
        const x = fit(c),
            W = c.width,
            H = c.height;
        for (let r = 0; r < 16; r++) {
            const z = (r + t * 2 % 1) / 16,
                y = 30 + z * z * (H - 40),
                w = W * (.4 + z * .8),
                row = r - Math.floor(t * 2);
            x.beginPath();
            for (let i = 0; i <= 80; i++) {
                const u = i / 80,
                    h = Math.pow(Math.sin(u * Math.PI), 3) * Math.abs(Math.sin(i * .35 + row * .9) * Math.cos(i * .13 - row * .5)) * 70 * (.3 + z);
                x.lineTo(W / 2 + (u - .5) * w, y - h)
            }
            x.strokeStyle = r % 2 ? '#4ee6ff' : '#a855f7';
            x.globalAlpha = .2 + z * .8;
            x.lineWidth = 1 + z * 2;
            x.stroke()
        }
    });
    requestAnimationFrame(land)
};
requestAnimationFrame(land);

// mobile menu
const burger = document.querySelector('.burger');
if (burger) burger.onclick = () => burger.setAttribute('aria-expanded', document.querySelector('nav').classList.toggle('open'));
// testimonials: 3D rotating cards
const tms = document.querySelectorAll('.tm');
if (tms.length) {
    const box = document.querySelector('.tms');
    const [back, next] = document.querySelectorAll('.tm-nav button');
    let cur = 0;
    const turn = step => {
        cur = (cur + step + tms.length) % tms.length;
        tms.forEach((card, i) => {
            let pos = (i - cur + tms.length) % tms.length;
            if (pos > tms.length / 2) pos -= tms.length;
            card.style.setProperty('--p', pos);
            card.style.setProperty('--a', Math.abs(pos));
            card.classList.toggle('now', pos === 0);
        });
    };
    back.onclick = () => turn(-1);
    next.onclick = () => turn(1);
    turn(0);
    setInterval(() => {
        if (!box.matches(':hover')) turn(1);
    }, 4000);
}

// gallery videos: only one plays at a time
const vids = $('.vgrid video, .reel video');
vids.forEach(v => v.onplay = () => vids.forEach(o => o !== v && o.pause()));

// home page video reel
$('.reel').forEach(r => {
    const v = r.querySelector('video');
    v.addEventListener('play', () => r.classList.add('playing'));
    v.addEventListener('pause', () => r.classList.remove('playing'));
});
const strip = document.querySelector('.reel-strip');
if (strip) document.querySelectorAll('.reel-nav button').forEach((b, i) =>
    b.onclick = () => strip.scrollBy({ left: (i ? 1 : -1) * strip.clientWidth * .8, behavior: 'smooth' }));

// residency and festival cards: endless auto scroll, pauses while touched or hovered
document.querySelectorAll('.fcs').forEach((row, n) => {
    const cards = [...row.children];
    if (!cards.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    row.classList.add('roll');
    const copy = () => cards.forEach(c => {
        const d = c.cloneNode(true);
        d.setAttribute('aria-hidden', 'true');
        d.tabIndex = -1;
        row.appendChild(d);
    });
    copy();
    const loop = () => row.children[cards.length].offsetLeft - row.children[0].offsetLeft;
    while (row.scrollWidth < loop() + row.clientWidth * 2) copy();
    const dir = n % 2 ? -1 : 1;
    let pos = dir < 0 ? loop() : 0, held = false, last = 0;
    row.scrollLeft = pos;
    row.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') held = true; });
    row.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') held = false; });
    row.addEventListener('touchstart', () => held = true, { passive: true });
    row.addEventListener('touchend', () => setTimeout(() => held = false, 1500));
    row.addEventListener('touchcancel', () => held = false);
    const step = t => {
        const dt = Math.min(t - last, 50);
        last = t;
        if (held) pos = row.scrollLeft;
        else {
            pos = (pos + dir * dt * .05 + loop()) % loop();
            row.scrollLeft = pos;
        }
        requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
});

// photo collage: cards flip in when scrolled into view
document.querySelectorAll('.snaps').forEach(m => {
    m.classList.add('wait');
    new IntersectionObserver((list, watch) => {
        if (list[0].isIntersecting) {
            m.classList.remove('wait');
            watch.disconnect();
        }
    }, { threshold: .15 }).observe(m);
});
