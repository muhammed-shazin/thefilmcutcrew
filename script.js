// Intro Animation
const intro = document.querySelector('.intro');
const introText = document.querySelector('.intro-text');
let hasScrolled = false;

const introTexts = {
    home: 'THEFILMCUTCREW',
    automotive: 'AUTOMOTIVE',
    wedding: 'WEDDING',
    about: 'ABOUT',
    contact: 'CONTACT'
};

let currentPage = 'home';

function showIntro(pageName) {
    const text = introTexts[pageName];
    introText.innerHTML = '';
    
    text.split('').forEach(char => {
        const span = document.createElement('span');
        span.className = 'letter';
        span.textContent = char;
        introText.appendChild(span);
    });
    
    intro.classList.remove('fade-out');
    hasScrolled = false;
    
    setTimeout(() => {
        intro.classList.add('fade-out');
    }, 2500);
}

window.addEventListener('scroll', () => {
    if (!hasScrolled && window.scrollY > 50) {
        hasScrolled = true;
        intro.classList.add('fade-out');
    }
});

// Page Navigation
const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');

function navigateToPage(pageId) {
    pages.forEach(page => page.classList.remove('active'));
    navLinks.forEach(link => link.classList.remove('active'));
    
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        currentPage = pageId;
        showIntro(pageId);
        window.scrollTo(0, 0);
    }
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === `#${pageId}`) {
            link.classList.add('active');
        }
    });
}

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const pageId = link.getAttribute('href').substring(1);
        navigateToPage(pageId);
    });
});

// Gallery Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const closeBtn = document.querySelector('.close');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let currentGallery = null;
let currentIndex = 0;

document.querySelectorAll('.gallery-item').forEach((item, index) => {
    item.addEventListener('click', () => {
        currentGallery = item.closest('.gallery-grid');
        const items = currentGallery.querySelectorAll('.gallery-item');
        currentIndex = Array.from(items).indexOf(item);
        openLightbox();
    });
});

function openLightbox() {
    if (!currentGallery) return;
    const items = currentGallery.querySelectorAll('.gallery-item');
    const img = items[currentIndex].querySelector('img');
    lightboxImg.src = img.src;
    lightbox.classList.add('active');
}

function closeLightbox() {
    lightbox.classList.remove('active');
}

function showNext() {
    if (!currentGallery) return;
    const items = currentGallery.querySelectorAll('.gallery-item');
    currentIndex = (currentIndex + 1) % items.length;
    openLightbox();
}

function showPrev() {
    if (!currentGallery) return;
    const items = currentGallery.querySelectorAll('.gallery-item');
    currentIndex = (currentIndex - 1 + items.length) % items.length;
    openLightbox();
}

closeBtn.addEventListener('click', closeLightbox);
nextBtn.addEventListener('click', showNext);
prevBtn.addEventListener('click', showPrev);

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
});

// Contact Form
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            service: document.getElementById('service').value,
            message: document.getElementById('message').value
        };
        
        console.log('Form submitted:', formData);
        alert('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
    });
}

// Initialize
showIntro('home');
