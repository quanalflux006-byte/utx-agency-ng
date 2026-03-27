document.addEventListener('DOMContentLoaded', function() {
    
    // Animated Hamburger Menu
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuBtn) {
        menuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            menuBtn.classList.toggle('active');
        });
    }
    
    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                navMenu.classList.remove('active');
                menuBtn.classList.remove('active');
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
    
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(5, 5, 24, 0.98)';
        } else {
            navbar.style.background = 'rgba(5, 5, 24, 0.95)';
        }
    });
    
    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = this.querySelector('button');
            const original = btn.textContent;
            btn.textContent = '✓ Message Sent! 🚀';
            btn.style.background = '#27c93f';
            this.reset();
            setTimeout(() => {
                btn.textContent = original;
                btn.style.background = '';
            }, 3000);
        });
    }
    
    // Scroll Reveal
    const revealElements = document.querySelectorAll('.service-card, .work-card, .testimonial-card, .section-header, .about-content, .contact-card');
    revealElements.forEach(el => el.classList.add('reveal'));
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('active');
        });
    }, { threshold: 0.1 });
    
    revealElements.forEach(el => revealObserver.observe(el));
    
    // Counter Animation
    const stats = document.querySelectorAll('.stat-number');
    const animateNumber = (el) => {
        const target = parseInt(el.innerText);
        let current = 0;
        const increment = target / 50;
        const update = () => {
            current += increment;
            if (current < target) {
                el.innerText = Math.floor(current) + (el.innerText.includes('+') ? '+' : '%');
                requestAnimationFrame(update);
            } else {
                el.innerText = target + (el.innerText.includes('+') ? '+' : '%');
            }
        };
        update();
    };
    
    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumber(entry.target);
                statObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    stats.forEach(stat => statObserver.observe(stat));
    
    // 3D Tilt Effect for Cards
    document.querySelectorAll('.service-card, .work-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
    
    // Mouse Parallax for Blobs
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        document.querySelectorAll('.blob').forEach((blob, i) => {
            const speed = (i + 1) * 15;
            blob.style.transform = `translate(${(x - 0.5) * speed}px, ${(y - 0.5) * speed}px) scale(1)`;
        });
    });
    
    // Sparkle Effect on Cards
    document.querySelectorAll('.service-card, .work-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            for(let i = 0; i < 8; i++) {
                const sparkle = document.createElement('div');
                sparkle.innerHTML = '✨';
                sparkle.style.cssText = `
                    position: absolute;
                    font-size: ${Math.random() * 15 + 10}px;
                    pointer-events: none;
                    animation: float 0.5s ease-out forwards;
                    left: ${Math.random() * 100}%;
                    top: ${Math.random() * 100}%;
                    z-index: 100;
                `;
                card.style.position = 'relative';
                card.appendChild(sparkle);
                setTimeout(() => sparkle.remove(), 500);
            }
        });
    });
    
    // Add floating animation to icons
    document.querySelectorAll('.service-icon').forEach(icon => {
        icon.style.animation = 'float 3s ease-in-out infinite';
    });
    
    // Update footer year
    const footerYear = document.querySelector('.footer-bottom p');
    if (footerYear) {
        footerYear.innerHTML = footerYear.innerHTML.replace('2025', new Date().getFullYear());
    }
    
    console.log('🔥 UTX Agency - Full Animation Suite with 3D Tilt & Gradient Borders!');
});
