/* ============================================
   RE BRAIN – Brain Rewiring
   Premium Coaching Website JavaScript
   ============================================ */

(function () {
    'use strict';

    // --- DOM Elements ---
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const mobileCta = document.querySelector('.mobile-cta');
    const contactForm = document.getElementById('contactForm');
    const revealElements = document.querySelectorAll('.reveal');
    const stickyCta = document.getElementById('stickyCta');
    const heroSection = document.getElementById('hero');

    // --- Navbar Scroll Effect ---
    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleNavbarScroll, { passive: true });
    handleNavbarScroll(); // Initial check

    // --- Sticky CTA Bar ---
    function handleStickyCta() {
        if (!stickyCta || !heroSection) return;

        // Show sticky CTA after hero section is scrolled past
        var heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
        var scrollPos = window.scrollY + window.innerHeight;

        if (scrollPos > heroBottom + 200) {
            stickyCta.classList.add('visible');
        } else {
            stickyCta.classList.remove('visible');
        }
    }

    window.addEventListener('scroll', handleStickyCta, { passive: true });
    handleStickyCta(); // Initial check

    // --- Mobile Menu Toggle ---
    function toggleMobileMenu() {
        navToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    }

    function closeMobileMenu() {
        navToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    }

    navToggle.addEventListener('click', toggleMobileMenu);

    // Close mobile menu when clicking a link
    mobileLinks.forEach(function (link) {
        link.addEventListener('click', closeMobileMenu);
    });

    if (mobileCta) {
        mobileCta.addEventListener('click', closeMobileMenu);
    }

    // Close mobile menu on Escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });

    // --- Smooth Scroll for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Reveal on Scroll (Intersection Observer) ---
    function createRevealObserver() {
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -80px 0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    // Once revealed, stop observing to avoid re-triggering
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        revealElements.forEach(function (el) {
            observer.observe(el);
        });
    }

    // Initialize reveal observer
    if ('IntersectionObserver' in window) {
        createRevealObserver();
    } else {
        // Fallback: reveal all elements immediately
        revealElements.forEach(function (el) {
            el.classList.add('active');
        });
    }

    // --- Active Nav Link Highlighting ---
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        const scrollPosition = window.scrollY + navbar.offsetHeight + 100;

        sections.forEach(function (section) {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                navLinks.forEach(function (link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNavLink, { passive: true });

    // --- EmailJS Configuration ---
    // IMPORTANT: Replace these with your actual EmailJS credentials
    // Setup guide:
    // 1. Sign up at https://www.emailjs.com
    // 2. Create an email service (e.g., Gmail) → get SERVICE_ID
    // 3. Create TWO email templates:
    //    a) "Session Notification" (to Dr. Krishna Prasad) → TEMPLATE_ID
    //       Template variables: {{from_name}}, {{from_phone}}, {{from_email}}, {{problem}}, {{to_name}}
    //    b) "Patient Confirmation" (auto-reply to patient) → AUTO_REPLY_TEMPLATE_ID
    //       Template variables: {{to_name}}, {{to_email}}, {{problem}}, {{coach_name}}, {{coach_phone}}, {{whatsapp_link}}
    //       Example body: "Hi {{to_name}}, your free session with {{coach_name}} has been booked!
    //                      Challenge: {{problem}}. Contact us on WhatsApp: {{whatsapp_link}}"
    // 4. Get your Public Key from Account > API Keys → PUBLIC_KEY
    const EMAILJS_PUBLIC_KEY          = 'YOUR_PUBLIC_KEY';           // Replace with your EmailJS public key
    const EMAILJS_SERVICE_ID          = 'YOUR_SERVICE_ID';          // Replace with your EmailJS service ID
    const EMAILJS_TEMPLATE_ID         = 'YOUR_TEMPLATE_ID';         // Replace: notification template to coach
    const EMAILJS_AUTO_REPLY_TEMPLATE_ID = 'YOUR_AUTO_REPLY_TEMPLATE_ID'; // Replace: confirmation template to patient
    const WHATSAPP_NUMBER             = '7032142333';

    // Initialize EmailJS
    if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
        emailjs.init(EMAILJS_PUBLIC_KEY);
    }

    // --- Contact Form Handling ---
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const formData = new FormData(contactForm);
            const name    = formData.get('name');
            const phone   = formData.get('phone');
            const email   = formData.get('email');
            const problem = formData.get('problem');

            // Validation
            if (!name || !phone || !email || !problem) {
                showFormMessage('Please fill in all required fields.', 'error');
                return;
            }

            const submitBtn  = document.getElementById('submitBtn');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            // Build WhatsApp link for confirmation email
            var whatsappLink = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(
                'Hi Dr. Krishna Prasad, I just booked my free session.\nName: ' + name + '\nChallenge: ' + problem
            );

            // Template params: notification email to coach
            const notificationParams = {
                from_name:  name,
                from_phone: phone,
                from_email: email,
                problem:    problem,
                to_name:    'Dr. Krishna Prasad'
            };

            // Template params: auto-reply confirmation email to patient
            const autoReplyParams = {
                to_name:       name,
                to_email:      email,
                problem:       problem,
                coach_name:    'Dr. Krishna Prasad',
                coach_phone:   WHATSAPP_NUMBER,
                whatsapp_link: whatsappLink
            };

            // Send emails via EmailJS (or fallback if not configured)
            if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
                // Step 1: Send notification to coach
                emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, notificationParams)
                    .then(function () {
                        // Step 2: Send auto-reply confirmation to patient
                        return emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_AUTO_REPLY_TEMPLATE_ID, autoReplyParams);
                    })
                    .then(function () {
                        showFormMessage(
                            '✓ Thank you, ' + name + '! Your session is booked. ' +
                            'A confirmation email has been sent to ' + email + '. ' +
                            'Redirecting to WhatsApp for a quick chat...',
                            'success'
                        );
                        contactForm.reset();
                        submitBtn.textContent = originalText;
                        submitBtn.disabled = false;

                        // Redirect to WhatsApp after 2 seconds
                        setTimeout(function () {
                            var whatsappMsg = encodeURIComponent(
                                'Hi Dr. Krishna Prasad, I just submitted a session request.\n' +
                                'Name: ' + name + '\n' +
                                'Phone: ' + phone + '\n' +
                                'Email: ' + email + '\n' +
                                'Challenge: ' + problem
                            );
                            window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + whatsappMsg, '_blank');
                        }, 2000);
                    }, function (error) {
                        // Even if auto-reply fails, notification may have succeeded
                        // Still show success and redirect to WhatsApp
                        console.error('EmailJS error (auto-reply may have failed):', error);
                        showFormMessage(
                            '✓ Thank you, ' + name + '! Your session request has been sent. ' +
                            'Redirecting to WhatsApp for confirmation...',
                            'success'
                        );
                        contactForm.reset();
                        submitBtn.textContent = originalText;
                        submitBtn.disabled = false;

                        setTimeout(function () {
                            var whatsappMsg = encodeURIComponent(
                                'Hi Dr. Krishna Prasad, I just submitted a session request.\n' +
                                'Name: ' + name + '\n' +
                                'Phone: ' + phone + '\n' +
                                'Email: ' + email + '\n' +
                                'Challenge: ' + problem
                            );
                            window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + whatsappMsg, '_blank');
                        }, 1500);
                    });
            } else {
                // Fallback: EmailJS not configured — redirect to WhatsApp directly
                showFormMessage('✓ Thank you, ' + name + '! Redirecting you to WhatsApp to confirm your session...', 'success');
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;

                setTimeout(function () {
                    var whatsappMsg = encodeURIComponent(
                        'Hi Dr. Krishna Prasad, I\'d like to book a free session.\n' +
                        'Name: ' + name + '\n' +
                        'Phone: ' + phone + '\n' +
                        'Email: ' + email + '\n' +
                        'Challenge: ' + problem
                    );
                    window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + whatsappMsg, '_blank');
                }, 1500);
            }
        });
    }

    function showFormMessage(message, type) {
        // Remove any existing message
        const existingMsg = document.querySelector('.form-message');
        if (existingMsg) {
            existingMsg.remove();
        }

        const msgElement = document.createElement('div');
        msgElement.className = 'form-message form-message--' + type;
        msgElement.textContent = message;

        // Style the message
        msgElement.style.cssText = [
            'padding: 1rem',
            'margin-top: 1rem',
            'border-radius: 8px',
            'font-size: 0.9rem',
            'line-height: 1.5',
            'animation: fadeInUp 0.4s ease',
            type === 'success'
                ? 'background-color: #e8f0ec; color: #1a3c34; border: 1px solid #3d7a6a;'
                : 'background-color: #fde8e8; color: #8b2020; border: 1px solid #d44;'
        ].join('; ');

        contactForm.appendChild(msgElement);

        // Auto-remove after 5 seconds
        setTimeout(function () {
            if (msgElement.parentNode) {
                msgElement.style.opacity = '0';
                msgElement.style.transition = 'opacity 0.3s ease';
                setTimeout(function () {
                    msgElement.remove();
                }, 300);
            }
        }, 5000);
    }

    // --- Parallax Effect for Hero Glow ---
    function handleHeroParallax() {
        const heroGlow = document.querySelector('.hero-glow');
        if (!heroGlow) return;

        const scrollY = window.scrollY;
        const heroHeight = document.querySelector('.hero').offsetHeight;

        if (scrollY < heroHeight) {
            const progress = scrollY / heroHeight;
            heroGlow.style.transform = 'translate(-50%, -50%) translateY(' + (progress * 30) + 'px)';
        }
    }

    window.addEventListener('scroll', handleHeroParallax, { passive: true });

    // --- Counter Animation for Stats ---
    function animateCounters() {
        const statNumbers = document.querySelectorAll('.stat-number');

        const observerOptions = {
            root: null,
            threshold: 0.5
        };

        const counterObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const finalText = target.textContent;
                    const numericPart = parseInt(finalText.replace(/\D/g, ''), 10);
                    const suffix = finalText.replace(/\d/g, '');

                    if (isNaN(numericPart)) return;

                    let current = 0;
                    const duration = 1500;
                    const increment = numericPart / (duration / 16);
                    const startTime = performance.now();

                    function updateCounter(currentTime) {
                        const elapsed = currentTime - startTime;
                        const progress = Math.min(elapsed / duration, 1);

                        // Ease out cubic
                        const easedProgress = 1 - Math.pow(1 - progress, 3);
                        current = Math.round(easedProgress * numericPart);

                        target.textContent = current + suffix;

                        if (progress < 1) {
                            requestAnimationFrame(updateCounter);
                        } else {
                            target.textContent = finalText;
                        }
                    }

                    requestAnimationFrame(updateCounter);
                    counterObserver.unobserve(target);
                }
            });
        }, observerOptions);

        statNumbers.forEach(function (num) {
            counterObserver.observe(num);
        });
    }

    if ('IntersectionObserver' in window) {
        animateCounters();
    }

    // --- Resize Handler ---
    function handleResize() {
        // Close mobile menu on resize to desktop
        if (window.innerWidth > 768 && mobileMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    }

    window.addEventListener('resize', handleResize, { passive: true });

    // --- Page Load Animation ---
    window.addEventListener('load', function () {
        document.body.classList.add('loaded');
    });

})();