
document.addEventListener('DOMContentLoaded', () => {

    // ICONOS

    if (window.lucide) {
        lucide.createIcons();
    }

    // MENÚ RESPONSIVE

    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {

        menuToggle.addEventListener('click', () => {

            const isOpen = navLinks.classList.toggle('open');

            menuToggle.setAttribute('aria-expanded', isOpen);
            menuToggle.setAttribute(
                'aria-label',
                isOpen ? 'Cerrar menú' : 'Abrir menú'
            );

            menuToggle.innerHTML = isOpen
                ? '<i data-lucide="x"></i>'
                : '<i data-lucide="menu"></i>';

            if (window.lucide) {
                lucide.createIcons();
            }

        });

        navLinks.querySelectorAll('a').forEach(link => {

            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.setAttribute('aria-label', 'Abrir menú');
                menuToggle.innerHTML = '<i data-lucide="menu"></i>';

                if (window.lucide) {
                    lucide.createIcons();
                }
            });

        });

    }

    // DATOS CÓSMICOS

    const facts = [

        'La luz del Sol tarda aproximadamente 8 minutos y 20 segundos en llegar a la Tierra.',

        'Un día en Venus, medido por su rotación, dura más que un año en ese planeta.',

        'La Gran Mancha Roja de Júpiter es una tormenta gigantesca observada desde hace siglos.',

        'En el espacio vacío, el sonido no puede propagarse como lo hace en la Tierra.',

        'Saturno tiene una densidad media inferior a la del agua.',

        'La Luna se aleja de la Tierra aproximadamente 3,8 centímetros cada año.',

        'La galaxia de Andrómeda está a unos 2,5 millones de años luz de nosotros.',

        'Las estrellas de neutrones pueden concentrar más masa que el Sol en una esfera de apenas unos kilómetros de radio.',

        'En Marte se encuentra Olympus Mons, el volcán más grande conocido del sistema solar.',

        'La luz de algunas estrellas que observamos comenzó su viaje antes de que existiera la civilización humana.',

        'Neptuno tarda aproximadamente 165 años terrestres en completar una órbita alrededor del Sol.',

        'El universo observable tiene un diámetro estimado de unos 93.000 millones de años luz.',

        'Mercurio no es el planeta más caliente. Venus posee temperaturas superficiales más elevadas debido a su intenso efecto invernadero.',

        'El Sol contiene aproximadamente el 99,86 % de la masa del sistema solar.',

        'La Estación Espacial Internacional completa una vuelta alrededor de la Tierra aproximadamente cada 90 minutos.'

    ];

    const factText = document.getElementById('spaceFact');
    const newFact = document.getElementById('newFact');

    let currentFact = 0;

    if (factText && newFact) {

        newFact.addEventListener('click', () => {

            let nextFact;

            do {
                nextFact = Math.floor(Math.random() * facts.length);
            } while (nextFact === currentFact);

            currentFact = nextFact;
            factText.textContent = facts[currentFact];

        });

    }

    // CONTADORES ANIMADOS

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    const counters = document.querySelectorAll('.counter');

    const numberFormat = new Intl.NumberFormat('es-CR');

    function animateCounter(element) {

        const target = Number(element.dataset.target);

        if (reducedMotion) {
            element.textContent = numberFormat.format(target);
            return;
        }

        const duration = 1500;
        const startTime = performance.now();

        function update(time) {

            const progress = Math.min(
                (time - startTime) / duration,
                1
            );

            const eased = 1 - Math.pow(1 - progress, 3);

            element.textContent = numberFormat.format(
                Math.floor(target * eased)
            );

            if (progress < 1) {
                requestAnimationFrame(update);
            }

        }

        requestAnimationFrame(update);

    }

    if ('IntersectionObserver' in window) {

        const observer = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.4
        });

        counters.forEach(counter => observer.observe(counter));

    }

    // BOTÓN VOLVER ARRIBA

    const backToTop = document.getElementById('backToTop');

    if (backToTop) {

        window.addEventListener('scroll', () => {

            backToTop.classList.toggle(
                'visible',
                window.scrollY > 500
            );

        }, { passive: true });

        backToTop.addEventListener('click', () => {

            window.scrollTo({
                top: 0,
                behavior: reducedMotion ? 'auto' : 'smooth'
            });

        });

    }

    // FONDO DE ESTRELLAS ANIMADAS

    const canvas = document.getElementById('starfield');

    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    let stars = [];
    let width;
    let height;

    function resizeCanvas() {

        width = window.innerWidth;
        height = window.innerHeight;

        const ratio = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = width * ratio;
        canvas.height = height * ratio;

        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

        const starCount = Math.min(
            180,
            Math.floor(width * height / 6500)
        );

        stars = Array.from({ length: starCount }, () => ({

            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 1.3 + 0.3,
            opacity: Math.random() * 0.6 + 0.2,
            speed: Math.random() * 0.4 + 0.05,
            phase: Math.random() * Math.PI * 2

        }));

        if (reducedMotion) {
            drawStars(0);
        }

    }

    function drawStars(time) {

        ctx.clearRect(0, 0, width, height);

        stars.forEach(star => {

            const opacity = reducedMotion
                ? star.opacity
                : star.opacity * (
                    0.7 + 0.3 * Math.sin(time * 0.001 + star.phase)
                );

            ctx.beginPath();

            ctx.arc(
                star.x,
                star.y,
                star.radius,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = `rgba(190, 215, 255, ${opacity})`;

            ctx.fill();

            if (!reducedMotion) {

                star.y += star.speed * 0.15;

                if (star.y > height) {
                    star.y = 0;
                    star.x = Math.random() * width;
                }

            }

        });

    }

    function animateStars(time) {

        drawStars(time);

        requestAnimationFrame(animateStars);

    }

    window.addEventListener('resize', resizeCanvas);

    resizeCanvas();

    if (!reducedMotion) {
        requestAnimationFrame(animateStars);
    }

});
