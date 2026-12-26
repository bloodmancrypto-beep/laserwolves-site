document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Анимация появления элементов при скролле (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target); // Анимируем только один раз
            }
        });
    }, {
        threshold: 0.1, // Элемент появится, когда покажется на 10%
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 2. Логика модальных окон (открытие при клике на иконки)
    const cards = document.querySelectorAll('.feature-card');
    const closeButtons = document.querySelectorAll('.close-modal');
    const modals = document.querySelectorAll('.modal-overlay');

    // Открытие
    cards.forEach(card => {
        card.addEventListener('click', () => {
            const targetId = card.getAttribute('data-target');
            const modal = document.getElementById(targetId);
            if (modal) {
                modal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Блокируем скролл фона
            }
        });
    });

    // Закрытие на крестик
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal-overlay');
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Закрытие по клику на темный фон
    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    // 3. Легкий интерактив: параллакс для фонового свечения при движении мыши
    const bgGlow = document.querySelector('.bg-glow');
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth) * 20 - 10;
        const y = (e.clientY / window.innerHeight) * 20 - 10;
        bgGlow.style.transform = `translate(calc(-50% + ${x}px), ${y}px)`;
    });
});