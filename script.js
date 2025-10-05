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
// NAVIGATION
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
// DOWNLOAD RESUME
// ============================================
const downloadResumeBtn = document.getElementById('downloadResume');

downloadResumeBtn.addEventListener('click', (e) => {
    e.preventDefault();
    
    // Create resume content
    const resumeContent = `
ABI P
Computer Science and Engineering Student
========================================

CONTACT INFORMATION
Email: abisriip@gmail.com
Phone: +91 8523977814
Location: Kanyakumari, Tamil Nadu, India
LinkedIn: linkedin.com/in/abi-p
GitHub: github.com/abi-p

EDUCATION
========================================
BE in Computer Science and Engineering
Rohini College of Engineering and Technology
CGPA: 9.007 | 2022 - 2026

HSC - KDVP School, Kanyakumari
Percentage: 89.5% | 2021 - 2022

TECHNICAL SKILLS
========================================
Languages: Java, C, Python
Frontend: HTML, CSS, JavaScript, React.js
Backend: Node.js, Express.js, PHP
Database: MySQL, MongoDB
AI/ML: OpenCV, NLP, Computer Vision, NumPy, CNN
Tools: Git, GitHub, VS Code, Postman, MongoDB Compass

EXPERIENCE
========================================
Full Stack Web Developer
Elysian Intelligence Business Solution Pvt. Ltd
June 2025 - July 2025
- Contributed to design and development of course pages
- Implemented responsive layouts and interactive UI components

Full Stack Web Developer
AK InfoPark
Dec 2024 - Jan 2025
- Developed responsive web applications using React.js
- Optimized UI performance by 30%

PROJECTS
========================================
Smart Recipe Generator
Technologies: React.js, Node.js, Express.js, MongoDB
- Built recipe recommendation system with voice search
- Increased user engagement by 40%
- Implemented secure authentication

Blood Donation Management System
Technologies: HTML, CSS, JavaScript, PHP, MySQL
- Designed Donor Dashboard with search/filter functionality
- Implemented role-based authentication

CERTIFICATIONS
========================================
- Masterclass in Full-Stack Web Development
- Diploma in Computer Application
- Masterclass in Artificial Intelligence & Machine Learning
- Technology Training in JAVA
    `;
    
    // Create and download file
    const blob = new Blob([resumeContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Abi_P_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    
    // Show success message
    showNotification('Resume downloaded successfully!', 'success');
});

// ============================================
// SCROLL ANIMATIONS (Intersection Observer) - SIMPLIFIED
// ============================================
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

// Only observe non-image elements for animation
document.querySelectorAll('.timeline-item, .skill-category').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Make sure all images are always visible
document.querySelectorAll('img').forEach(img => {
    img.style.opacity = '1';
    img.style.visibility = 'visible';
});

// ============================================
// CERTIFICATE MODAL
// ============================================
const modal = document.getElementById('certificateModal');
const modalImg = document.getElementById('modalImage');
const modalCaption = document.getElementById('modalCaption');
const closeModal = document.querySelector('.close-modal');

// Open certificate in modal
window.openCertificate = function(btn) {
    const card = btn.closest('.certificate-card');
    const img = card.querySelector('.certificate-image img');
    const title = card.querySelector('.certificate-info h3').textContent;
    
    modal.classList.add('active');
    modalImg.src = img.src;
    modalCaption.textContent = title;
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
// CONTACT FORM
// ============================================
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Validate email
    if (!validateEmail(email)) {
        showFormMessage('Please enter a valid email address.', 'error');
        return;
    }
    
    // Simulate form submission
    contactForm.classList.add('loading');
    
    setTimeout(() => {
        contactForm.classList.remove('loading');
        showFormMessage('Thank you for your message! I will get back to you soon.', 'success');
        contactForm.reset();
        
        // Log form data (in real scenario, send to server)
        console.log('Form submitted:', { name, email, subject, message });
    }, 2000);
});

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showFormMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    
    setTimeout(() => {
        formMessage.className = 'form-message';
    }, 5000);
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
// SKILL ITEMS ANIMATION ON SCROLL
// ============================================
const skillItems = document.querySelectorAll('.skill-item');

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'scale(1)';
            }, index * 50);
        }
    });
}, { threshold: 0.1 });

skillItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'scale(0.8)';
    item.style.transition = 'all 0.5s ease';
    skillObserver.observe(item);
});

// ============================================
// PROJECT CARDS STAGGER ANIMATION
// ============================================
const projectCards = document.querySelectorAll('.project-card');

const projectObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
            }, index * 200);
        }
    });
}, { threshold: 0.1 });

projectCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(50px) scale(0.9)';
    card.style.transition = 'all 0.6s ease';
    projectObserver.observe(card);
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
// LAZY LOADING IMAGES
// ============================================
const images = document.querySelectorAll('img');

const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.style.opacity = '0';
            img.style.transition = 'opacity 0.5s ease';
            
            img.onload = () => {
                img.style.opacity = '1';
            };
            
            imageObserver.unobserve(img);
        }
    });
});

images.forEach(img => {
    imageObserver.observe(img);
});

// ============================================
// PREVENT CONSOLE ERRORS
// ============================================
console.log('%c🚀 Portfolio Website Loaded Successfully!', 'color: #6366f1; font-size: 20px; font-weight: bold;');
console.log('%c💼 Designed & Developed by Abi P', 'color: #8b5cf6; font-size: 14px;');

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

console.log('%c✨ All Features Loaded!', 'color: #10b981; font-size: 16px; font-weight: bold;');