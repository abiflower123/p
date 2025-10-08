// ============================================
// GLOBAL VARIABLES
// ============================================
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial-card');
let testimonialInterval;

// ============================================
// CUSTOM CURSOR
// ============================================
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    setTimeout(() => {
        cursorFollower.style.left = e.clientX + 'px';
        cursorFollower.style.top = e.clientY + 'px';
    }, 100);
});

// Cursor effects on hover
document.querySelectorAll('a, button, .project-card, .certificate-card, .skill-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.5)';
    });
    
    item.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
    });
});

// ============================================
// WELCOME SCREEN
// ============================================
window.addEventListener('load', () => {
    const welcomeScreen = document.querySelector('.welcome-screen');
    const typingText = document.querySelector('.typing-text');
    const text = "Welcome to Abi's Portfolio";
    let index = 0;
    
    // Typing animation
    function typeText() {
        if (index < text.length) {
            typingText.textContent += text.charAt(index);
            index++;
            setTimeout(typeText, 100);
        }
    }
    
    typeText();
    
    // Hide welcome screen after animation
    setTimeout(() => {
        welcomeScreen.classList.add('hidden');
        setTimeout(() => {
            welcomeScreen.style.display = 'none';
        }, 800);
    }, 4000);
});

// ============================================
// NAVIGATION - ALWAYS VISIBLE
// ============================================
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// Sticky navbar on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.padding = '10px 0';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.padding = '15px 0';
        navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    }
});

// Active navigation link on scroll
const sections = document.querySelectorAll('section');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Smooth scroll for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            window.scrollTo({
                top: targetSection.offsetTop - 70,
                behavior: 'smooth'
            });
        }
        
        // Close mobile menu
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Hamburger menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ============================================
// THEME TOGGLE (Using in-memory storage)
// ============================================
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Use in-memory storage instead of localStorage
let currentTheme = 'light';

themeToggle.addEventListener('click', () => {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    htmlElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);
});

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// ============================================
// HOME SECTION - TYPING ANIMATION
// ============================================
const roleText = document.querySelector('.role-text');
const roles = [
    'Aspiring Software Engineer',
    'Full Stack Developer',
    'Web Developer',
    'AI/ML Enthusiast',
    'Problem Solver'
];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeRole() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
        roleText.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        roleText.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }
    
    if (!isDeleting && charIndex === currentRole.length) {
        setTimeout(() => {
            isDeleting = true;
        }, 2000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
    }
    
    const typingSpeed = isDeleting ? 50 : 100;
    setTimeout(typeRole, typingSpeed);
}

// Start typing animation after welcome screen
setTimeout(() => {
    typeRole();
}, 4500);

// ============================================
// DOWNLOAD RESUME - PDF VERSION
// ============================================
const downloadResumeBtn = document.getElementById('downloadResume');

downloadResumeBtn.addEventListener('click', (e) => {
    // The download will happen automatically via the HTML download attribute
    // We'll just show a notification
    showNotification('Resume download started!', 'success');
});

// ============================================
// PROJECT SOURCE CODE LINKS
// ============================================
// GitHub links are now directly in the HTML
// All project source buttons point to your GitHub

// ============================================
// ALL IMAGES ALWAYS VISIBLE - NO LAZY LOADING
// ============================================
window.addEventListener('DOMContentLoaded', function() {
    // Make absolutely sure all images are visible
    const allImages = document.querySelectorAll('img');
    allImages.forEach(img => {
        img.style.opacity = '1';
        img.style.visibility = 'visible';
        img.style.display = 'block';
        img.removeAttribute('loading');
    });
    
    // Make all content immediately visible
    const allContent = document.querySelectorAll('.project-card, .certificate-card, .about-content, .contact-content, .timeline-item, .skill-category, .skill-item, .stat-item');
    allContent.forEach(element => {
        element.style.opacity = '1';
        element.style.visibility = 'visible';
        element.style.transform = 'none';
    });
});

// ============================================
// CERTIFICATE MODAL
// ============================================
const modal = document.getElementById('certificateModal');
const modalImg = document.getElementById('modalImage');
const modalCaption = document.getElementById('modalCaption');
const closeModal = document.querySelector('.close-modal');

