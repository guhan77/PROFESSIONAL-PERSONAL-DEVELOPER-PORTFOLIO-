/**
 * Main JavaScript for Portfolio Website
 * Handles: Mobile Navigation, Smooth Scroll, Header Scroll Effect,
 * Intersection Observer Animations, Form Handling, Back to Top
 */

(function() {
    'use strict';

    // ========================================
    // DOM ELEMENTS
    // ========================================
    const header = document.getElementById('header');
    const navToggle = document.querySelector('.nav__toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav__link');
    const heroScroll = document.querySelector('.hero__scroll');
    const backToTop = document.querySelector('.footer__back-to-top');
    const contactForm = document.querySelector('.contact__form');
    const currentYear = document.getElementById('current-year');

    // ========================================
    // INITIALIZATION
    // ========================================
    function init() {
        setCurrentYear();
        initMobileNavigation();
        initHeaderScrollEffect();
        initSmoothScroll();
        initScrollAnimations();
        initBackToTop();
        initContactForm();
        initHeroScroll();
    }

    // ========================================
    // SET CURRENT YEAR IN FOOTER
    // ========================================
    function setCurrentYear() {
        if (currentYear) {
            currentYear.textContent = new Date().getFullYear();
        }
    }

    // ========================================
    // MOBILE NAVIGATION
    // ========================================
    function initMobileNavigation() {
        if (!navToggle || !navMenu) return;

        navToggle.addEventListener('click', toggleMobileMenu);
        navLinks.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('active') &&
                !navMenu.contains(e.target) &&
                !navToggle.contains(e.target)) {
                closeMobileMenu();
            }
        });

        // Close menu on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                closeMobileMenu();
                navToggle.focus();
            }
        });
    }

    function toggleMobileMenu() {
        const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', !isExpanded);
        navMenu.classList.toggle('active');
        document.body.style.overflow = isExpanded ? '' : 'hidden';
    }

    function closeMobileMenu() {
        navToggle.setAttribute('aria-expanded', 'false');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }

    // ========================================
    // HEADER SCROLL EFFECT
    // ========================================
    function initHeaderScrollEffect() {
        if (!header) return;

        let lastScrollY = window.scrollY;
        const scrollThreshold = 50;

        function handleScroll() {
            const currentScrollY = window.scrollY;

            // Add/remove scrolled class
            if (currentScrollY > scrollThreshold) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }

            lastScrollY = currentScrollY;
        }

        // Throttle scroll event for performance
        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });
    }

    // ========================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ========================================
    function initSmoothScroll() {
        const anchorLinks = document.querySelectorAll('a[href^="#"]');

        anchorLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');

                // Skip if it's just "#"
                if (href === '#') return;

                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();

                    const headerHeight = header ? header.offsetHeight : 0;
                    const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });

                    // Update URL without scrolling
                    history.pushState(null, null, href);

                    // Focus target for accessibility
                    target.setAttribute('tabindex', '-1');
                    target.focus({ preventScroll: true });
                    target.removeAttribute('tabindex');
                }
            });
        });
    }

    // ========================================
    // SCROLL ANIMATIONS (Intersection Observer)
    // ========================================
    function initScrollAnimations() {
        // Check for reduced motion preference
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) return;

        const animatedElements = document.querySelectorAll(
            '.section-header, .about__image-wrapper, .about__content, .skills__category, ' +
            '.project-card, .contact__info, .contact__form-wrapper, .footer__brand, .footer__nav, .footer__social'
        );

        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -10% 0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Add stagger delay based on index
                    entry.target.style.animationDelay = `${Math.min(index * 100, 600)}ms`;
                    entry.target.classList.add('animate-fade-in-up');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        animatedElements.forEach(el => {
            el.style.opacity = '0';
            observer.observe(el);
        });
    }

    // ========================================
    // HERO SCROLL INDICATOR
    // ========================================
    function initHeroScroll() {
        if (!heroScroll) return;

        heroScroll.addEventListener('click', (e) => {
            e.preventDefault();
            const aboutSection = document.getElementById('about');
            if (aboutSection) {
                const headerHeight = header ? header.offsetHeight : 0;
                const targetPosition = aboutSection.getBoundingClientRect().top + window.scrollY - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });

        // Hide scroll indicator when not at top of hero
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                heroScroll.style.opacity = '0';
                heroScroll.style.pointerEvents = 'none';
            } else {
                heroScroll.style.opacity = '1';
                heroScroll.style.pointerEvents = 'auto';
            }
        }, { passive: true });
    }

    // ========================================
    // BACK TO TOP BUTTON
    // ========================================
    function initBackToTop() {
        if (!backToTop) return;

        const showThreshold = 300;

        function toggleBackToTop() {
            if (window.scrollY > showThreshold) {
                backToTop.classList.add('visible');
                backToTop.style.opacity = '1';
                backToTop.style.pointerEvents = 'auto';
                backToTop.style.transform = 'translateY(0)';
            } else {
                backToTop.classList.remove('visible');
                backToTop.style.opacity = '0';
                backToTop.style.pointerEvents = 'none';
                backToTop.style.transform = 'translateY(10px)';
            }
        }

        // Initialize styles
        backToTop.style.transition = 'opacity 0.3s ease, transform 0.3s ease, pointer-events 0.3s ease';
        backToTop.style.opacity = '0';
        backToTop.style.pointerEvents = 'none';
        backToTop.style.transform = 'translateY(10px)';

        window.addEventListener('scroll', toggleBackToTop, { passive: true });

        backToTop.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ========================================
    // CONTACT FORM HANDLING
    // ========================================
    function initContactForm() {
        if (!contactForm) return;

        contactForm.addEventListener('submit', handleFormSubmit);

        // Real-time validation feedback
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('input', clearFieldError);
        });
    }

    function validateField(e) {
        const field = e.target;
        const value = field.value.trim();

        // Remove existing error
        clearFieldError(e);

        // Validate based on field type
        let isValid = true;
        let errorMessage = '';

        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = `${getFieldLabel(field)} is required`;
        } else if (field.type === 'email' && value && !isValidEmail(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }

        if (!isValid) {
            showFieldError(field, errorMessage);
        }

        return isValid;
    }

    function getFieldLabel(field) {
        const label = contactForm.querySelector(`label[for="${field.id}"]`);
        return label ? label.textContent.replace('*', '').trim() : 'This field';
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function showFieldError(field, message) {
        field.style.borderColor = 'var(--color-error)';
        field.setAttribute('aria-invalid', 'true');

        const errorEl = document.createElement('span');
        errorEl.className = 'form__error';
        errorEl.textContent = message;
        errorEl.style.cssText = `
            display: block;
            color: var(--color-error);
            font-size: var(--font-size-xs);
            margin-top: var(--space-1);
        `;
        field.parentNode.appendChild(errorEl);
    }

    function clearFieldError(e) {
        const field = e.target;
        field.style.borderColor = '';
        field.removeAttribute('aria-invalid');

        const errorEl = field.parentNode.querySelector('.form__error');
        if (errorEl) {
            errorEl.remove();
        }
    }

    async function handleFormSubmit(e) {
        e.preventDefault();

        // Validate all fields
        const inputs = contactForm.querySelectorAll('input[required], textarea[required]');
        let isFormValid = true;

        inputs.forEach(input => {
            if (!validateField({ target: input })) {
                isFormValid = false;
            }
        });

        if (!isFormValid) {
            // Focus first invalid field
            const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
            if (firstInvalid) firstInvalid.focus();
            return;
        }

        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

        try {
            const formData = new FormData(contactForm);
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                showFormMessage('success', 'Thank you! Your message has been sent successfully.');
                contactForm.reset();
            } else {
                throw new Error('Form submission failed');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            showFormMessage('error', 'Something went wrong. Please try again or email me directly.');
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
        }
    }

    function showFormMessage(type, message) {
        // Remove existing message
        const existingMessage = contactForm.querySelector('.form__message');
        if (existingMessage) existingMessage.remove();

        const messageEl = document.createElement('div');
        messageEl.className = `form__message form__message--${type}`;
        messageEl.textContent = message;
        messageEl.style.cssText = `
            padding: var(--space-3) var(--space-4);
            border-radius: var(--radius-md);
            font-size: var(--font-size-sm);
            font-weight: var(--font-weight-medium);
            text-align: center;
            margin-top: var(--space-4);
            ${type === 'success'
                ? 'background-color: var(--color-success); color: white;'
                : 'background-color: var(--color-error); color: white;'
            }
        `;
        messageEl.setAttribute('role', 'alert');

        contactForm.appendChild(messageEl);

        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (messageEl.parentNode) {
                messageEl.style.opacity = '0';
                messageEl.style.transition = 'opacity 0.3s ease';
                setTimeout(() => messageEl.remove(), 300);
            }
        }, 5000);
    }

    // ========================================
    // LAZY LOADING IMAGES (Native fallback)
    // ========================================
    function initLazyLoading() {
        if ('loading' in HTMLImageElement.prototype) {
            // Native lazy loading supported
            const lazyImages = document.querySelectorAll('img[loading="lazy"]');
            lazyImages.forEach(img => {
                img.src = img.dataset.src || img.src;
            });
        } else {
            // Fallback for browsers without native lazy loading
            const lazyImages = document.querySelectorAll('img[loading="lazy"]');
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src || img.src;
                        img.removeAttribute('loading');
                        imageObserver.unobserve(img);
                    }
                });
            });

            lazyImages.forEach(img => imageObserver.observe(img));
        }
    }

    // ========================================
    // PROJECT CARD HOVER ENHANCEMENT
    // ========================================
    function initProjectCardInteractions() {
        const projectCards = document.querySelectorAll('.project-card');

        projectCards.forEach((card, index) => {
            const links = card.querySelectorAll('.project-card__link');
            links.forEach((link, i) => {
                link.style.setProperty('--i', i);
            });

            // Keyboard support for overlay links
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    const focusedLink = card.querySelector('.project-card__link:focus');
                    if (focusedLink) {
                        focusedLink.click();
                    }
                }
            });
        });
    }

    // ========================================
    // SKILL ITEM ANIMATION
    // ========================================
    function initSkillItemAnimation() {
        const skillItems = document.querySelectorAll('.skills__item');

        skillItems.forEach((item, index) => {
            item.style.transitionDelay = `${index * 50}ms`;
        });
    }

    // ========================================
    // RUN INITIALIZATION
    // ========================================
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Initialize additional features after DOM is ready
    document.addEventListener('DOMContentLoaded', () => {
        initLazyLoading();
        initProjectCardInteractions();
        initSkillItemAnimation();
    });

})();