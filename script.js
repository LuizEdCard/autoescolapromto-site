document.addEventListener('DOMContentLoaded', function () {
    const header = document.getElementById('header');
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('mainNav');
    const navLinks = document.querySelectorAll('.header__nav-link');
    const contactForm = document.getElementById('contactForm');

    let lastScroll = 0;

    window.addEventListener('scroll', function () {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 80) {
            header.classList.add('header--scrolled');
        } else {
            header.classList.remove('header--scrolled');
        }
        lastScroll = currentScroll;
    });

    hamburger.addEventListener('click', function () {
        hamburger.classList.toggle('active');
        nav.classList.toggle('active');
        const expanded = hamburger.getAttribute('aria-expanded') === 'true' ? 'false' : 'true';
        hamburger.setAttribute('aria-expanded', expanded);
    });

    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            hamburger.classList.remove('active');
            nav.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const href = anchor.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offset = header.offsetHeight;
                const targetPos = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top: targetPos, behavior: 'smooth' });
            }
        });
    });

    // FAQ accordion
    document.querySelectorAll('.faq__question').forEach(function (btn) {
        btn.addEventListener('click', function () {
            const item = btn.closest('.faq__item');
            const isActive = item.classList.contains('active');

            // Close all
            document.querySelectorAll('.faq__item').forEach(function (el) {
                el.classList.remove('active');
                el.querySelector('.faq__question').setAttribute('aria-expanded', 'false');
            });

            // Open clicked if it wasn't active
            if (!isActive) {
                item.classList.add('active');
                btn.setAttribute('aria-expanded', 'true');
            }
        });
    });

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const nome = document.getElementById('nome').value.trim();
            const telefone = document.getElementById('telefone').value.trim();
            const interesse = document.getElementById('interesse').value;
            const mensagem = document.getElementById('mensagem').value.trim();

            if (!nome || !telefone || !mensagem) {
                alert('Por favor, preencha os campos obrigatórios.');
                return;
            }

            const text = 'Olá! Meu nome é ' + nome + '. Tenho interesse em: ' + interesse + '. Minha mensagem: ' + mensagem + '. Meu telefone: ' + telefone;
            const encoded = encodeURIComponent(text);
            window.open('https://wa.me/556233622300?text=' + encoded, '_blank');
        });
    }
});
