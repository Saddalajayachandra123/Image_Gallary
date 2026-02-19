const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const closeBtn = document.querySelector('.close');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

let currentIndex = 0;
let visibleItems = [];

// Filter functionality
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        visibleItems = [];
        galleryItems.forEach((item, index) => {
            const category = item.dataset.category;
            
            if (filter === 'all' || category === filter) {
                item.classList.remove('hide');
                item.classList.add('show');
                visibleItems.push(index);
            } else {
                item.classList.remove('show');
                item.classList.add('hide');
            }
        });
    });
});

// Initialize visible items
galleryItems.forEach((item, index) => {
    visibleItems.push(index);
});

// Lightbox functionality
galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        openLightbox(index);
    });
});

function openLightbox(index) {
    currentIndex = index;
    const item = galleryItems[currentIndex];
    const img = item.querySelector('img');
    const caption = item.querySelector('h3').textContent;
    
    lightboxImg.src = img.src;
    lightboxCaption.textContent = caption;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function showNext() {
    do {
        currentIndex = (currentIndex + 1) % galleryItems.length;
    } while (!visibleItems.includes(currentIndex));
    
    const item = galleryItems[currentIndex];
    const img = item.querySelector('img');
    const caption = item.querySelector('h3').textContent;
    
    lightboxImg.src = img.src;
    lightboxCaption.textContent = caption;
}

function showPrev() {
    do {
        currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
    } while (!visibleItems.includes(currentIndex));
    
    const item = galleryItems[currentIndex];
    const img = item.querySelector('img');
    const caption = item.querySelector('h3').textContent;
    
    lightboxImg.src = img.src;
    lightboxCaption.textContent = caption;
}

closeBtn.addEventListener('click', closeLightbox);
prevBtn.addEventListener('click', showPrev);
nextBtn.addEventListener('click', showNext);

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('active')) {
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowRight') {
            showNext();
        } else if (e.key === 'ArrowLeft') {
            showPrev();
        }
    }
});
