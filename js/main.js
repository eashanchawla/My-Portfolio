// ========================================
// NAVIGATION & SCROLL FUNCTIONALITY
// ========================================

const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('navMenu');
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelectorAll('.nav-link');
const scrollTopBtn = document.getElementById('scrollTopBtn');

// Hamburger Menu Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Navbar Scroll Effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Add scrolled class to navbar
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Show/hide scroll to top button
    if (currentScroll > 500) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }

    lastScroll = currentScroll;
});

// Scroll to top functionality
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Active Navigation Link on Scroll
const sections = document.querySelectorAll('section[id]');

function updateActiveNav() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// ========================================
// TYPING ANIMATION
// ========================================

const typingElement = document.querySelector('.typing-text');
const titles = [
    'Data Science & AI Leader',
    'Machine Learning Engineer',
    'AI/ML Engineering Manager',
    'GenAI Specialist',
    'MLOps Expert'
];

let titleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeTitle() {
    const currentTitle = titles[titleIndex];

    if (isDeleting) {
        // Remove characters
        typingElement.textContent = currentTitle.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
    } else {
        // Add characters
        typingElement.textContent = currentTitle.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
    }

    // Check if word is complete
    if (!isDeleting && charIndex === currentTitle.length) {
        // Pause at end
        typingSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        typingSpeed = 500;
    }

    setTimeout(typeTitle, typingSpeed);
}

// Start typing animation after page load
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(typeTitle, 1000);
});

// ========================================
// SCROLL REVEAL ANIMATIONS
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Elements to animate on scroll
const animateOnScroll = document.querySelectorAll(
    '.timeline-item, .skill-category, .education-card, .stat-card, .contact-card, .about-text'
);

animateOnScroll.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ========================================
// SMOOTH SCROLLING FOR ANCHOR LINKS
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// STATS COUNTER ANIMATION
// ========================================

function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16); // 60 FPS
    const isNumber = !isNaN(target);

    const updateCounter = () => {
        current += increment;

        if (current < target) {
            if (isNumber) {
                element.textContent = Math.floor(current);
            }
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = element.getAttribute('data-target');
        }
    };

    updateCounter();
}

// Animate stats when they come into view
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            const statNumber = entry.target.querySelector('.stat-number');
            const targetValue = statNumber.getAttribute('data-target');

            // Extract numeric value for animation
            const numericValue = parseInt(targetValue.replace(/\D/g, ''));

            if (!isNaN(numericValue)) {
                animateCounter(statNumber, numericValue);
            }

            entry.target.classList.add('counted');
        }
    });
}, { threshold: 0.5 });

// Set data-target attributes and observe
document.querySelectorAll('.stat-card').forEach(card => {
    const statNumber = card.querySelector('.stat-number');
    const originalText = statNumber.textContent;
    statNumber.setAttribute('data-target', originalText);
    statNumber.textContent = '0';
    statsObserver.observe(card);
});

// ========================================
// PRELOADER (Optional)
// ========================================

window.addEventListener('load', () => {
    document.body.style.overflow = 'auto';

    // Trigger initial active nav update
    updateActiveNav();
});

// ========================================
// PERFORMANCE OPTIMIZATION
// ========================================

// Throttle function for scroll events
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Use throttled scroll for better performance
const throttledScroll = throttle(() => {
    updateActiveNav();
}, 100);

window.addEventListener('scroll', throttledScroll);

// ========================================
// ACCESSIBILITY ENHANCEMENTS
// ========================================

// Keyboard navigation for hamburger menu
hamburger.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        hamburger.click();
    }
});

// Focus management for mobile menu
navLinks.forEach((link, index) => {
    link.addEventListener('keydown', (e) => {
        if (navMenu.classList.contains('active')) {
            if (e.key === 'Escape') {
                hamburger.click();
                hamburger.focus();
            }
        }
    });
});

// ========================================
// EXTERNAL LINKS
// ========================================

// Add rel="noopener noreferrer" to external links for security
document.querySelectorAll('a[target="_blank"]').forEach(link => {
    if (!link.getAttribute('rel')) {
        link.setAttribute('rel', 'noopener noreferrer');
    }
});

// ========================================
// CONSOLE MESSAGE
// ========================================

console.log(
    '%c👋 Welcome to Eashan Chawla\'s Portfolio!',
    'color: #00d4ff; font-size: 20px; font-weight: bold;'
);

console.log(
    '%c🚀 Interested in AI/ML? Let\'s connect!',
    'color: #6c5ce7; font-size: 14px;'
);

console.log(
    '%c📧 Email: chawlaeashan@gmail.com',
    'color: #10b981; font-size: 12px;'
);
