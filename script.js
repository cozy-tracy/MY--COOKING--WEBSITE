document.addEventListener('DOMContentLoaded', function () {
    const currentPath = window.location.pathname.split('/').pop();
    document.querySelectorAll('.navbar a').forEach((link) => {
        const href = link.getAttribute('href');
        if (href === currentPath || (href === 'index.html' && currentPath === '')) {
            link.classList.add('active');
        }
    });

    document.querySelectorAll('.recipe-toggle').forEach((button) => {
        button.addEventListener('click', () => {
            const card = button.closest('.recipe-card');
            card.classList.toggle('open');
            button.textContent = card.classList.contains('open') ? 'Hide recipe' : 'View recipe';
        });
    });

    const contactForm = document.getElementById('contact-form');
    const feedback = document.getElementById('form-feedback');

    if (contactForm && feedback) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            feedback.textContent = 'Thanks for reaching out! I will reply soon with recipe tips and kitchen inspiration.';
            feedback.style.display = 'block';
            contactForm.reset();
        });
    }
});
