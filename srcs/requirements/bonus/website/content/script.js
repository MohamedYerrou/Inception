// Add smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s, transform 0.6s';
    observer.observe(section);
});

// Add click counter for fun
let clickCount = 0;
document.querySelector('header').addEventListener('click', () => {
    clickCount++;
    if (clickCount === 5) {
        alert('You found the easter egg! Welcome to Inception! ');
        clickCount = 0;
    }
});

console.log('%c Inception Project ', 'font-size: 24px; font-weight: bold; color: #667eea;');
console.log('%cBuilt with Docker, secured with TLS, powered by passion!', 'font-size: 14px; color: #764ba2;');
