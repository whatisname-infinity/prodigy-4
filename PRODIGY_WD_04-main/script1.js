// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu .nav-link');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Active Navigation Link Handler
function updateActiveNav() {
    const currentHash = window.location.hash || '#home';
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentHash) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

window.addEventListener('load', updateActiveNav);
window.addEventListener('hashchange', updateActiveNav);

// Smooth scroll behavior
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
                // Update hash without page reload
                history.pushState(null, null, href);
                updateActiveNav();
            }
        }
    });
});

// Project Filter Logic
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-full-card');

if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            // Filter projects
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'block';
                    // Reset animation
                    card.style.animation = 'none';
                    card.offsetHeight; /* trigger reflow */
                    card.style.animation = 'fadeIn 0.5s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const formMessage = document.getElementById('formMessage'); // Ensure you add this ID to a <p> tag in HTML if missing

        // Validate form
        const validation = validateForm(formData);

        // Create message element if it doesn't exist
        if (!formMessage && contactForm) {
            const msg = document.createElement('p');
            msg.id = 'formMessage';
            msg.className = 'form-message';
            contactForm.appendChild(msg);
        }
        
        const messageDisplay = document.getElementById('formMessage');

        if (!validation.valid) {
            messageDisplay.textContent = validation.error;
            messageDisplay.className = 'form-message error';
            messageDisplay.style.color = 'red';
            return;
        }

        // Simulate form submission
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        setTimeout(() => {
            // Show success message
            messageDisplay.textContent = 'Message sent successfully! Amit will contact you soon.';
            messageDisplay.className = 'form-message success';
            messageDisplay.style.color = 'green';

            // Reset form
            contactForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;

            // Hide message after 5 seconds
            setTimeout(() => {
                messageDisplay.textContent = '';
                messageDisplay.className = 'form-message';
            }, 5000);
        }, 1500);
    });
}

// Form validation helper
const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

const validateForm = (formData) => {
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    // Note: 'terms' checkbox might not be in your new HTML, so we make it optional here
    // If you added it back, uncomment the check below
    // const terms = formData.get('terms'); 

    if (!name || name.trim().length < 2) {
        return { valid: false, error: 'Please enter a valid name.' };
    }

    if (!email || !validateEmail(email)) {
        return { valid: false, error: 'Please enter a valid email address.' };
    }

    if (!message || message.trim().length < 5) {
        return { valid: false, error: 'Message must be at least 5 characters long.' };
    }

    return { valid: true };
};

// Intersection Observer for fade-in animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, observerOptions);

// Observe skill cards and project cards
document.querySelectorAll('.skill-card, .project-card, .project-full-card').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
});

// Scroll to top button (Dynamic Creation)
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollToTopBtn.className = 'scroll-to-top';
// You can move these styles to your style.css class .scroll-to-top
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: #007bff; /* Standard Blue */
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    font-size: 1.2rem;
    display: none;
    align-items: center;
    justify-content: center;
    z-index: 999;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
`;

document.body.appendChild(scrollToTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.display = 'flex';
    } else {
        scrollToTopBtn.style.display = 'none';
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Timeline Animation
const timelineItems = document.querySelectorAll('.timeline-item');
const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateX(0)';
        }
    });
}, observerOptions);

timelineItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = index % 2 === 0 ? 'translateX(-30px)' : 'translateX(30px)';
    item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    timelineObserver.observe(item);
});

// --- UPDATED STATS COUNTER ---
// This version correctly handles "10+" vs "100%"
const statBoxes = document.querySelectorAll('.stat-box h3');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            const element = entry.target;
            const originalText = element.textContent;
            
            // Extract the number (e.g., "100")
            const numericValue = parseInt(originalText);
            
            // Extract the suffix (e.g., "%" or "+")
            // Removes digits and keeps the rest
            const suffix = originalText.replace(/[0-9]/g, '').trim(); 

            if (!isNaN(numericValue)) {
                let currentValue = 0;
                // Adjust speed based on value size
                const duration = 2000; // 2 seconds
                const steps = 60; 
                const increment = numericValue / steps;
                const intervalTime = duration / steps;

                const counter = setInterval(() => {
                    currentValue += increment;
                    
                    if (currentValue >= numericValue) {
                        element.textContent = originalText; // Snap to exact original text
                        clearInterval(counter);
                        element.classList.add('counted');
                    } else {
                        // Dynamically append the correct suffix (+ or %)
                        element.textContent = Math.floor(currentValue) + suffix;
                    }
                }, intervalTime);
            }
        }
    });
}, observerOptions);

statBoxes.forEach(box => {
    statsObserver.observe(box);
});

// Navbar Shadow on Scroll
const navbar = document.querySelector('.navbar');
if(navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });
}