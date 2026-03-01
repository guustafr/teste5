/* ==================== FLOATING STARS OVERLAY ==================== */
document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.floating-stars-container');
    if (container) {
        const starCount = 8; // Poucas estrelas flutuantes
        const stars = [];
        
        for (let i = 0; i < starCount; i++) {
            const star = document.createElement('div');
            star.className = 'floating-star';
            
            const size = Math.random() * 5 + 2; // 2-7px
            
            star.style.width = size + 'px';
            star.style.height = size + 'px';
            star.style.backgroundColor = 'white';
            star.style.borderRadius = '50%';
            star.style.boxShadow = '0 0 6px rgba(255, 255, 255, 0.8)';
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            
            container.appendChild(star);
            
            stars.push({
                element: star,
                x: parseFloat(star.style.left),
                y: parseFloat(star.style.top),
                vx: (Math.random() - 0.5) * 0.25,
                vy: (Math.random() - 0.5) * 0.12
            });
        }
        
        // Animate floating stars
        function animateStars() {
            stars.forEach(star => {
                star.x += star.vx;
                star.y += star.vy;
                
                // Wrap around screen
                if (star.x < -5) star.x = 105;
                if (star.x > 105) star.x = -5;
                if (star.y < -5) star.y = 105;
                if (star.y > 105) star.y = -5;
                
                star.element.style.left = star.x + '%';
                star.element.style.top = star.y + '%';
            });
            
            requestAnimationFrame(animateStars);
        }
        
        animateStars();
    }

    const aboutVideo = document.querySelector('.about-shymphony-video');
    if (aboutVideo) {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    aboutVideo.play().catch(() => {});
                } else {
                    aboutVideo.pause();
                    aboutVideo.currentTime = 0;
                }
            },
            { threshold: 0.2 }
        );

        observer.observe(aboutVideo);
    }

    const currentYear = new Date().getFullYear();
    document.querySelectorAll('.js-current-year').forEach((element) => {
        element.textContent = currentYear;
    });
});

/* ==================== LOADING SCREEN ==================== */
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        loadingScreen.classList.add('hide');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 150);
    }
});


// Removed: This 500ms timeout was blocking page visibility unnecessarily

/* ==================== CAROUSEL 3D COM ROTAÇÃO SUAVE ==================== */

const track = document.querySelector('.carousel-3d-track');
const carousel3dItems = document.querySelectorAll('.carousel-3d-item');
const prevBtn3D = document.getElementById('prevBtn3D');
const nextBtn3D = document.getElementById('nextBtn3D');

if (track && carousel3dItems.length > 0 && prevBtn3D && nextBtn3D) {
    let currentRotation = 0;
    const totalItems = carousel3dItems.length;
    const anglePerSlide = 360 / totalItems; // 72 degrees for 5 items

    // Start auto rotation
    let autoRotateInterval;

    function updateCarousel() {
        // Aplica transição suave ao track
        track.style.transition = 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        track.style.transform = `rotateY(${currentRotation}deg)`;

        // Update opacity and z-index based on position
        carousel3dItems.forEach((item, index) => {
            const itemAngle = (currentRotation + index * anglePerSlide) % 360;
            let normalizedAngle = itemAngle;
            if (normalizedAngle > 180) {
                normalizedAngle = 360 - normalizedAngle;
            }

            const opacityValue = 1 - (normalizedAngle / 180) * 0.6;
            const scaleValue = 1 - (normalizedAngle / 180) * 0.1;

            item.style.opacity = opacityValue;
            item.style.zIndex = Math.round(opacityValue * 10);
        });
    }

    function rotateNext() {
        currentRotation -= anglePerSlide;
        updateCarousel();
        resetAutoRotate();
    }

    function rotatePrev() {
        currentRotation += anglePerSlide;
        updateCarousel();
        resetAutoRotate();
    }

    function startAutoRotate() {
        autoRotateInterval = setInterval(() => {
            rotateNext();
        }, 5000); // Rotate every 5 seconds
    }

    function resetAutoRotate() {
        clearInterval(autoRotateInterval);
        startAutoRotate();
    }

    // Event Listeners
    prevBtn3D.addEventListener('click', rotatePrev);
    nextBtn3D.addEventListener('click', rotateNext);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
            rotateNext();
        } else if (e.key === 'ArrowLeft') {
            rotatePrev();
        }
    });

    // Touch/Swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        if (touchStartX - touchEndX > 50) {
            rotateNext();
        } else if (touchEndX - touchStartX > 50) {
            rotatePrev();
        }
    });

    // Pause on hover
    const carousel3dContainer = document.querySelector('.carousel-3d-container');
    if (carousel3dContainer) {
        carousel3dContainer.addEventListener('mouseenter', () => {
            clearInterval(autoRotateInterval);
        });

        carousel3dContainer.addEventListener('mouseleave', () => {
            startAutoRotate();
        });
    }

    // Initialize
    updateCarousel();
    startAutoRotate();
}



