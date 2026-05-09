/**
 * Portfolio Website - Interactive Features
 * Ruksar Habib Shaikh | Software Development Portfolio
 * Dark Mode Premium Theme - Multi-page version
 */

(function() {
    'use strict';

    // Typewriter effect for home page only
    const typewriterElement = document.querySelector('.hero-typewriter');
    if (typewriterElement) {
        const texts = [
            'Frontend Developer | Software Development Student',
            'Building responsive web experiences',
            'HTML • CSS • JavaScript • MySQL • ASP.NET',
            'Learning Power BI & Python 📊'
        ];
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        
        function typeEffect() {
            const currentText = texts[textIndex];
            if (isDeleting) {
                typewriterElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typewriterElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
            }
            
            if (!isDeleting && charIndex === currentText.length) {
                isDeleting = true;
                setTimeout(typeEffect, 2000);
                return;
            }
            
            if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                setTimeout(typeEffect, 500);
                return;
            }
            
            const speed = isDeleting ? 40 : 90;
            setTimeout(typeEffect, speed);
        }
        
        typeEffect();
    }

    // Contact form handling (only on contact page)
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');
    
    if (contactForm && formFeedback) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('name')?.value;
            const email = document.getElementById('email')?.value;
            
            if (name && email) {
                formFeedback.textContent = '✨ Message sent successfully! I\'ll get back to you soon.';
                formFeedback.style.color = '#22C55E';
                contactForm.reset();
                setTimeout(() => {
                    formFeedback.textContent = '';
                }, 5000);
            } else {
                formFeedback.textContent = '⚠️ Please fill in all required fields.';
                formFeedback.style.color = '#EF4444';
            }
        });
    }
    
    // Dynamic year in footer
    const footerYear = document.querySelector('footer p');
    if (footerYear) {
        const currentYear = new Date().getFullYear();
        footerYear.innerHTML = footerYear.innerHTML.replace('2025', currentYear);
    }
    
    // Project link placeholder warning
    const projectLinks = document.querySelectorAll('.project-link');
    projectLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            if (link.getAttribute('href') === '#') {
                e.preventDefault();
                console.log('🔗 Update this link with your actual project URL');
            }
        });
    });
    
    // Resume download placeholder
    const resumeBtn = document.querySelector('.resume-cta .btn-primary');
    if (resumeBtn) {
        resumeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('📄 Add your actual resume PDF link here');
            alert('✨ Resume coming soon! Please check back later or reach out directly.');
        });
    }
    
    // Floating badge animation enhancement
    const badges = document.querySelectorAll('.floating-badge');
    badges.forEach((badge, index) => {
        badge.style.animationDelay = `${index * 0.5}s`;
    });
    
    // Console welcome message
    console.log(`
    ╔═══════════════════════════════════════════════════════════════════╗
    ║                                                                   ║
    ║   🚀 RUKSAR HABIB SHAIKH - SOFTWARE DEVELOPER PORTFOLIO           ║
    ║   🌙 Dark Mode Premium Edition | Multi-Page Version               ║
    ║                                                                   ║
    ║   ✅ 3rd Year B.VOC Student @ Poona College                       ║
    ║   💻 Frontend Developer | Data Analytics Enthusiast               ║
    ║   📧 Contact: ruksar.shaikh@example.com                          ║
    ║   🔗 LinkedIn: linkedin.com/in/ruksar-shaikh                     ║
    ║                                                                   ║
    ║   🎨 "Code with passion. Design with purpose. Build with pride."  ║
    ║                                                                   ║
    ╚═══════════════════════════════════════════════════════════════════╝
    `);
    
    // Scroll reveal animation for all pages
    const revealElements = document.querySelectorAll('.project-card, .skill-category, .timeline-card, .achievement-card');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        revealObserver.observe(el);
    });
})();