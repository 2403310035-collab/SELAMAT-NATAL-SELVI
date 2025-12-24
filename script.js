// Audio Configuration
const backgroundMusic = document.getElementById('background-music');

// State Management
let currentSlide = 1;
const totalSlides = 7;
let recipientName = '';
let typingTimeouts = [];

// DOM Elements
const landingPage = document.getElementById('landing-page');
const mainContent = document.getElementById('main-content');
const startBtn = document.getElementById('start-btn');
const nameInput = document.getElementById('recipient-name');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const pageIndicator = document.getElementById('page-indicator');
const slides = document.querySelectorAll('.slide');

// Typewriter Effect Function
function typeWriter(element, text, speed = 50) {
    element.textContent = '';
    element.style.borderRight = '3px solid #d4af37';
    let i = 0;
    
    // Clear previous timeouts
    typingTimeouts.forEach(timeout => clearTimeout(timeout));
    typingTimeouts = [];
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            const timeout = setTimeout(type, speed);
            typingTimeouts.push(timeout);
        } else {
            // Animation selesai, hilangkan cursor
            setTimeout(() => {
                element.style.borderRight = 'none';
                element.classList.add('typing-complete');
            }, 500);
        }
    }
    
    type();
}

// Start Button Handler
startBtn.addEventListener('click', () => {
    recipientName = nameInput.value.trim();
    
    if (!recipientName) {
        nameInput.style.animation = 'shake 0.5s';
        setTimeout(() => {
            nameInput.style.animation = '';
        }, 500);
        return;
    }

    // Update name displays
    document.getElementById('name-display-1').textContent = recipientName;
    document.getElementById('name-display-2').textContent = recipientName;

    // Play background music
    backgroundMusic.play().catch(error => {
        console.log('Audio autoplay prevented:', error);
        // Jika autoplay diblokir, coba play lagi setelah user interaction
        document.addEventListener('click', function playOnce() {
            backgroundMusic.play();
            document.removeEventListener('click', playOnce);
        });
    });

    // Transition to main content
    landingPage.classList.remove('active');
    setTimeout(() => {
        mainContent.classList.add('active');
        updateNavigation();
        startTypewriterForCurrentSlide();
    }, 300);
});

// Name input enter key handler
nameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        startBtn.click();
    }
});

// Start typewriter effect for current slide
function startTypewriterForCurrentSlide() {
    const currentSlideElement = document.querySelector(`[data-slide="${currentSlide}"]`);
    if (!currentSlideElement) return;
    
    const typewriterElement = currentSlideElement.querySelector('.typewriter-text');
    if (!typewriterElement) return;
    
    const text = typewriterElement.getAttribute('data-text');
    if (text) {
        // Delay sedikit sebelum mulai typing untuk efek yang lebih baik
        setTimeout(() => {
            typeWriter(typewriterElement, text, 30);
        }, 500);
    }
}

// Navigation Functions
function showSlide(slideNumber) {
    slides.forEach(slide => {
        slide.classList.remove('active');
    });

    const targetSlide = document.querySelector(`[data-slide="${slideNumber}"]`);
    if (targetSlide) {
        targetSlide.classList.add('active');
    }

    currentSlide = slideNumber;
    updateNavigation();
    startTypewriterForCurrentSlide();
}

function updateNavigation() {
    pageIndicator.textContent = `${currentSlide} / ${totalSlides}`;
    
    prevBtn.disabled = currentSlide === 1;
    nextBtn.disabled = currentSlide === totalSlides;
}

// Navigation Button Handlers
prevBtn.addEventListener('click', () => {
    if (currentSlide > 1) {
        showSlide(currentSlide - 1);
    }
});

nextBtn.addEventListener('click', () => {
    if (currentSlide < totalSlides) {
        showSlide(currentSlide + 1);
    }
});

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (mainContent.classList.contains('active')) {
        if (e.key === 'ArrowLeft' && currentSlide > 1) {
            showSlide(currentSlide - 1);
        } else if (e.key === 'ArrowRight' && currentSlide < totalSlides) {
            showSlide(currentSlide + 1);
        }
    }
});

// Shake Animation for Input Validation
const shakeAnimation = `
@keyframes shake {
    0%, 100% { transform: translateX(0); }
    10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
    20%, 40%, 60%, 80% { transform: translateX(10px); }
}
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = shakeAnimation;
document.head.appendChild(styleSheet);

// Particle Effect Enhancement
function createFloatingParticles() {
    const particles = document.querySelector('.particles');
    if (!particles) return;

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 5 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = 'rgba(212, 175, 55, 0.6)';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${Math.random() * 10 + 10}s infinite ease-in-out`;
        particle.style.animationDelay = Math.random() * 5 + 's';
        particles.appendChild(particle);
    }
}

// Initialize particles on load
createFloatingParticles();

// Image error handling - tampilkan pesan cantik jika foto tidak ada
document.querySelectorAll('.main-image').forEach((img, index) => {
    img.addEventListener('error', function() {
        // Buat placeholder dengan warna gradient cantik
        const placeholder = document.createElement('div');
        placeholder.style.cssText = `
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            flex-direction: column;
            color: white;
            font-size: 1.2rem;
            text-align: center;
            padding: 20px;
        `;
        placeholder.innerHTML = `
            <div style="font-size: 4rem; margin-bottom: 20px;">📸</div>
            <div style="font-style: italic;">Foto ${index + 1}</div>
            <div style="font-size: 0.9rem; margin-top: 10px; opacity: 0.8;">
                Tambahkan foto di folder images/photo${index + 1}.jpg
            </div>
        `;
        
        this.parentElement.appendChild(placeholder);
        this.style.display = 'none';
    });
    
    // Preload image untuk performa lebih baik
    img.loading = 'lazy';
});

// Console Easter Egg
console.log('%c🎄 The Unspoken Chapter 🎄', 'color: #d4af37; font-size: 20px; font-weight: bold;');
console.log('%cMerry Christmas! 🎅', 'color: #fff; font-size: 14px;');

// Prevent right-click on images
document.addEventListener('contextmenu', (e) => {
    if (e.target.tagName === 'IMG') {
        e.preventDefault();
    }
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 1s ease-in-out';
        document.body.style.opacity = '1';
    }, 100);
});

// Mobile touch swipe support
let touchStartX = 0;
let touchEndX = 0;

mainContent.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

mainContent.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0 && currentSlide < totalSlides) {
            showSlide(currentSlide + 1);
        } else if (diff < 0 && currentSlide > 1) {
            showSlide(currentSlide - 1);
        }
    }
}

// Volume Control (Optional - bisa dihapus jika tidak diperlukan)
backgroundMusic.volume = 0.5; // Set volume 50%

// Cleanup function saat window ditutup
window.addEventListener('beforeunload', () => {
    typingTimeouts.forEach(timeout => clearTimeout(timeout));
    backgroundMusic.pause();
});