// ==================== TIMELINE ANIMATION - ABOUT SECTION ==================== 

const timelineSection = document.getElementById('sobre');
const timelinePath = document.querySelector('.timeline-path');
const featureCards = document.querySelectorAll('.feature-card');

if (timelineSection && timelinePath) {
    // Get the path length
    const pathLength = timelinePath.getTotalLength();
    timelinePath.style.strokeDasharray = pathLength;
    timelinePath.style.strokeDashoffset = pathLength;
    
    // Throttle para scroll
    let scrollTimeout;
    
    // Animate timeline on scroll
    window.addEventListener('scroll', () => {
        if (!scrollTimeout) {
            scrollTimeout = setTimeout(() => {
                scrollTimeout = null;
                
                const sectionRect = timelineSection.getBoundingClientRect();
                const sectionTop = timelineSection.offsetTop;
                const sectionHeight = timelineSection.offsetHeight;
                const scrollY = window.scrollY;
                
                // Calculate progress through section (0 to 1)
                const progress = Math.max(0, Math.min(1, (scrollY - sectionTop + window.innerHeight) / (sectionHeight + window.innerHeight)));
                
                // Update path animation
                timelinePath.style.strokeDashoffset = pathLength - (pathLength * progress);
                
                // Animate cards with staggered effect
                featureCards.forEach((card, index) => {
                    const cardRect = card.getBoundingClientRect();
                    const cardTop = card.offsetTop;
                    const cardProgress = Math.max(0, Math.min(1, (scrollY - cardTop + window.innerHeight * 0.7) / (window.innerHeight)));
                    
                    if (cardProgress > 0.2) {
                        card.classList.add('visible');
                    }
                });
            }, 50);
        }
    }, { passive: true });
}

/* ==================== CONTACT FORM ==================== */ 

// Smooth Scroll and Active Link
const navLinks = document.querySelectorAll('.nav-link');
const sections = Array.from(document.querySelectorAll('section')).filter(section => section.id);

const getLinkHash = (link) => {
    try {
        return new URL(link.getAttribute('href'), window.location.href).hash;
    } catch (error) {
        return '';
    }
};

const getLinkPathname = (link) => {
    try {
        return new URL(link.getAttribute('href'), window.location.href).pathname;
    } catch (error) {
        return '';
    }
};

const scrollToHashTarget = (hash) => {
    if (!hash) {
        return;
    }

    const target = document.querySelector(hash);
    if (!target) {
        return;
    }

    const navBar = document.querySelector('.navbar');
    const offset = navBar ? navBar.offsetHeight + 10 : 10;
    const targetTop = target.getBoundingClientRect().top + window.pageYOffset;

    window.scrollTo({
        top: Math.max(0, targetTop - offset),
        behavior: 'smooth'
    });
};

navLinks.forEach(link => {
    link.addEventListener('click', (event) => {
        const hash = getLinkHash(link);
        const pathname = getLinkPathname(link);
        const samePage = pathname === window.location.pathname;

        if (samePage && hash) {
            event.preventDefault();
            const navMenu = document.querySelector('.nav-menu');
            const hamburgerBtn = document.querySelector('.hamburger');

            if (navMenu && hamburgerBtn) {
                navMenu.classList.remove('active');
                hamburgerBtn.classList.remove('active');
            }

            setTimeout(() => {
                window.location.hash = hash;
                scrollToHashTarget(hash);
            }, 120);

            setTimeout(() => {
                scrollToHashTarget(hash);
            }, 500);
        }
    });
});

window.addEventListener('hashchange', () => {
    setTimeout(() => {
        scrollToHashTarget(window.location.hash);
    }, 120);
});

window.addEventListener('load', () => {
    if (window.location.hash) {
        setTimeout(() => {
            scrollToHashTarget(window.location.hash);
        }, 200);
    }
});

// Throttle para nav scroll
let navScrollTimeout;

