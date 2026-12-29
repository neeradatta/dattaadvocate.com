const track = document.getElementById('track');
const dots = document.querySelectorAll('.dot');
let currentIndex = 0;

function goToSlide(index) {
    currentIndex = index;
    const offset = index * -100;
    // Accounting for gap in calculation
    track.style.transform = `translateX(calc(${offset}% - ${index * 20}px))`;

    dots.forEach(dot => dot.classList.remove('active'));
    dots[index].classList.add('active');
}

// Moves back and forth between the slides
function changeSlide(direction) {
    const dots = document.querySelectorAll('#controls .dot');
    const currentIndex = Array.from(dots).findIndex(dot =>
        dot.classList.contains('active')
    );

    const nextIndex = (currentIndex + direction + dots.length) % dots.length;

    goToSlide(nextIndex);
}

// Optional: Auto-play
setInterval(() => {
    currentIndex = (currentIndex + 1) % dots.length;
    goToSlide(currentIndex);
}, 5000);