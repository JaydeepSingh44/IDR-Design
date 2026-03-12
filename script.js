document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Navigation ---
    const toggleButton = document.getElementById('mobile-toggle');
    const navList = document.getElementById('nav-list');
    const navLinks = document.querySelectorAll('nav a');
    const body = document.body;

    // Toggle Menu
    toggleButton.addEventListener('click', () => {
        const isActive = navList.classList.toggle('active');
        toggleButton.classList.toggle('active');
        toggleButton.setAttribute('aria-expanded', isActive);
        
        // Prevent scrolling when menu is open
        if (isActive) {
            body.style.overflow = 'hidden';
        } else {
            body.style.overflow = '';
        }
    });

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navList.classList.contains('active')) {
                navList.classList.remove('active');
                toggleButton.classList.remove('active');
                toggleButton.setAttribute('aria-expanded', 'false');
                body.style.overflow = '';
            }
        });
    });

    // Close menu on resize if desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            navList.classList.remove('active');
            toggleButton.classList.remove('active');
            body.style.overflow = '';
        }
    });

    // --- Scroll Animations (Intersection Observer) ---
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Stop observing once revealed
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15, // Trigger when 15% of element is visible
        rootMargin: "0px 0px -50px 0px" // Offset slightly
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // --- Form Handling ---
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const btn = this.querySelector('button');
            const originalText = btn.textContent;
            
            // Simulate loading state
            btn.textContent = 'Sending...';
            btn.style.opacity = '0.7';
            btn.disabled = true;

            setTimeout(() => {
                alert('Thank you for registering your interest. The IDR team will be in touch shortly.');
                contactForm.reset();
                
                // Reset button
                btn.textContent = originalText;
                btn.style.opacity = '1';
                btn.disabled = false;
            }, 800);
        });
    }
});