window.addEventListener('scroll', () => {
    if (!navScrollTimeout) {
        navScrollTimeout = setTimeout(() => {
            navScrollTimeout = null;
            
            let current = '';

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;

                if (pageYOffset >= sectionTop - 200) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => link.classList.remove('active'));

            if (current) {
                navLinks.forEach(link => {
                    const hash = getLinkHash(link);
                    const pathname = getLinkPathname(link);
                    const samePage = pathname === window.location.pathname;

                    if (hash && samePage && hash === `#${current}`) {
                        link.classList.add('active');
                    }
                });
            } else {
                navLinks.forEach(link => {
                    const hash = getLinkHash(link);
                    const pathname = getLinkPathname(link);
                    const samePage = pathname === window.location.pathname;

                    if (samePage && !hash) {
                        link.classList.add('active');
                    }
                });
            }
        }, 100);
    }
}, { passive: true });

// Video audio control based on section visibility
const importanceVideo = document.getElementById('importanceVideo');
const importanceSection = document.getElementById('importancia');

if (importanceVideo && importanceSection) {
    const observerOptions = {
        root: null,
        rootMargin: '-10% 0px -10% 0px',
        threshold: 0 // Inicia assim que entra na tela
    };

    const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Seção está visível - liga áudio e play imediatamente
                importanceVideo.muted = false;
                importanceVideo.play().catch(err => console.log('Autoplay prevented:', err));
            } else {
                // Seção não está visível - muta áudio, pausa e reinicia
                importanceVideo.muted = true;
                importanceVideo.pause();
                importanceVideo.currentTime = 0;
            }
        });
    }, observerOptions);

    videoObserver.observe(importanceSection);
}

// Form Submission Handler
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simple form validation
        const inputs = document.querySelectorAll('.contact-form input, .contact-form textarea');
        let allFilled = true;
        
        inputs.forEach(input => {
            if (input.value.trim() === '') {
                allFilled = false;
            }
        });
        
        if (allFilled) {
            alert('Obrigado! Sua mensagem foi enviada com sucesso! 🎉');
            contactForm.reset();
        } else {
            alert('Por favor, preencha todos os campos!');
        }
    });
}

/* ==================== GALAXY EFFECT ==================== */
const canvas = document.getElementById('galaxyCanvas');
if (canvas) {
    setTimeout(() => {
        const ctx = canvas.getContext('2d');

        // Set canvas size
        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Mouse position
        let mouseX = canvas.width / 2;
        let mouseY = canvas.height / 2;
        let tiltX = 0;
        let tiltY = 0;

        // Track mouse movement
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            const nx = (mouseX / canvas.width) * 2 - 1;
            const ny = (mouseY / canvas.height) * 2 - 1;
            tiltX = Math.max(-1, Math.min(1, nx));
            tiltY = Math.max(-1, Math.min(1, ny));
        });

        // Mouse glow effect
        function drawMouseGlow() {
            const gradient = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 140);
            gradient.addColorStop(0, 'rgba(255, 255, 255, 0.03)');
            gradient.addColorStop(0.4, 'rgba(255, 255, 255, 0.01)');
            gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
            
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        // Star class - small stars that move slowly
        class Star {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 1.2 + 0.4; // Small stars: 0.4-1.6px
                this.depth = Math.random();
                this.opacity = Math.random() * 0.6 + 0.4;
                this.color = `rgba(255, 255, 255, ${this.opacity})`;
                
                // Slow movement
                this.vx = (Math.random() - 0.5) * 0.3;
                this.vy = (Math.random() - 0.5) * 0.15;
            }
            
            update() {
                // Move slowly
                this.x += this.vx;
                this.y += this.vy;
                
                // Wrap around
                if (this.x < 0) this.x = canvas.width;
                if (this.x > canvas.width) this.x = 0;
                if (this.y < 0) this.y = canvas.height;
                if (this.y > canvas.height) this.y = 0;
            }
            
            draw() {
                const parallax = (this.depth - 0.5) * 120;
                const px = this.x + tiltX * parallax;
                const py = this.y + tiltY * parallax;

                const size = this.size * (0.9 + this.depth * 1.4);

                ctx.save();
                ctx.translate(px, py);
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(0, 0, size, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        }

        // Create stars
        const stars = [];
        const starCount = 80;
        for (let i = 0; i < starCount; i++) {
            stars.push(new Star());
        }
        
        // Animation loop otimizado
        let lastFrame = 0;
        const fps = 30;
        const frameInterval = 1000 / fps;
        
        function animate(now) {
            const timeSinceLastFrame = now - lastFrame;
            
            if (timeSinceLastFrame >= frameInterval) {
                lastFrame = now - (timeSinceLastFrame % frameInterval);
                
                ctx.fillStyle = 'rgba(0, 0, 0, 1)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                
                drawMouseGlow();
                
                stars.forEach(star => {
                    star.update();
                    star.draw();
                });
            }
            
            requestAnimationFrame(animate);
        }

        animate();
    }, 100);
}

