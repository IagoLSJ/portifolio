/* ============================================
   PORTFOLIO JAVASCRIPT
   Author: José Iago da Silva Lima
   Description: Interactive functionality for portfolio
   ============================================ */

// ============================================
// NAVIGATION MENU
// ============================================

const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navLinks = document.querySelectorAll('.nav__link');

// Show mobile menu
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}

// Hide mobile menu
if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}

// Close menu when clicking on nav links
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
});

// ============================================
// HEADER SCROLL SHADOW
// ============================================

function scrollHeader() {
    const header = document.getElementById('header');

    // Add scroll-header class when scroll is greater than 50px
    if (window.scrollY >= 50) {
        header.classList.add('scroll-header');
    } else {
        header.classList.remove('scroll-header');
    }
}

window.addEventListener('scroll', scrollHeader);

// ============================================
// ACTIVE LINK ON SCROLL
// ============================================

const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100;
        const sectionId = current.getAttribute('id');
        const navLink = document.querySelector('.nav__link[href*=' + sectionId + ']');

        if (navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add('active-link');
            } else {
                navLink.classList.remove('active-link');
            }
        }
    });
}

window.addEventListener('scroll', scrollActive);

// ============================================
// SCROLL REVEAL ANIMATION
// ============================================

function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');

    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
}

// Add reveal class to elements that should animate
window.addEventListener('DOMContentLoaded', () => {
    // Add reveal class to sections
    const animateSections = [
        '.about__content',
        '.exp-card',
        '.skill-category',
        '.project-card',
        '.contact-card',
    ];

    animateSections.forEach(selector => {
        document.querySelectorAll(selector).forEach(element => {
            element.classList.add('reveal');
        });
    });

    // Initial check
    revealOnScroll();
});

window.addEventListener('scroll', revealOnScroll);

// ============================================
// BACK TO TOP BUTTON
// ============================================

const backToTopButton = document.getElementById('backToTop');

function toggleBackToTop() {
    // Show button when scroll is greater than 400px
    if (window.scrollY >= 400) {
        backToTopButton.classList.add('show');
    } else {
        backToTopButton.classList.remove('show');
    }
}

window.addEventListener('scroll', toggleBackToTop);

// Scroll to top when clicking the button
backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================
// SMOOTH SCROLL FOR ALL LINKS
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        // Only prevent default for internal links
        if (href !== '#' && href.startsWith('#')) {
            e.preventDefault();

            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ============================================
// TYPING EFFECT FOR HERO SECTION (Optional Enhancement)
// ============================================

function createTypingEffect() {
    const heroTitle = document.querySelector('.hero__title');

    if (!heroTitle) return;

    // Store original HTML
    const originalHTML = heroTitle.innerHTML;

    // Only run on desktop (optional)
    if (window.innerWidth > 768) {
        // This is a placeholder - you can implement typing effect if desired
        // For now, we'll keep the original content
    }
}

// ============================================
// INTERSECTION OBSERVER FOR ADVANCED ANIMATIONS
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');

            // Optionally unobserve after animation
            // observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements with reveal class
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.reveal').forEach(element => {
        observer.observe(element);
    });
});

// ============================================
// CARD TILT EFFECT (Optional Enhancement)
// ============================================

function addCardTiltEffect() {
    const cards = document.querySelectorAll('.project-card, .skill-category, .stat-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', handleTiltMove);
        card.addEventListener('mouseleave', handleTiltLeave);
    });
}

function handleTiltMove(e) {
    // Only apply on desktop
    if (window.innerWidth < 768) return;

    const card = e.currentTarget;
    const cardRect = card.getBoundingClientRect();
    const cardCenterX = cardRect.left + cardRect.width / 2;
    const cardCenterY = cardRect.top + cardRect.height / 2;

    const angleX = (e.clientY - cardCenterY) / 25;
    const angleY = (cardCenterX - e.clientX) / 25;

    card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) translateY(-5px)`;
}

function handleTiltLeave(e) {
    const card = e.currentTarget;
    card.style.transform = '';
}

// Initialize tilt effect
window.addEventListener('DOMContentLoaded', addCardTiltEffect);


// ============================================
// DYNAMIC YEAR IN FOOTER
// ============================================

function updateFooterYear() {
    const footerCopy = document.querySelector('.footer__copy p');

    if (footerCopy) {
        const currentYear = new Date().getFullYear();
        footerCopy.innerHTML = `&copy; ${currentYear} José Iago da Silva Lima. Todos os direitos reservados.`;
    }
}

window.addEventListener('DOMContentLoaded', updateFooterYear);

// ============================================
// PERFORMANCE OPTIMIZATION - DEBOUNCE
// ============================================

function debounce(func, wait = 10, immediate = true) {
    let timeout;

    return function executedFunction() {
        const context = this;
        const args = arguments;

        const later = function () {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };

        const callNow = immediate && !timeout;

        clearTimeout(timeout);
        timeout = setTimeout(later, wait);

        if (callNow) func.apply(context, args);
    };
}

// Apply debounce to scroll events for better performance
const efficientScroll = debounce(() => {
    scrollHeader();
    scrollActive();
    toggleBackToTop();
    revealOnScroll();
});

// Replace multiple scroll listeners with one debounced listener
window.removeEventListener('scroll', scrollHeader);
window.removeEventListener('scroll', scrollActive);
window.removeEventListener('scroll', toggleBackToTop);
window.removeEventListener('scroll', revealOnScroll);
window.addEventListener('scroll', efficientScroll);

// ============================================
// PRELOADER (Optional)
// ============================================

function hidePreloader() {
    const preloader = document.getElementById('preloader');

    if (preloader) {
        window.addEventListener('load', () => {
            preloader.style.opacity = '0';

            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        });
    }
}

// ============================================
// CONSOLE MESSAGE
// ============================================

console.log('%c🚀 Portfolio de José Iago da Silva Lima', 'font-size: 20px; font-weight: bold; color: #667eea;');
console.log('%c💼 Engenheiro de Software | Desenvolvedor Java Backend', 'font-size: 14px; color: #764ba2;');
console.log('%c📧 Entre em contato: contato@example.com', 'font-size: 12px; color: #b8b9be;');

// ============================================
// INITIALIZE ALL FUNCTIONS
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ Portfolio carregado com sucesso!');

    // All initialization functions are already set up above
    // This is just a confirmation message
});

// ============================================
// EASTER EGG - Konami Code
// ============================================

let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-konamiPattern.length);

    if (konamiCode.join('') === konamiPattern.join('')) {
        // Easter egg activated!
        console.log('%c🎮 Konami Code Activated! 🎮', 'font-size: 24px; font-weight: bold; color: #f093fb;');
        console.log('%c✨ Você encontrou o Easter Egg! ✨', 'font-size: 16px; color: #667eea;');

        // Add confetti or special effect here if you want
        document.body.style.animation = 'rainbow 2s ease-in-out';
    }
});
