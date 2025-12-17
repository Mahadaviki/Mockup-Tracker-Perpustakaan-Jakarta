// DOM Ready
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    initApp();
});

function initApp() {
    // Initialize theme
    initTheme();
    
    // Initialize navigation
    initNavigation();
    
    // Initialize counters with smooth animations
    initCounters();
    
    // Initialize real-time updates
    initRealTimeUpdates();
    
    // Initialize booking form
    initBookingForm();
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Initialize back to top button
    initBackToTop();
    
    // Initialize interactive elements
    initInteractiveElements();
}

// Theme Toggle Functionality
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('i');
    const themeText = themeToggle.querySelector('span');
    
    // Check for saved theme or prefer-color-scheme
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.body.classList.add('dark-mode');
        themeIcon.className = 'fas fa-sun';
        themeText.textContent = 'Light Mode';
    }
    
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        
        if (document.body.classList.contains('dark-mode')) {
            themeIcon.className = 'fas fa-sun';
            themeText.textContent = 'Light Mode';
            localStorage.setItem('theme', 'dark');
        } else {
            themeIcon.className = 'fas fa-moon';
            themeText.textContent = 'Dark Mode';
            localStorage.setItem('theme', 'light');
        }
        
        // Add theme transition effect
        document.body.style.transition = 'background-color 0.5s ease, color 0.5s ease';
        setTimeout(() => {
            document.body.style.transition = '';
        }, 500);
    });
}

// Navigation Functionality
function initNavigation() {
    const mobileToggle = document.querySelector('.mobile-toggle');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Mobile menu toggle
    mobileToggle.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // Update active nav link based on scroll position
    function updateActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    // Smooth scroll for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if open
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
                
                // Update active link
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                
                // Smooth scroll to target
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Update active nav on scroll
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav(); // Initial call
}

// Counter Animation with Smooth Effects
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000; // 2 seconds
                const step = 20; // ms
                const totalSteps = duration / step;
                const increment = target / totalSteps;
                let currentStep = 0;
                let currentValue = 0;
                
                // Add floating animation
                counter.style.animation = 'float 3s ease-in-out infinite';
                
                const timer = setInterval(() => {
                    currentStep++;
                    currentValue = Math.min(Math.round(increment * currentStep), target);
                    counter.textContent = currentValue.toLocaleString();
                    
                    if (currentStep >= totalSteps) {
                        counter.textContent = target.toLocaleString();
                        clearInterval(timer);
                        
                        // Add subtle pulse effect when complete
                        setTimeout(() => {
                            counter.style.transform = 'scale(1.1)';
                            setTimeout(() => {
                                counter.style.transform = 'scale(1)';
                            }, 200);
                        }, 100);
                    }
                }, step);
                
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