/* ==================== PHRASE GALAXY EFFECT ==================== */
const phraseCanvas = document.getElementById('phraseGalaxyCanvas');
if (phraseCanvas) {
    setTimeout(() => {
        const ctx = phraseCanvas.getContext('2d');
        const phraseSection = document.querySelector('.phrase-section');

        // Set canvas size
        function resizeCanvas() {
            const rect = phraseSection.getBoundingClientRect();
            phraseCanvas.width = rect.width;
            phraseCanvas.height = rect.height;
        }

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Mouse position
        let mouseX = phraseCanvas.width / 2;
        let mouseY = phraseCanvas.height / 2;
        let tiltX = 0;
        let tiltY = 0;

        // Track mouse movement
        document.addEventListener('mousemove', (e) => {
            const rect = phraseSection.getBoundingClientRect();
            mouseX = e.clientX - rect.left;
            mouseY = e.clientY - rect.top;
            
            const nx = (mouseX / phraseCanvas.width) * 2 - 1;
            const ny = (mouseY / phraseCanvas.height) * 2 - 1;
            tiltX = Math.max(-1, Math.min(1, nx));
            tiltY = Math.max(-1, Math.min(1, ny));
        });

        // Mouse glow effect
        function drawMouseGlow() {
            const gradient = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 140);
            gradient.addColorStop(0, 'rgba(255, 255, 255, 0.03)');
            gradient.addColorStop(0.4, 'rgba(255, 255, 255, 0.01)');
            gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
            
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, phraseCanvas.width, phraseCanvas.height);
        }

        // Star class - small stars that move slowly
        class PhraseStar {
            constructor() {
                this.x = Math.random() * phraseCanvas.width;
                this.y = Math.random() * phraseCanvas.height;
                this.size = Math.random() * 1.2 + 0.4;
                this.depth = Math.random();
                this.opacity = Math.random() * 0.6 + 0.4;
                this.color = `rgba(255, 255, 255, ${this.opacity})`;
                
                this.vx = (Math.random() - 0.5) * 0.3;
                this.vy = (Math.random() - 0.5) * 0.15;
            }
            
            update() {
                this.x += this.vx;
                this.y += this.vy;
                
                if (this.x < 0) this.x = phraseCanvas.width;
                if (this.x > phraseCanvas.width) this.x = 0;
                if (this.y < 0) this.y = phraseCanvas.height;
                if (this.y > phraseCanvas.height) this.y = 0;
            }
            
            draw() {
                const parallax = (this.depth - 0.5) * 120;
                const px = this.x + tiltX * parallax;
                const py = this.y + tiltY * parallax;

                const size = this.size * (0.9 + this.depth * 1.4);

                ctx.save();
                ctx.translate(px, py);
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(0, 0, size, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        }

        // Create stars - otimizado
        const phraseStars = [];
        const phraseStarCount = 100;
        for (let i = 0; i < phraseStarCount; i++) {
            phraseStars.push(new PhraseStar());
        }
        
        // Animation loop otimizado
        let lastFramePhrase = 0;
        const fpsPhrase = 30;
        const frameIntervalPhrase = 1000 / fpsPhrase;
        
        function animatePhrase(now) {
            const timeSinceLastFrame = now - lastFramePhrase;
            
            if (timeSinceLastFrame >= frameIntervalPhrase) {
                lastFramePhrase = now - (timeSinceLastFrame % frameIntervalPhrase);
                
                ctx.clearRect(0, 0, phraseCanvas.width, phraseCanvas.height);
                
                drawMouseGlow();
                
                phraseStars.forEach(star => {
                    star.update();
                    star.draw();
                });
            }
            
            requestAnimationFrame(animatePhrase);
        }

        animatePhrase();
    }, 100);
}

/* ==================== PHRASE IMAGE FADE IN ==================== */
const phraseImage = document.querySelector('.phrase-image');
if (phraseImage) {
    const phraseObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            } else {
                entry.target.classList.remove('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px'
    });

    phraseObserver.observe(phraseImage);
}

// CTA Button Click Handler - REMOVED (no longer applicable)


// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenuMobile = document.querySelector('.nav-menu');

