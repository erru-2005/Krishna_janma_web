// Main JavaScript file for Krishna Janmashtami Website

// Loading Screen Management
function initLoadingScreen() {
    const loading = document.getElementById('loading');
    if (loading) {
        window.addEventListener('load', function() {
            setTimeout(function() {
                loading.classList.add('hidden');
            }, 1000);
        });
    }
}

// Navbar Scroll Effect and Progress Bar
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    const progressBar = document.getElementById('progressBar');
    
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            
            // Update progress bar
            if (progressBar) {
                const scrollTop = window.pageYOffset;
                const docHeight = document.body.offsetHeight - window.innerHeight;
                const scrollPercent = (scrollTop / docHeight) * 100;
                progressBar.style.width = scrollPercent + '%';
            }
        });
    }
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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

// Fade In Animation
function initFadeInAnimation() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// Active Navigation Link
function initActiveNavigation() {
    const sections = document.querySelectorAll('.page-section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', function() {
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
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

// Responsive Navigation
function initResponsiveNavigation() {
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 992 && navbarCollapse) {
                navbarCollapse.classList.remove('show');
            }
        });
    });
}

// Parallax Effect for Background
function initParallaxEffect() {
    const bgKrishna = document.querySelector('.bg-krishna');
    if (bgKrishna) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            bgKrishna.style.transform = `translateY(${rate}px)`;
        });
    }
}

// Responsive Design Adjustments
function initResponsiveDesign() {
    // Responsive text sizing
    function adjustTextSizes() {
        const vw = window.innerWidth;
        const headings = document.querySelectorAll('.hero-title, .hero-subtitle');
        
        headings.forEach(heading => {
            if (vw < 576) {
                if (heading.classList.contains('hero-title')) {
                    heading.style.fontSize = '2rem';
                } else if (heading.classList.contains('hero-subtitle')) {
                    heading.style.fontSize = '1rem';
                }
            } else if (vw < 768) {
                if (heading.classList.contains('hero-title')) {
                    heading.style.fontSize = '2.5rem';
                } else if (heading.classList.contains('hero-subtitle')) {
                    heading.style.fontSize = '1.2rem';
                }
            } else {
                if (heading.classList.contains('hero-title')) {
                    heading.style.fontSize = '3.5rem';
                } else if (heading.classList.contains('hero-subtitle')) {
                    heading.style.fontSize = '1.5rem';
                }
            }
        });
    }
    
    // Debounce function for performance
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
    
    const debouncedAdjustTextSizes = debounce(adjustTextSizes, 250);
    window.addEventListener('resize', debouncedAdjustTextSizes);
    
    // Initial call
    adjustTextSizes();
}

// Touch Gesture Support
function initTouchGestures() {
    let touchStartX = 0;
    let touchEndX = 0;
    
    document.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    document.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            const sections = document.querySelectorAll('.page-section');
            const currentSection = getCurrentSection();
            
            if (diff > 0 && currentSection < sections.length - 1) {
                // Swipe left - go to next section
                sections[currentSection + 1].scrollIntoView({ behavior: 'smooth' });
            } else if (diff < 0 && currentSection > 0) {
                // Swipe right - go to previous section
                sections[currentSection - 1].scrollIntoView({ behavior: 'smooth' });
            }
        }
    }
    
    function getCurrentSection() {
        const sections = document.querySelectorAll('.page-section');
        let current = 0;
        
        sections.forEach((section, index) => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 100 && rect.bottom >= 100) {
                current = index;
            }
        });
        
        return current;
    }
}

// Performance Optimization
function initPerformanceOptimization() {
    // Lazy loading for images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    // Font loading optimization
    if ('fonts' in document) {
        document.fonts.ready.then(() => {
            document.body.classList.add('fonts-loaded');
        });
    }
}

// Initialize all functionality
document.addEventListener('DOMContentLoaded', function() {
    console.log('Krishna Janmashtami Website - Initializing...');
    
    // Initialize all modules
    initLoadingScreen();
    initNavbarScroll();
    initSmoothScrolling();
    initFadeInAnimation();
    initActiveNavigation();
    initResponsiveNavigation();
    initParallaxEffect();
    initResponsiveDesign();
    initTouchGestures();
    initPerformanceOptimization();
    
    console.log('Krishna Janmashtami Website - All functionality loaded successfully');
});

// Export functions for use in other scripts
window.KrishnaJanmashtami = {
    scrollToSection: function(sectionId) {
        const target = document.querySelector(sectionId);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    },
    
    getCurrentSection: function() {
        const sections = document.querySelectorAll('.page-section');
        let current = 0;
        
        sections.forEach((section, index) => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 100 && rect.bottom >= 100) {
                current = index;
            }
        });
        
        return current;
    },
    
    goToNextSection: function() {
        const sections = document.querySelectorAll('.page-section');
        const current = this.getCurrentSection();
        
        if (current < sections.length - 1) {
            sections[current + 1].scrollIntoView({ behavior: 'smooth' });
        }
    },
    
    goToPreviousSection: function() {
        const sections = document.querySelectorAll('.page-section');
        const current = this.getCurrentSection();
        
        if (current > 0) {
            sections[current - 1].scrollIntoView({ behavior: 'smooth' });
        }
    }
};
