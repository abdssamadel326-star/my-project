const galleryCards = document.querySelectorAll('.gallery-card');
const filterButtons = document.querySelectorAll('.filter-btn');
const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox?.querySelector('img');
const lightboxClose = document.querySelector('.lightbox__close');

if (galleryCards.length) {
  galleryCards.forEach((card) => {
    card.addEventListener('click', () => {
      const image = card.querySelector('img');
      if (lightbox && lightboxImage && image) {
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
        lightbox.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      }
    });
  });
}

if (lightbox && lightboxClose) {
  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeLightbox();
  });
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter || 'all';
    filterButtons.forEach((btn) => btn.classList.toggle('active', btn === button));

    galleryCards.forEach((card) => {
      const category = card.dataset.category || '';
      const shouldShow = filter === 'all' || category === filter;
      card.style.display = shouldShow ? 'block' : 'none';
    });
  });
});