if (hamburger && navMenuMobile) {
    hamburger.addEventListener('click', () => {
        navMenuMobile.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenuMobile.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (event) => {
        if (!event.target.closest('.navbar')) {
            navMenuMobile.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
}

/* ==================== MOBILE CTA BUTTONS REPOSITIONING ==================== */
document.addEventListener('DOMContentLoaded', function() {
    const phraseSection = document.querySelector('.phrase-section');
    const ctaContent = document.querySelector('.cta-content');
    
    if (phraseSection && ctaContent) {
        function handleMobileCTA() {
            const isMobile = window.innerWidth <= 768;
            
            if (isMobile) {
                // Clone CTA buttons to phrase section
                let existingMobileButtons = phraseSection.querySelector('.cta-buttons-phrase');
                if (!existingMobileButtons) {
                    const ctaButtons = ctaContent.querySelector('.cta-buttons');
                    const buttonClone = ctaButtons.cloneNode(true);
                    buttonClone.classList.add('cta-buttons-phrase');
                    phraseSection.appendChild(buttonClone);
                }
            } else {
                // Remove cloned buttons on desktop
                let mobileButtons = phraseSection.querySelector('.cta-buttons-phrase');
                if (mobileButtons) {
                    mobileButtons.remove();
                }
            }
        }
        
        handleMobileCTA();
        window.addEventListener('resize', handleMobileCTA);
    }
});

/* ==================== TIMELINE CARDS ANIMATION ==================== */
const timelineCards = document.querySelectorAll('.timeline-card');

// Detectar se está em mobile
const isMobile = window.innerWidth <= 768;

const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Adiciona delay progressivo apenas no mobile para efeito cascata
            if (isMobile) {
                // Calcula o índice do card que está aparecendo
                const cardIndex = Array.from(timelineCards).indexOf(entry.target);
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, cardIndex * 100); // 100ms de delay entre cada card
            } else {
                entry.target.classList.add('visible');
            }
        }
    });
}, {
    threshold: isMobile ? 0.15 : 0.2,
    rootMargin: isMobile ? '30px' : '50px'
});

timelineCards.forEach(card => {
    cardObserver.observe(card);
});

/* ==================== S-LINE DRAW ON SCROLL ==================== */
document.addEventListener('DOMContentLoaded', function() {
    const sPath = document.getElementById('s-path');
    const shineIds = ['s-path-shine', 's-path-shine-2', 's-path-shine-3', 's-path-shine-4', 's-path-shine-5', 's-path-shine-6', 's-path-shine-7', 's-path-shine-8', 's-path-shine-9', 's-path-shine-10'];
    const shinePaths = shineIds.map(id => document.getElementById(id)).filter(el => el);

    if (sPath && shinePaths.length > 0) {
        const pathLength = sPath.getTotalLength();
        const shineCycleMs = 20000;
        const shineLength = 150;
        const delayBetweenShines = shineCycleMs / shinePaths.length;

        if (!Number.isFinite(pathLength) || pathLength <= 0) {
            return;
        }

        // Configurar todos os brilhos uma vez
        shinePaths.forEach((shinePath) => {
            shinePath.style.strokeWidth = '8';
            shinePath.style.strokeDasharray = `${shineLength} ${pathLength}`;
            shinePath.style.visibility = 'visible';
            shinePath.style.willChange = 'stroke-dashoffset';
        });

        const startTime = performance.now();
        let lastUpdate = 0;
        const fps = 30; // Limitar a 30 FPS para economizar performance
        const frameInterval = 1000 / fps;

        // UM ÚNICO loop de animação para todos os brilhos com throttle
        function animateAllShines(now) {
            const timeSinceLastUpdate = now - lastUpdate;
            
            if (timeSinceLastUpdate >= frameInterval) {
                lastUpdate = now - (timeSinceLastUpdate % frameInterval);
                const elapsed = now - startTime;
                
                shinePaths.forEach((shinePath, index) => {
                    const delay = delayBetweenShines * index;
                    const cycleElapsed = (elapsed + delay) % shineCycleMs;
                    const progress = cycleElapsed / shineCycleMs;
                    const dashOffset = pathLength * (1 - progress);
                    
                    shinePath.style.strokeDashoffset = dashOffset;
                });
            }

            requestAnimationFrame(animateAllShines);
        }

        requestAnimationFrame(animateAllShines);
    }
});

/* ==================== FULLSCREEN SECTIONS ANIMATION ==================== */
const fullscreenContents = document.querySelectorAll('.fullscreen-content, .fullscreen-image');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        } else {
            entry.target.classList.remove('animated');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px'
});

fullscreenContents.forEach(element => {
    sectionObserver.observe(element);
});