// Real-time Updates Simulation
function initRealTimeUpdates() {
    const currentTapElement = document.getElementById('current-tap');
    const totalTapElement = document.getElementById('total-tap');
    const availabilityElement = document.getElementById('availability');
    const availabilityProgress = document.getElementById('availability-progress');
    const updateTimeElement = document.getElementById('update-time');
    const heroCurrentElement = document.getElementById('hero-current');
    const heroAvailabilityElement = document.getElementById('hero-availability');
    
    // Initial values
    let currentTap = 755;
    let totalTap = 1234;
    const totalSeat = 1111;
    
    // Update time function
    function updateTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        updateTimeElement.textContent = timeString;
    }
    
    // Update values with smooth transitions
    function updateValues() {
        // Random fluctuations
        const change = Math.floor(Math.random() * 21) - 10; // -10 to +10
        currentTap = Math.max(0, Math.min(currentTap + change, totalSeat));
        totalTap += Math.floor(Math.random() * 6); // 0 to +5
        
        // Calculate availability
        const availability = Math.round(((totalSeat - currentTap) / totalSeat) * 100);
        
        // Update main tracker values with smooth animation
        animateCounterValue(currentTapElement.querySelector('.counter'), currentTap);
        animateCounterValue(totalTapElement.querySelector('.counter'), totalTap);
        animateCounterValue(availabilityElement.querySelector('.counter'), availability);
        
        // Update progress bar
        availabilityProgress.style.width = `${availability}%`;
        
        // Update hero section values
        animateHeroValue(heroCurrentElement, currentTap);
        animateHeroValue(heroAvailabilityElement, availability);
        
        // Update traffic light
        updateTrafficLight(availability);
        
        // Update time
        updateTime();
    }
    
    // Smooth counter animation
    function animateCounterValue(element, newValue) {
        const oldValue = parseInt(element.textContent.replace(/,/g, '')) || 0;
        const diff = newValue - oldValue;
        
        if (diff === 0) return;
        
        // Add visual feedback for increase/decrease
        if (diff > 0) {
            element.style.color = '#10b981';
            setTimeout(() => {
                element.style.color = '';
            }, 1000);
        } else if (diff < 0) {
            element.style.color = '#ef4444';
            setTimeout(() => {
                element.style.color = '';
            }, 1000);
        }
        
        // Animate the number change
        const duration = 800;
        const startTime = Date.now();
        
        function updateNumber() {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 3); // Cubic easing
            const currentValue = Math.round(oldValue + (diff * easeProgress));
            
            element.textContent = currentValue.toLocaleString();
            
            if (progress < 1) {
                requestAnimationFrame(updateNumber);
            } else {
                element.textContent = newValue.toLocaleString();
            }
        }
        
        requestAnimationFrame(updateNumber);
    }
    
    // Hero value animation
    function animateHeroValue(element, newValue) {
        const oldValue = parseInt(element.textContent) || 0;
        const diff = newValue - oldValue;
        
        if (Math.abs(diff) < 1) return;
        
        const duration = 600;
        const startTime = Date.now();
        
        function updateHeroNumber() {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 2); // Quadratic easing
            const currentValue = Math.round(oldValue + (diff * easeProgress));
            
            element.textContent = currentValue;
            
            if (progress < 1) {
                requestAnimationFrame(updateHeroNumber);
            } else {
                element.textContent = newValue;
                
                // Add floating animation
                element.classList.add('floating');
            }
        }
        
        requestAnimationFrame(updateHeroNumber);
    }
    
    // Update traffic light
    function updateTrafficLight(availability) {
        const trafficLights = document.querySelectorAll('.traffic-light');
        
        // Remove active class from all
        trafficLights.forEach(light => {
            light.classList.remove('active');
            const circle = light.querySelector('.light-circle');
            circle.classList.remove('pulse', 'pulse-slow', 'pulse-fast');
        });
        
        // Determine active light and add appropriate animation
        let activeLight;
        if (availability >= 70) {
            activeLight = document.getElementById('tidak-padat');
            activeLight.querySelector('.light-circle').classList.add('pulse-slow');
        } else if (availability >= 30) {
            activeLight = document.getElementById('cukup-padat');
            activeLight.querySelector('.light-circle').classList.add('pulse');
        } else {
            activeLight = document.getElementById('sangat-padat');
            activeLight.querySelector('.light-circle').classList.add('pulse-fast');
        }
        
        // Add active class with animation
        setTimeout(() => {
            activeLight.classList.add('active');
        }, 100);
    }
    
    // Initial update
    updateValues();
    updateTime();
    
    // Set up periodic updates
    setInterval(updateValues, 8000); // Update every 8 seconds
    
    // Add heartbeat animation to update indicator
    const updateIndicator = document.querySelector('.last-update i');
    setInterval(() => {
        updateIndicator.style.transform = 'scale(1.2)';
        setTimeout(() => {
            updateIndicator.style.transform = 'scale(1)';
        }, 300);
    }, 5000);
}

// Booking Form Handling
function initBookingForm() {
    const bookingForm = document.getElementById('room-booking-form');
    if (!bookingForm) return;
    
    // Set date constraints
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 7);
    dateInput.min = today;
    dateInput.max = maxDate.toISOString().split('T')[0];
    
    // Set default time values
    const startTimeInput = document.getElementById('start-time');
    const endTimeInput = document.getElementById('end-time');
    startTimeInput.value = '08:00';
    endTimeInput.value = '12:00';
    
    // Form validation
    bookingForm.addEventListener('submit', handleBookingSubmit);
    
    // Real-time validation
    const inputs = bookingForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            validateField(this);
        });
        input.addEventListener('blur', function() {
            validateField(this);
        });
    });
}

function validateField(field) {
    const errorElement = field.parentElement.querySelector('.error-message') || 
                        document.createElement('div');
    
    if (!errorElement.classList.contains('error-message')) {
        errorElement.className = 'error-message';
        field.parentElement.appendChild(errorElement);
    }
    
    // Clear previous error
    errorElement.textContent = '';
    field.style.borderColor = '';
    
    // Validate based on field type
    if (field.required && !field.value.trim()) {
        errorElement.textContent = 'Field ini wajib diisi';
        field.style.borderColor = '#ef4444';
        return false;
    }
    
    if (field.type === 'email' && field.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value)) {
            errorElement.textContent = 'Email tidak valid';
            field.style.borderColor = '#ef4444';
            return false;
        }
    }
    
    if (field.type === 'tel' && field.value) {
        const phoneRegex = /^[0-9+\-\s()]{10,}$/;
        if (!phoneRegex.test(field.value)) {
            errorElement.textContent = 'Nomor telepon tidak valid';
            field.style.borderColor = '#ef4444';
            return false;
        }
    }
    
    // Time validation
    if (field.id === 'end-time' && field.value) {
        const startTime = document.getElementById('start-time').value;
        if (startTime && field.value <= startTime) {
            errorElement.textContent = 'Waktu selesai harus setelah waktu mulai';
            field.style.borderColor = '#ef4444';
            return false;
        }
    }
    
    // If valid, add success style
    if (field.value.trim()) {
        field.style.borderColor = '#10b981';
    }
    
    return true;
}

