// Reveal on scroll
const elements = document.querySelectorAll('.fade-in, .hover-up');

function checkFade() {
    const trigger = window.innerHeight * 0.85;

    elements.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < trigger) el.classList.add('show');
    });
}

window.addEventListener('scroll', checkFade);
window.addEventListener('load', checkFade);
