// Enhanced Cinema Booking Platform JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeCinemaEffects();
    initializeSidebar();
    initializeFormEnhancements();
    initializeScrollAnimations();
    initializeInteractiveElements();
});

// Cinema Theme Effects
function initializeCinemaEffects() {
    // Add particle effects to background
    createFloatingParticles();
    
    // Initialize cinema lights animation
    const cinemaLights = document.querySelectorAll('.cinema-lights');
    cinemaLights.forEach(light => {
        light.style.animationDelay = `${Math.random() * 5}s`;
    });
    
    // Add glow effects to important elements
    addGlowEffects();
}

// Sidebar Management
function initializeSidebar() {
    const mainContent = document.querySelector('.main-content-responsive');
    const sidebar = document.querySelector('.sidebar');
    
    if (sidebar && mainContent) {
        mainContent.classList.add('with-sidebar');
        
        // Add mobile sidebar toggle
        createMobileSidebarToggle();
    }
}

// Enhanced Form Interactions
function initializeFormEnhancements() {
    // Email validation (keeping original functionality)
    const emailInputs = document.querySelectorAll('input[type="email"]');
    emailInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value && !this.value.includes('@')) {
                this.setCustomValidity('Please enter a valid email address');
                this.reportValidity();
            } else {
                this.setCustomValidity('');
            }
        });
    });
    
    // Auto-fill username from email (keeping original functionality)
    const emailField = document.getElementById('email');
    const usernameField = document.getElementById('username');
    
    if (emailField && usernameField) {
        emailField.addEventListener('input', function() {
            if (this.value.includes('@')) {
                const prefix = this.value.split('@')[0];
                if (!usernameField.value) {
                    usernameField.placeholder = `Suggested: ${prefix}`;
                }
            }
        });
    }
    
    // Enhanced input animations
    const allInputs = document.querySelectorAll('input, select, textarea');
    allInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('input-focused');
            addInputGlow(this);
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('input-focused');
            removeInputGlow(this);
        });
    });
}

// Scroll Animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Add staggered animation for movie cards
                if (entry.target.classList.contains('movie-card')) {
                    const delay = Array.from(entry.target.parentElement.children).indexOf(entry.target) * 100;
                    entry.target.style.animationDelay = `${delay}ms`;
                }
            }
        });
    }, observerOptions);
    
    // Observe elements for scroll animations
    document.querySelectorAll('.fade-in-up, .movie-card, .showtime-card').forEach(el => {
        observer.observe(el);
    });
}

// Interactive Elements
function initializeInteractiveElements() {
    // Movie card hover effects
    const movieCards = document.querySelectorAll('.movie-card');
    movieCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.03)';
            addCardGlow(this);
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            removeCardGlow(this);
        });
    });
    
    // Button click effects
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            createRippleEffect(e, this);
        });
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Utility Functions
function createFloatingParticles() {
    const particleContainer = document.createElement('div');
    particleContainer.className = 'floating-particles';
    particleContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
    `;
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: rgba(255, 215, 0, 0.3);
            border-radius: 50%;
            animation: float ${5 + Math.random() * 10}s ease-in-out infinite;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 5}s;
        `;
        particleContainer.appendChild(particle);
    }
    
    document.body.appendChild(particleContainer);
}

function addGlowEffects() {
    const glowElements = document.querySelectorAll('.btn-gradient, .text-gradient');
    glowElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.filter = 'drop-shadow(0 0 20px rgba(255, 215, 0, 0.5))';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.filter = 'none';
        });
    });
}

function createMobileSidebarToggle() {
    if (window.innerWidth <= 768) {
        const toggleBtn = document.createElement('button');
        toggleBtn.innerHTML = '<i class="fas fa-bars"></i>';
        toggleBtn.className = 'mobile-sidebar-toggle btn btn-outline-light position-fixed';
        toggleBtn.style.cssText = `
            top: 20px;
            left: 20px;
            z-index: 1060;
            width: 50px;
            height: 50px;
            border-radius: 50%;
        `;
        
        toggleBtn.addEventListener('click', function() {
            const sidebar = document.querySelector('.sidebar');
            if (sidebar) {
                sidebar.classList.toggle('show');
            }
        });
        
        document.body.appendChild(toggleBtn);
    }
}

function addInputGlow(input) {
    input.style.boxShadow = '0 0 20px rgba(255, 215, 0, 0.3)';
}

function removeInputGlow(input) {
    input.style.boxShadow = 'none';
}

function addCardGlow(card) {
    card.style.boxShadow = '0 25px 80px rgba(255, 215, 0, 0.2), 0 0 0 1px rgba(255, 215, 0, 0.3)';
}

function removeCardGlow(card) {
    card.style.boxShadow = '';
}

function createRippleEffect(event, button) {
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
    `;
    
    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Global utility functions
window.scrollToMovies = function() {
    const moviesSection = document.getElementById('movies-section');
    if (moviesSection) {
        moviesSection.scrollIntoView({ behavior: 'smooth' });
    }
};

window.scrollToShowtimes = function() {
    const showtimesSection = document.getElementById('showtimes-section');
    if (showtimesSection) {
        showtimesSection.scrollIntoView({ behavior: 'smooth' });
    }
};

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .fade-in-up {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }
    
    .fade-in-up.visible {
        opacity: 1;
        transform: translateY(0);
    }
    
    .input-focused {
        transform: translateY(-2px);
    }
    
    .mobile-sidebar-toggle {
        display: none;
    }
    
    @media (max-width: 768px) {
        .mobile-sidebar-toggle {
            display: block !important;
        }
        
        .sidebar.show {
            left: 0 !important;
        }
    }
`;
document.head.appendChild(style);
