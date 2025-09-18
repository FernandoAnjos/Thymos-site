        // Smooth scroll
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

        // Header scroll effect
        window.addEventListener('scroll', function() {
            const header = document.querySelector('.header');
            if (window.scrollY > 100) {
                header.style.background = 'rgba(255, 255, 255, 0.98)';
                header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
            } else {
                header.style.background = 'rgba(255, 255, 255, 0.95)';
                header.style.boxShadow = 'none';
            }
        });

        // FAQ Toggle
        function toggleFAQ(element) {
            const answer = element.nextElementSibling;
            const toggle = element.querySelector('.faq-toggle');
            
            // Close all other FAQs
            document.querySelectorAll('.faq-answer.active').forEach(item => {
                if (item !== answer) {
                    item.classList.remove('active');
                    item.previousElementSibling.querySelector('.faq-toggle').classList.remove('active');
                }
            });
            
            // Toggle current FAQ
            answer.classList.toggle('active');
            toggle.classList.toggle('active');
        }

        // Intersection Observer for animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observe elements for animation
        document.querySelectorAll('.feature-card, .compliance-card, .roi-card, .timeline-item').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });

        // Mobile menu toggle
        document.querySelector('.mobile-menu-toggle').addEventListener('click', function() {
            const navLinks = document.querySelector('.nav-links');
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        });

        // Counter animation for timeline numbers
        function animateCounters() {
            const counters = document.querySelectorAll('.timeline-number');
            counters.forEach(counter => {
                const target = parseInt(counter.textContent);
                const increment = target / 100;
                let current = 0;
                
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        counter.textContent = counter.dataset.original || counter.textContent;
                        clearInterval(timer);
                    }
                }, 20);
            });
        }

        // Store original timeline numbers
        document.querySelectorAll('.timeline-number').forEach(el => {
            el.dataset.original = el.textContent;
        });

        // Trigger animations when page loads
        window.addEventListener('load', function() {
            // Add float animation to solution visual
            document.querySelector('.solution-visual').classList.add('float-animation');
            
            // Animate hero elements
            const heroElements = document.querySelectorAll('.hero-badge, .hero h1, .hero p, .hero-buttons');
            heroElements.forEach((el, index) => {
                setTimeout(() => {
                    el.style.opacity = '1';
                    el.style.transform = 'translateY(0)';
                }, index * 200);
                el.style.opacity = '0';
                el.style.transform = 'translateY(30px)';
                el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            });
        });

        // Add typing effect to hero title
        function typeWriter(element, text, speed = 50) {
            let i = 0;
            element.innerHTML = '';
            
            function typing() {
                if (i < text.length) {
                    element.innerHTML += text.charAt(i);
                    i++;
                    setTimeout(typing, speed);
                }
            }
            typing();
        }

        // Contact form handling (if needed)
        function handleContactForm(event) {
            event.preventDefault();
            // Add form handling logic here
            alert('Obrigado pelo interesse! Entraremos em contato em breve.');
        }

        // Add scroll progress indicator
        function addScrollProgress() {
            const progressBar = document.createElement('div');
            progressBar.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 0%;
                height: 3px;
                background: linear-gradient(90deg, #3b82f6, #1e40af);
                z-index: 9999;
                transition: width 0.1s ease;
            `;
            progressBar.setAttribute('aria-hidden', 'true');
            document.body.appendChild(progressBar);

            window.addEventListener('scroll', () => {
                const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
                progressBar.style.width = scrolled + '%';
            });
        }

        // Initialize scroll progress
        addScrollProgress();

        // Performance monitoring
        function logCoreWebVitals() {
            try {
                // Monitor LCP
                new PerformanceObserver((entryList) => {
                    for (const entry of entryList.getEntries()) {
                        console.log('LCP:', entry.startTime);
                    }
                }).observe({entryTypes: ['largest-contentful-paint']});

                // Monitor FID
                new PerformanceObserver((entryList) => {
                    for (const entry of entryList.getEntries()) {
                        console.log('FID:', entry.processingStart - entry.startTime);
                    }
                }).observe({entryTypes: ['first-input']});

                // Monitor CLS
                let clsValue = 0;
                new PerformanceObserver((entryList) => {
                    for (const entry of entryList.getEntries()) {
                        if (!entry.hadRecentInput) {
                            clsValue += entry.value;
                            console.log('CLS:', clsValue);
                        }
                    }
                }).observe({entryTypes: ['layout-shift']});
            } catch (e) {
                // Ignore if PerformanceObserver not supported
            }
        }

        // Initialize performance monitoring
        if ('PerformanceObserver' in window) {
            logCoreWebVitals();
        }

        // Enhanced click tracking for analytics
        function trackClick(element, action) {
            // Google Analytics 4 event tracking
            if (typeof gtag !== 'undefined') {
                gtag('event', 'click', {
                    event_category: 'engagement',
                    event_label: action,
                    page_title: document.title,
                    page_location: window.location.href
                });
            }
            
            // Console log for development
            console.log('Tracking:', action, element);
        }

        // Track CTA clicks with enhanced data
        document.querySelectorAll('.btn-primary, .btn-secondary, .cta-button').forEach(button => {
            button.addEventListener('click', (e) => {
                const buttonText = button.textContent.trim();
                const section = button.closest('section')?.id || 'unknown';
                trackClick(button, `CTA Click: ${buttonText} (${section})`);
            });
        });

        // Track FAQ interactions
        function trackFAQInteraction(question) {
            trackClick(question, `FAQ: ${question.textContent.trim()}`);
        }

        // Enhanced FAQ tracking
        const originalToggleFAQ = window.toggleFAQ;
        window.toggleFAQ = function(element) {
            trackFAQInteraction(element);
            return originalToggleFAQ(element);
        };

        // Load external resources after page load
        window.addEventListener('load', function() {
            // Defer non-critical CSS
            const deferredStyles = document.querySelectorAll('link[media="print"]');
            deferredStyles.forEach(link => {
                link.media = 'all';
            });
        });

        // Optimize images (if any are added later)
        function optimizeImages() {
            const images = document.querySelectorAll('img');
            images.forEach(img => {
                if (!img.loading) {
                    img.loading = 'lazy';
                }
                if (!img.alt) {
                    console.warn('Image missing alt text:', img.src);
                }
            });
        }

        // Initialize image optimization
        optimizeImages();

        // Service Worker registration for caching (if SW file exists)
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', function() {
                navigator.serviceWorker.register('/sw.js').then(function(registration) {
                    console.log('SW registered: ', registration);
                }).catch(function(registrationError) {
                    console.log('SW registration failed: ', registrationError);
                });
            });
        }