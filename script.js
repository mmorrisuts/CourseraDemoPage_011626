// Lightbox Functions
let currentImageIndex = 0;
let lightboxImages = [];

function openLightbox(imageSrc, caption, imageIndex) {
    const modal = document.getElementById('lightboxModal');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');
    
    lightboxImage.src = imageSrc;
    lightboxCaption.textContent = caption;
    currentImageIndex = imageIndex;
    
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const modal = document.getElementById('lightboxModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % lightboxImages.length;
    const image = lightboxImages[currentImageIndex];
    document.getElementById('lightboxImage').src = image.src;
    document.getElementById('lightboxCaption').textContent = image.caption;
}

function showPrevImage() {
    currentImageIndex = (currentImageIndex - 1 + lightboxImages.length) % lightboxImages.length;
    const image = lightboxImages[currentImageIndex];
    document.getElementById('lightboxImage').src = image.src;
    document.getElementById('lightboxCaption').textContent = image.caption;
}

// Initialize Lightbox
function initLightbox() {
    const lightboxImages_elements = document.querySelectorAll('.lightbox-image');
    
    // Build lightbox images array
    lightboxImages = Array.from(lightboxImages_elements).map(img => ({
        src: img.src,
        caption: img.getAttribute('data-project') || img.alt
    }));
    
    // Add click handlers to images
    lightboxImages_elements.forEach((img, index) => {
        img.addEventListener('click', function() {
            openLightbox(this.src, this.getAttribute('data-project') || this.alt, index);
        });
    });
    
    // Close button
    const closeBtn = document.querySelector('.lightbox-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeLightbox);
    }
    
    // Previous button
    const prevBtn = document.querySelector('.lightbox-prev');
    if (prevBtn) {
        prevBtn.addEventListener('click', showPrevImage);
    }
    
    // Next button
    const nextBtn = document.querySelector('.lightbox-next');
    if (nextBtn) {
        nextBtn.addEventListener('click', showNextImage);
    }
    
    // Close on background click
    const modal = document.getElementById('lightboxModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeLightbox();
            }
        });
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        const modal = document.getElementById('lightboxModal');
        if (modal.classList.contains('show')) {
            if (e.key === 'ArrowRight') {
                showNextImage();
            } else if (e.key === 'ArrowLeft') {
                showPrevImage();
            } else if (e.key === 'Escape') {
                closeLightbox();
            }
        }
    });
}

// Initialize lightbox when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLightbox);
} else {
    initLightbox();
}

// Project Filter Function
function filterProjects(category) {
    const projectCards = document.querySelectorAll('.project-card');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    // Update active button state
    filterButtons.forEach(btn => {
        if (btn.getAttribute('data-filter') === category) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // Filter and display projects
    projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        if (category === 'all' || cardCategory === category) {
            card.classList.remove('hidden');
            // Trigger animation
            setTimeout(() => {
                card.style.opacity = '1';
            }, 10);
        } else {
            card.classList.add('hidden');
            card.style.opacity = '0';
        }
    });
}

// Initialize Project Filter
function initProjectFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.getAttribute('data-filter');
            filterProjects(category);
        });
    });
}

// Initialize filter when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProjectFilter);
} else {
    initProjectFilter();
}

// Smooth Scrolling Handler
function handleSmoothScroll() {
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only prevent default if the target exists
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                
                const target = document.querySelector(href);
                
                // Check if browser supports smooth scrolling
                if ('scrollIntoView' in target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                } else {
                    // Fallback for older browsers
                    target.scrollIntoView();
                }
            }
        });
    });
}

// Initialize smooth scrolling when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', handleSmoothScroll);
} else {
    handleSmoothScroll();
}

// Hamburger Menu Handler
const hamburgerMenu = document.getElementById('hamburgerMenu');
const navMenu = document.getElementById('navMenu');

