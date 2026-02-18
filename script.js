// Accordion functionality for FAQ and Professional Background
document.querySelectorAll('.acc-item').forEach(item => {
    item.addEventListener('click', () => {
        // Close other open items (optional, but cleaner)
        // document.querySelectorAll('.acc-item').forEach(i => i.classList.remove('active'));
        
        item.classList.toggle('active');
        const span = item.querySelector('span');
        
        if (item.classList.contains('active')) {
            span.innerText = '−';
        } else {
            span.innerText = '+';
        }
    });
});

// Scroll Reveal Animation
// This adds the "active" class to sections as they enter the screen
const observerOptions = {
    threshold: 0.15 // Trigger when 15% of the section is visible
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
});

// Responsive Button Redirect Logic
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const target = this.getAttribute('href');
        if (target === "#" || target === "") {
            e.preventDefault();
            console.log("Button clicked! Redirecting to placeholder page...");
        }
    });
});