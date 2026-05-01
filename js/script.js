document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navActions = document.querySelector('.nav-actions');
    
    if(mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            const isExpanded = navLinks.style.display === 'flex';
            if (isExpanded) {
                navLinks.style.display = 'none';
                navActions.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '80px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.backgroundColor = '#ffffff';
                navLinks.style.padding = '20px';
                navLinks.style.boxShadow = '0 10px 10px rgba(0,0,0,0.05)';
                navLinks.style.gap = '20px';
                
                navActions.style.display = 'flex';
                navActions.style.flexDirection = 'column';
                navActions.style.position = 'absolute';
                navActions.style.top = '300px';
                navActions.style.left = '0';
                navActions.style.width = '100%';
                navActions.style.backgroundColor = '#ffffff';
                navActions.style.padding = '20px';
                navActions.style.paddingBottom = '30px';
                navActions.style.boxShadow = '0 10px 10px rgba(0,0,0,0.05)';
            }
        });
    }

    // 2. Sticky Header
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
            } else {
                header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
            }
        });
    }

    // 3. FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems) {
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            if(question) {
                question.addEventListener('click', () => {
                    const isActive = item.classList.contains('active');
                    
                    // Close all items
                    faqItems.forEach(faq => faq.classList.remove('active'));
                    
                    // Open clicked item if it wasn't active
                    if (!isActive) {
                        item.classList.add('active');
                    }
                });
            }
        });
    }

    // 4. Stats Counter Animation
    const stats = document.querySelectorAll('.stat-num');
    let hasAnimated = false;
    
    const animateStats = () => {
        stats.forEach(stat => {
            const target = +stat.getAttribute('data-target');
            if(!target) return;
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps
            
            let current = 0;
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    stat.innerText = Math.ceil(current).toLocaleString();
                    requestAnimationFrame(updateCounter);
                } else {
                    stat.innerText = target.toLocaleString() + (stat.getAttribute('data-suffix') || '');
                }
            };
            updateCounter();
        });
    };

    // Trigger counters on scroll
    const statsContainer = document.querySelector('.stats-container');
    if (statsContainer) {
        window.addEventListener('scroll', () => {
            const rect = statsContainer.getBoundingClientRect();
            if (rect.top < window.innerHeight && !hasAnimated) {
                hasAnimated = true;
                animateStats();
            }
        });
        
        // Initial check in case it's already in view
        const rect = statsContainer.getBoundingClientRect();
        if (rect.top < window.innerHeight && !hasAnimated) {
            hasAnimated = true;
            animateStats();
        }
    }
});