function handleBookingSubmit(event) {
    event.preventDefault();
    
    // Validate all fields
    const inputs = event.target.querySelectorAll('input, select, textarea');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    if (!isValid) {
        // Shake form to indicate error
        event.target.style.animation = 'shake 0.5s';
        setTimeout(() => {
            event.target.style.animation = '';
        }, 500);
        return;
    }
    
    // Get form data
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    // Show loading state
    const submitBtn = event.target.querySelector('.btn-submit');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
    submitBtn.disabled = true;
    
    // Simulate API call with realistic delay
    setTimeout(() => {
        // Show success animation
        submitBtn.innerHTML = '<i class="fas fa-check"></i> Berhasil!';
        submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        
        // Create and show success modal
        showBookingSuccessModal(data);
        
        // Reset form after delay
        setTimeout(() => {
            event.target.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            submitBtn.style.background = '';
        }, 3000);
        
    }, 2000);
}

function showBookingSuccessModal(data) {
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'success-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-icon">
                <i class="fas fa-check-circle"></i>
            </div>
            <h3>Booking Berhasil!</h3>
            <p>Permintaan booking ruangan Anda telah berhasil dikirim. Konfirmasi akan dikirim ke email Anda dalam waktu 1x24 jam.</p>
            <div class="modal-details">
                <p><strong>Kode Booking:</strong> JAK-${Date.now().toString().slice(-6)}</p>
                <p><strong>Tanggal:</strong> ${data.date}</p>
                <p><strong>Waktu:</strong> ${data['start-time']} - ${data['end-time']}</p>
            </div>
            <button class="modal-close">Tutup</button>
        </div>
    `;
    
    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .success-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
            animation: fadeIn 0.3s ease;
        }
        
        .modal-content {
            background: white;
            padding: 40px;
            border-radius: 20px;
            text-align: center;
            max-width: 500px;
            width: 90%;
            animation: slideUp 0.5s ease;
        }
        
        body.dark-mode .modal-content {
            background: var(--dark-card);
            color: var(--dark-text);
        }
        
        .modal-icon {
            font-size: 4rem;
            color: #10b981;
            margin-bottom: 20px;
        }
        
        .modal-content h3 {
            font-size: 1.8rem;
            margin-bottom: 15px;
            color: #1e293b;
        }
        
        body.dark-mode .modal-content h3 {
            color: var(--dark-text);
        }
        
        .modal-details {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 10px;
            margin: 20px 0;
            text-align: left;
        }
        
        body.dark-mode .modal-details {
            background: rgba(255, 255, 255, 0.05);
        }
        
        .modal-close {
            background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
            color: white;
            border: none;
            padding: 12px 30px;
            border-radius: 30px;
            cursor: pointer;
            font-weight: 500;
            margin-top: 20px;
            transition: all 0.3s;
        }
        
        .modal-close:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(26, 86, 219, 0.3);
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(modal);
    
    // Close modal on button click or outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.classList.contains('modal-close')) {
            modal.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(modal);
            }, 300);
        }
    });
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Observe all elements with animation classes
    const animatedElements = document.querySelectorAll('.slide-up, .fade-in, .animate-text');
    animatedElements.forEach(el => observer.observe(el));
    
    // Parallax effect for hero image
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroImage = document.querySelector('.hero-image');
        if (heroImage) {
            heroImage.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    });
}

// Back to Top Button
function initBackToTop() {
    const backToTopButton = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopButton.classList.add('visible');
        } else {
            backToTopButton.classList.remove('visible');
        }
    });
    
    backToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        
        // Add bounce effect
        backToTopButton.style.animation = 'bounce 0.5s';
        setTimeout(() => {
            backToTopButton.style.animation = '';
        }, 500);
    });
}

// Interactive Elements
function initInteractiveElements() {
    // Ripple effect for buttons
    document.querySelectorAll('.ripple-effect').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.7);
                transform: scale(0);
                animation: ripple-animation 0.6s linear;
                width: ${size}px;
                height: ${size}px;
                top: ${y}px;
                left: ${x}px;
                pointer-events: none;
            `;
            
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });
    
    // Add CSS for ripple animation
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        @keyframes bounce {
            0%, 20%, 50%, 80%, 100% {transform: translateY(0);}
            40% {transform: translateY(-10px);}
            60% {transform: translateY(-5px);}
        }
        
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
    `;
    document.head.appendChild(rippleStyle);
    
    // Hover effects for cards
    const cards = document.querySelectorAll('.tracker-card, .room-card, .help-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', () => {
            if (!card.classList.contains('active')) {
                card.style.transform = 'translateY(0)';
            }
        });
    });
    
    // Booking room buttons
    document.querySelectorAll('.btn-booking:not(.disabled)').forEach(button => {
        button.addEventListener('click', function() {
            const roomName = this.closest('.room-card').querySelector('h3').textContent;
            
            // Fill the booking form with room name
            const roomSelect = document.getElementById('room');
            if (roomSelect) {
                for (let option of roomSelect.options) {
                    if (option.text.includes(roomName)) {
                        roomSelect.value = option.value;
                        break;
                    }
                }
                
                // Scroll to booking form
                document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
                
                // Highlight the form
                roomSelect.style.animation = 'pulse 1s';
                setTimeout(() => {
                    roomSelect.style.animation = '';
                }, 1000);
            }
        });
    });
}

// Initialize on load
window.addEventListener('load', () => {
    // Add loading animation
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
}); 