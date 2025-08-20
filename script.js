// Smooth scrolling
function scrollToForm() {
    document.getElementById('contact').scrollIntoView({
        behavior: 'smooth'
    });
}

// Form submission functions
function submitQuickForm(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    // Create email content
    const emailSubject = 'Quick Inquiry - Ireo Corridors';
    const emailBody = `
New Quick Inquiry for Ireo Corridors:

Name: ${data.name}
Phone: ${data.phone}
Email: ${data.email}
Inquiry Type: Quick Callback Request
Date: ${new Date().toLocaleDateString()}
Time: ${new Date().toLocaleTimeString()}

Please contact this lead immediately.
    `.trim();
    
    // Send email
    sendEmail(emailSubject, emailBody);
    
    // Show success message
    showSuccessMessage('Thank you! We will call you within 15 minutes.');
    
    // Reset form
    event.target.reset();
}

function submitMainForm(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    // Create email content
    const emailSubject = 'Detailed Inquiry - Ireo Corridors';
    const emailBody = `
New Detailed Inquiry for Ireo Corridors:

Personal Information:
- Name: ${data.name}
- Email: ${data.email}
- Phone: ${data.phone}

Property Requirements:
- Budget Range: ${data.budget}
- Purchase Timeline: ${data.timeline || 'Not specified'}
- Additional Requirements: ${data.message || 'None specified'}

Lead Source: Landing Page Contact Form
Date: ${new Date().toLocaleDateString()}
Time: ${new Date().toLocaleTimeString()}

Please follow up with this lead promptly.
    `.trim();
    
    // Send email
    sendEmail(emailSubject, emailBody);
    
    // Show success message
    showSuccessMessage('Thank you for your inquiry! We will contact you within 24 hours with complete project details.');
    
    // Reset form
    event.target.reset();
}

function sendEmail(subject, body) {
    // Create mailto link
    const mailtoLink = `mailto:sinhaanup65@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Try to open email client
    window.location.href = mailtoLink;
    
    // Fallback: You can also integrate with email services like EmailJS
    // This is a basic implementation - for production, consider using EmailJS or similar service
}

function showSuccessMessage(message) {
    // Create and show success notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #2c5530;
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.5rem;">
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
    // Remove notification after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

// Call now function
function callNow() {
    // You can replace this with actual phone number
    window.location.href = 'tel:+919999999999'; // Replace with actual number
}

// WhatsApp function
function openWhatsApp() {
    const message = `Hi! I'm interested in Ireo Corridors project at Sector 67A, Golf Course Extension Road, Gurgaon. Please share more details.`;
    const whatsappUrl = `https://wa.me/919999999999?text=${encodeURIComponent(message)}`; // Replace with actual WhatsApp number
    window.open(whatsappUrl, '_blank');
}

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Add mobile menu styles
    const mobileStyles = document.createElement('style');
    mobileStyles.textContent = `
        @media (max-width: 768px) {
            .nav-menu {
                position: absolute;
                top: 100%;
                left: 0;
                width: 100%;
                background: white;
                flex-direction: column;
                padding: 1rem;
                box-shadow: 0 4px 20px rgba(0,0,0,0.1);
                transform: translateY(-100%);
                opacity: 0;
                transition: all 0.3s ease;
                pointer-events: none;
            }
            
            .nav-menu.active {
                transform: translateY(0);
                opacity: 1;
                pointer-events: auto;
            }
        }
    `;
    document.head.appendChild(mobileStyles);
});

// Smooth scrolling for navigation links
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

// Add scroll effects
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// Form validation
document.querySelectorAll('input[type="tel"]').forEach(input => {
    input.addEventListener('input', function() {
        // Remove non-numeric characters
        this.value = this.value.replace(/[^0-9]/g, '');
        
        // Limit to 10 digits
        if (this.value.length > 10) {
            this.value = this.value.slice(0, 10);
        }
    });
});

// Email validation
document.querySelectorAll('input[type="email"]').forEach(input => {
    input.addEventListener('blur', function() {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (this.value && !emailRegex.test(this.value)) {
            this.style.borderColor = '#e74c3c';
            this.title = 'Please enter a valid email address';
        } else {
            this.style.borderColor = '#eee';
            this.title = '';
        }
    });
});

// Auto-focus on form fields
document.addEventListener('DOMContentLoaded', function() {
    // Add focus effects to form fields
    document.querySelectorAll('input, select, textarea').forEach(field => {
        field.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
        });
        
        field.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });
});

// Lazy loading for images (if you add images later)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}
