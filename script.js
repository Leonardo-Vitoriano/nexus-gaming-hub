document.addEventListener('DOMContentLoaded', () => {
    // 1. Efeito de Navbar Escalonado (Scroll)
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Efeito Glow que Segue o Cursor
    const glowCursor = document.getElementById('glowCursor');
    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;

    // Apenas ativa em desktop
    if (window.innerWidth > 900) {
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // Aparecer suavemente no primeiro movimento
            if (glowCursor.style.opacity == 0 || glowCursor.style.opacity === '') {
                glowCursor.style.opacity = '1';
            }
        });

        // Loop de animação para mover o glow com desfoque de velocidade e suavidade (lerp)
        function animateGlow() {
            currentX += (mouseX - currentX) * 0.1;
            currentY += (mouseY - currentY) * 0.1;
            
            glowCursor.style.transform = `translate(calc(-50% + ${currentX}px), calc(-50% + ${currentY}px))`;
            
            requestAnimationFrame(animateGlow);
        }
        animateGlow();
    }

    // 3. Animações de Entrada Suave ao Scrollar (Intersection Observer)
    const fadeElements = document.querySelectorAll('.fade-in');
    
    // Configuração do observador
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // 15% do elemento precisa estar visível
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Parar de observar depois de visível para melhor performance
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));
});
