
document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const progressBar = document.getElementById('progressBar');
    const slideIndicator = document.getElementById('slideIndicator');

    let currentSlide = 0;
    const totalSlides = slides.length;

    // Initialize
    updateUI();

    // Event Listeners
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'Space') nextSlide();
        if (e.key === 'ArrowLeft') prevSlide();
    });

    function nextSlide() {
        if (currentSlide < totalSlides - 1) {
            currentSlide++;
            updateUI();
        }
    }

    function prevSlide() {
        if (currentSlide > 0) {
            currentSlide--;
            updateUI();
        }
    }

    function updateUI() {
        // Update Slides
        slides.forEach((slide, index) => {
            if (index === currentSlide) {
                slide.classList.add('active');
                // Re-trigger animations
                resetAnimations(slide);
            } else {
                slide.classList.remove('active');
            }
        });

        // Update Progress
        const progress = ((currentSlide + 1) / totalSlides) * 100;
        progressBar.style.width = `${progress}%`;

        // Update Indicator
        slideIndicator.textContent = `${currentSlide + 1} / ${totalSlides}`;

        // Button States
        prevBtn.style.opacity = currentSlide === 0 ? '0.5' : '1';
        nextBtn.style.opacity = currentSlide === totalSlides - 1 ? '0.5' : '1';
    }

    function resetAnimations(slideElement) {
        // Hack to restart CSS animations
        const animatedElements = slideElement.querySelectorAll('.animate-up, .animate-left, .animate-right');
        animatedElements.forEach(el => {
            el.style.animation = 'none';
            el.offsetHeight; /* trigger reflow */
            el.style.animation = null;
        });
    }
});