if (hamburgerMenu) {
    hamburgerMenu.addEventListener('click', function() {
        hamburgerMenu.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburgerMenu.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// CAPTCHA Functions
let captchaAnswer = 0;

function generateCaptcha() {
    const num1 = Math.floor(Math.random() * 20) + 1;
    const num2 = Math.floor(Math.random() * 20) + 1;
    const operations = ['+', '-', '*'];
    const operation = operations[Math.floor(Math.random() * operations.length)];
    
    let question = `${num1} ${operation} ${num2}`;
    
    switch(operation) {
        case '+':
            captchaAnswer = num1 + num2;
            break;
        case '-':
            captchaAnswer = num1 - num2;
            break;
        case '*':
            captchaAnswer = num1 * num2;
            break;
    }
    
    return question;
}

function displayNewCaptcha() {
    const questionElement = document.getElementById('captchaQuestion');
    const answerInput = document.getElementById('captchaAnswer');
    const captchaGroup = answerInput.closest('.captcha-group');
    
    const newQuestion = generateCaptcha();
    questionElement.textContent = newQuestion + ' = ?';
    
    answerInput.value = '';
    answerInput.classList.remove('error', 'valid');
    captchaGroup.classList.remove('error');
    
    answerInput.focus();
}

function validateCaptcha(userAnswer) {
    const answer = parseInt(userAnswer.trim(), 10);
    return answer === captchaAnswer;
}

function initCaptcha() {
    // Initialize first CAPTCHA
    displayNewCaptcha();
    
    // Refresh button
    const refreshBtn = document.getElementById('refreshCaptcha');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function(e) {
            e.preventDefault();
            this.classList.add('rotating');
            setTimeout(() => {
                displayNewCaptcha();
                this.classList.remove('rotating');
            }, 300);
        });
    }
    
    // Real-time CAPTCHA validation
    const answerInput = document.getElementById('captchaAnswer');
    if (answerInput) {
        answerInput.addEventListener('input', function() {
            const captchaGroup = this.closest('.captcha-group');
            
            if (this.value === '') {
                this.classList.remove('error', 'valid');
                captchaGroup.classList.remove('error');
            } else if (validateCaptcha(this.value)) {
                this.classList.remove('error');
                this.classList.add('valid');
                captchaGroup.classList.remove('error');
            }
        });
    }
}

// Initialize CAPTCHA when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCaptcha);
} else {
    initCaptcha();
}

// Contact Form Validation Functions
function validateName(name) {
    return name.trim().length >= 2;
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
}

function validateSubject(subject) {
    return subject.trim().length >= 3;
}

function validateMessage(message) {
    return message.trim().length >= 10;
}

function clearFormErrors() {
    const formGroups = document.querySelectorAll('.form-group');
    formGroups.forEach(group => {
        group.classList.remove('error');
    });
    
    const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');
    formInputs.forEach(input => {
        input.classList.remove('error', 'valid');
    });
}

function showFormError(fieldId, errorId) {
    const field = document.getElementById(fieldId);
    const formGroup = field.closest('.form-group');
    const errorElement = document.getElementById(errorId);
    
    formGroup.classList.add('error');
    field.classList.add('error');
    field.classList.remove('valid');
}

function showFormSuccess(fieldId) {
    const field = document.getElementById(fieldId);
    const formGroup = field.closest('.form-group');
    
    formGroup.classList.remove('error');
    field.classList.remove('error');
    field.classList.add('valid');
}

// Update character counter
function updateCharCounter(fieldId, currentLength, minLength, maxLength = null) {
    const counter = document.getElementById(fieldId + 'Counter');
    if (!counter) return;
    
    const remaining = minLength - currentLength;
    
    if (currentLength === 0) {
        counter.textContent = '';
    } else if (currentLength < minLength) {
        counter.textContent = `${remaining} more character${remaining !== 1 ? 's' : ''} needed`;
        counter.classList.remove('valid', 'warning');
    } else if (maxLength && currentLength > maxLength) {
        counter.textContent = `${currentLength - maxLength} character${currentLength - maxLength !== 1 ? 's' : ''} over limit`;
        counter.classList.remove('valid');
        counter.classList.add('warning');
    } else {
        counter.textContent = `✓ ${currentLength} character${currentLength !== 1 ? 's' : ''}`;
        counter.classList.remove('warning');
        counter.classList.add('valid');
    }
}

