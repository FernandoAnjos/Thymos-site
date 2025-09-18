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


        function calcularImpacto() {
            const setor = document.getElementById('setor-select').value;
            const funcionarios = parseInt(document.getElementById('funcionarios-input').value) || 500;
            
            // Multiplicadores por setor (baseado em dados de mercado)
            const multiplicadores = {
                'industrial': { custo: 4800, economia: 0.72, roi: 15 },
                'servicos': { custo: 3200, economia: 0.65, roi: 12 },
                'logistica': { custo: 5200, economia: 0.75, roi: 18 },
                'construcao': { custo: 4600, economia: 0.70, roi: 16 },
                'saude': { custo: 6800, economia: 0.68, roi: 14 },
                'ti': { custo: 4200, economia: 0.62, roi: 11 }
            };
            
            const mult = multiplicadores[setor];
            const custoAnual = (funcionarios * mult.custo);
            const economia = custoAnual * mult.economia;
            
            // Atualizar valores na tela
            document.getElementById('custo-atual').textContent = 
                `R$ ${(custoAnual / 1000000).toFixed(1)} milhões`;
            document.getElementById('economia-thymos').textContent = 
                `R$ ${(economia / 1000000).toFixed(1)} milhões/ano`;
            document.getElementById('roi-calculado').textContent = 
                `${mult.roi}x`;
        }
        
        // Calcular ao carregar a página
        document.addEventListener('DOMContentLoaded', calcularImpacto);



        function toggleFAQ(element) {
            const answer = element.nextElementSibling;
            const toggle = element.querySelector('.faq-toggle');
            
            // Close all other FAQs in the same category
            const category = element.closest('.faq-categoria');
            const otherAnswers = category.querySelectorAll('.faq-answer.active');
            const otherToggles = category.querySelectorAll('.faq-toggle.active');
            
            otherAnswers.forEach(item => {
                if (item !== answer) {
                    item.classList.remove('active');
                }
            });
            
            otherToggles.forEach(item => {
                if (item !== toggle) {
                    item.classList.remove('active');
                }
            });
            
            // Toggle current FAQ
            answer.classList.toggle('active');
            toggle.classList.toggle('active');
        }


        // Inicia animações quando a página carrega
        document.addEventListener('DOMContentLoaded', function() {
            // Remover função do contador já que não usamos mais
            console.log('Final CTA carregado com sucesso');
        });

        // Tracking de cliques nos botões
        document.addEventListener('DOMContentLoaded', function() {
            // Rastrear cliques no botão principal
            const btnUrgente = document.querySelector('.btn-urgente');
            if (btnUrgente) {
                btnUrgente.addEventListener('click', function() {
                    // Google Analytics event
                    if (typeof gtag !== 'undefined') {
                        gtag('event', 'click', {
                            event_category: 'CTA',
                            event_label: 'Botao Urgente - Ligar Agora',
                            value: 1
                        });
                    }
                });
            }

            // Rastrear cliques no botão final
            const btnFinalUrgente = document.querySelector('.btn-final-urgente');
            if (btnFinalUrgente) {
                btnFinalUrgente.addEventListener('click', function() {
                    if (typeof gtag !== 'undefined') {
                        gtag('event', 'click', {
                            event_category: 'CTA',
                            event_label: 'Botao Final Urgente - Garantir Slot',
                            value: 1
                        });
                    }
                });
            }

            // Rastrear cliques no email
            const btnEmail = document.querySelector('.btn-email');
            if (btnEmail) {
                btnEmail.addEventListener('click', function() {
                    if (typeof gtag !== 'undefined') {
                        gtag('event', 'click', {
                            event_category: 'CTA',
                            event_label: 'Botao Email',
                            value: 1
                        });
                    }
                });
            }
        });

        // Scroll tracking para otimização
        let scrollPercentages = [25, 50, 75, 90];
        let trackedPercentages = [];

        window.addEventListener('scroll', function() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = Math.floor((scrollTop / documentHeight) * 100);

            scrollPercentages.forEach(percentage => {
                if (scrollPercent >= percentage && !trackedPercentages.includes(percentage)) {
                    trackedPercentages.push(percentage);
                    
                    if (typeof gtag !== 'undefined') {
                        gtag('event', 'scroll', {
                            event_category: 'Engagement',
                            event_label: `Scroll ${percentage}%`,
                            value: percentage
                        });
                    }
                }
            });
        });