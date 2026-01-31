const reveal = () => {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 100) {
            el.classList.add('active');
        }
    });
};

window.addEventListener('scroll', reveal);
window.addEventListener('load', reveal);


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});


const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Заявка принята! Инструктор свяжется с вами в ближайшее время.');
        contactForm.reset(); 
    });
}


const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.lightbox-close');
const prevBtn = document.querySelector('.left');
const nextBtn = document.querySelector('.right');

let currentIndex = 0; 

function showImage(index) {
    currentIndex = index;
    const src = galleryItems[currentIndex].src;
    lightboxImg.src = src;
    lightbox.style.display = 'flex';
}

galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        showImage(index);
    });
});

function closeLightbox() {
    lightbox.style.display = 'none';
    lightboxImg.src = "";
}

closeBtn.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
        closeLightbox();
    }
});

nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    let nextIndex = (currentIndex + 1) % galleryItems.length;
    showImage(nextIndex);
});

prevBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    let prevIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
    showImage(prevIndex);
});

document.addEventListener('keydown', (e) => {
    if (lightbox.style.display === 'flex') {
        if (e.key === 'ArrowRight') nextBtn.click();
        if (e.key === 'ArrowLeft') prevBtn.click();
        if (e.key === 'Escape') closeLightbox();
    }
});