// Real-time field validation and feedback
function initRealTimeValidation() {
    // Name field
    const nameField = document.getElementById('name');
    if (nameField) {
        nameField.addEventListener('input', function() {
            const value = this.value;
            updateCharCounter('name', value.length, 2);
            
            if (value.length > 0) {
                if (validateName(value)) {
                    showFormSuccess('name');
                } else {
                    showFormError('name', 'nameError');
                }
            } else {
                clearFormErrors();
            }
        });
    }
    
    // Email field
    const emailField = document.getElementById('email');
    if (emailField) {
        emailField.addEventListener('input', function() {
            const value = this.value;
            
            if (value.length > 0) {
                if (validateEmail(value)) {
                    showFormSuccess('email');
                } else {
                    showFormError('email', 'emailError');
                }
            }
        });
    }
    
    // Subject field
    const subjectField = document.getElementById('subject');
    if (subjectField) {
        subjectField.addEventListener('input', function() {
            const value = this.value;
            updateCharCounter('subject', value.length, 3);
            
            if (value.length > 0) {
                if (validateSubject(value)) {
                    showFormSuccess('subject');
                } else {
                    showFormError('subject', 'subjectError');
                }
            } else {
                clearFormErrors();
            }
        });
    }
    
    // Message field
    const messageField = document.getElementById('message');
    if (messageField) {
        messageField.addEventListener('input', function() {
            const value = this.value;
            updateCharCounter('message', value.length, 10);
            
            if (value.length > 0) {
                if (validateMessage(value)) {
                    showFormSuccess('message');
                } else {
                    showFormError('message', 'messageError');
                }
            } else {
                clearFormErrors();
            }
        });
    }
}

// Contact Form Handler with Validation
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    // Initialize real-time validation
    initRealTimeValidation();
    
    // Form submission with validation
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        clearFormErrors();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        let isValid = true;
        
        // Validate all fields
        if (!validateName(name)) {
            showFormError('name', 'nameError');
            isValid = false;
        } else {
            showFormSuccess('name');
        }
        
        if (!validateEmail(email)) {
            showFormError('email', 'emailError');
            isValid = false;
        } else {
            showFormSuccess('email');
        }
        
        if (!validateSubject(subject)) {
            showFormError('subject', 'subjectError');
            isValid = false;
        } else {
            showFormSuccess('subject');
        }
        
        if (!validateMessage(message)) {
            showFormError('message', 'messageError');
            isValid = false;
        } else {
            showFormSuccess('message');
        }
        
        // Validate CAPTCHA
        const captchaInput = document.getElementById('captchaAnswer');
        const captchaGroup = captchaInput.closest('.captcha-group');
        
        if (!validateCaptcha(captchaInput.value)) {
            captchaInput.classList.add('error');
            captchaGroup.classList.add('error');
            isValid = false;
        } else {
            captchaInput.classList.remove('error');
            captchaInput.classList.add('valid');
            captchaGroup.classList.remove('error');
        }
        
        // If all validations pass, submit
        if (isValid) {
            // Show success message
            const successMessage = document.getElementById('successMessage');
            successMessage.classList.add('show');
            
            // Reset form
            contactForm.reset();
            clearFormErrors();
            
            // Clear counters
            document.getElementById('nameCounter').textContent = '';
            document.getElementById('subjectCounter').textContent = '';
            document.getElementById('messageCounter').textContent = '';
            
            // Generate new CAPTCHA
            displayNewCaptcha();
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                successMessage.classList.remove('show');
            }, 5000);
        } else {
            // Scroll to first error
            const firstError = document.querySelector('.form-group.error, .captcha-group.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    });
}