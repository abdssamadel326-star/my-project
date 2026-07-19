const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const themeToggle = document.querySelector('.theme-toggle');

if (themeToggle) {
  const applyTheme = (isDark) => {
    document.body.classList.toggle('dark', isDark);
    const icon = themeToggle.querySelector('.theme-toggle__icon');
    if (icon) {
      icon.textContent = isDark ? '🌙' : '☀️';
    }
  };

  applyTheme(prefersDark);
  themeToggle.addEventListener('click', () => {
    const isDark = !document.body.classList.contains('dark');
    applyTheme(isDark);
  });
}

const lazyImages = document.querySelectorAll('img[data-src]');
const imageObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        imageObserver.unobserve(img);
      }
    });
  },
  { rootMargin: '200px 0px' }
);

lazyImages.forEach((img) => imageObserver.observe(img));