// Open certificate modal
window.openCertificate = function(btn) {
    const certificateCard = btn.closest('.certificate-card');
    const certificateImg = certificateCard.querySelector('img');
    const certificateTitle = certificateCard.querySelector('h3').textContent;
    
    modalImg.src = certificateImg.src;
    modalCaption.textContent = certificateTitle;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close modal
closeModal.addEventListener('click', () => {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// ============================================
// TESTIMONIALS CAROUSEL
// ============================================
function showTestimonial(index) {
    testimonials.forEach((testimonial, i) => {
        testimonial.classList.remove('active');
        if (i === index) {
            testimonial.classList.add('active');
        }
    });
    updateCarouselDots();
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
}

function prevTestimonial() {
    currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
    showTestimonial(currentTestimonial);
}

function updateCarouselDots() {
    const dotsContainer = document.querySelector('.carousel-dots');
    const activeDot = currentTestimonial === 0 ? '::before' : '::after';
    // Dots are handled via CSS pseudo-elements
}

// Auto-rotate testimonials
function startTestimonialCarousel() {
    testimonialInterval = setInterval(nextTestimonial, 5000);
}

function stopTestimonialCarousel() {
    clearInterval(testimonialInterval);
}

// Carousel controls
document.querySelector('.next-btn').addEventListener('click', () => {
    stopTestimonialCarousel();
    nextTestimonial();
    startTestimonialCarousel();
});

document.querySelector('.prev-btn').addEventListener('click', () => {
    stopTestimonialCarousel();
    prevTestimonial();
    startTestimonialCarousel();
});

// Start carousel
startTestimonialCarousel();

// Pause on hover
document.querySelector('.testimonials-carousel').addEventListener('mouseenter', stopTestimonialCarousel);
document.querySelector('.testimonials-carousel').addEventListener('mouseleave', startTestimonialCarousel);

// ============================================
// EMAILJS INITIALIZATION
// ============================================
// Initialize EmailJS with your Public Key
(function() {
    emailjs.init("SBVv5ndNjUSzKeaC0"); // Replace with your EmailJS Public Key
})();

// ============================================
// CONTACT FORM WITH EMAIL FUNCTIONALITY
// ============================================
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Validate inputs
    if (!name || !email || !subject || !message) {
        showFormMessage('Please fill in all fields.', 'error');
        return;
    }
    
    // Validate email
    if (!validateEmail(email)) {
        showFormMessage('Please enter a valid email address.', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = contactForm.querySelector('.submit-btn');
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';
    submitBtn.disabled = true;
    contactForm.classList.add('loading');
    
    // Prepare email parameters
    const templateParams = {
        from_name: name,
        from_email: email,
        subject: subject,
        message: message,
        to_name: 'Abi P', // Your name
        reply_to: email
    };
    
    // Send email using EmailJS
    emailjs.send('service_yi6m2er', 'template_e95vchb', templateParams)
        .then(function(response) {
            console.log('SUCCESS!', response.status, response.text);
            
            // Reset form
            contactForm.classList.remove('loading');
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
            contactForm.reset();
            
            // Show success message
            showFormMessage(' Thank you! Your message has been sent successfully. I will get back to you soon!', 'success');
            
            // Show notification
            showNotification('Message sent successfully!', 'success');
            
        }, function(error) {
            console.error('FAILED...', error);
            
            // Reset button
            contactForm.classList.remove('loading');
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
            
            // Show error message
            showFormMessage('❌ Oops! Something went wrong. Please try again or email me directly at abisriip@gmail.com', 'error');
            
            // Show notification
            showNotification('Failed to send message. Please try again.', 'error');
        });
});

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showFormMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    formMessage.style.display = 'block';
    
    // Auto-hide after 8 seconds
    setTimeout(() => {
        formMessage.style.display = 'none';
    }, 8000);
}

// ============================================
// SCROLL TO TOP BUTTON
// ============================================
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollTopBtn.classList.add('active');
    } else {
        scrollTopBtn.classList.remove('active');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================
// PARALLAX EFFECT FOR FLOATING SHAPES
// ============================================
window.addEventListener('scroll', () => {
    const shapes = document.querySelectorAll('.shape');
    const scrolled = window.scrollY;
    
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.5;
        shape.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ============================================
// SKILL ITEMS - ALWAYS VISIBLE
// ============================================
const skillItems = document.querySelectorAll('.skill-item');
skillItems.forEach(item => {
    item.style.opacity = '1';
    item.style.transform = 'scale(1)';
    item.style.visibility = 'visible';
});

// ============================================
// PROJECT CARDS - ALWAYS VISIBLE
// ============================================
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.style.opacity = '1';
    card.style.transform = 'translateY(0) scale(1)';
    card.style.visibility = 'visible';
});

// ============================================
// STATISTICS COUNTER ANIMATION
// ============================================
const statNumbers = document.querySelectorAll('.stat-content h4');

function animateCounter(element) {
    const target = parseFloat(element.textContent);
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toString();
            clearInterval(timer);
        } else {
            element.textContent = current.toFixed(target % 1 === 0 ? 0 : 3);
        }
    }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(stat => {
    statsObserver.observe(stat);
});

// ============================================
// NOTIFICATION SYSTEM
// ============================================
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 10001;
        animation: slideInRight 0.5s ease;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 500);
    }, 3000);
}

// Add animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// ACCESSIBILITY ENHANCEMENTS
// ============================================
// Add keyboard navigation for carousel
document.addEventListener('keydown', (e) => {
    if (document.querySelector('.testimonials-carousel:hover')) {
        if (e.key === 'ArrowLeft') {
            prevTestimonial();
        } else if (e.key === 'ArrowRight') {
            nextTestimonial();
        }
    }
});

// Focus trap for modal
modal.addEventListener('keydown', (e) => {
    if (e.key === 'Tab' && modal.classList.contains('active')) {
        e.preventDefault();
    }
});

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================
// Debounce function for scroll events
function debounce(func, wait) {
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

// Optimize scroll events
const optimizedScroll = debounce(() => {
    // Your scroll logic here
}, 10);

window.addEventListener('scroll', optimizedScroll);

console.log('%c🚀 Portfolio Website Loaded Successfully!', 'color: #6366f1; font-size: 20px; font-weight: bold;');
console.log('%c💼 Designed & Developed by Abi P', 'color: #8b5cf6; font-size: 14px;');
console.log('%c✨ All Features Loaded!', 'color: #10b981; font-size: 16px; font-weight: bold;');