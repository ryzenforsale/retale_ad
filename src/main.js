// ===== Book Data =====
const bookImages = ['/images/book1.jpg', '/images/book2.jpg', '/images/book3.jpg', '/images/book4.jpg'];

const bookTitles = [
  'Ugly Love', 'The Indian Stock Market Simplified', 'The Indian Stock Market Guide', 'The Love Hypothesis',
  'It Ends with Us', 'Atomic Habits', 'The Psychology of Money', 'Ikigai',
  'Rich Dad Poor Dad', 'The Alchemist', 'Sapiens', 'Thinking, Fast and Slow',
  'The Subtle Art of Not Giving a F*ck', 'Deep Work', 'The 5 AM Club', 'Verity'
];

const authors = [
  'Colleen Hoover', 'Pankaj Ladha', 'Pankaj Ladha', 'Ali Hazelwood',
  'Colleen Hoover', 'James Clear', 'Morgan Housel', 'Héctor García',
  'Robert Kiyosaki', 'Paulo Coelho', 'Yuval Noah Harari', 'Daniel Kahneman',
  'Mark Manson', 'Cal Newport', 'Robin Sharma', 'Colleen Hoover'
];

const genres = ['Romance', 'Finance', 'Finance', 'Romance', 'Fiction', 'Self-Help', 'Finance', 'Self-Help',
  'Finance', 'Fiction', 'Non-Fiction', 'Psychology', 'Self-Help', 'Productivity', 'Self-Help', 'Thriller'];

function generateBookCards(trackId, count = 8, startOffset = 0) {
  const track = document.getElementById(trackId);
  if (!track) return;
  
  for (let i = 0; i < count; i++) {
    const idx = (i + startOffset) % bookTitles.length;
    const imgIdx = idx % bookImages.length;
    const originalPrice = Math.floor(Math.random() * 400) + 200;
    const discount = [20, 25, 30, 35, 40, 45, 50][Math.floor(Math.random() * 7)];
    const rentPrice = Math.floor(originalPrice * (1 - discount / 100));
    const rating = (3.5 + Math.random() * 1.5).toFixed(1);
    const fullStars = Math.floor(rating);
    const halfStar = rating - fullStars >= 0.5;
    
    const card = document.createElement('div');
    card.className = 'book-card reveal';
    card.innerHTML = `
      <div class="book-card-img">
        <img src="${bookImages[imgIdx]}" alt="${bookTitles[idx]}" loading="lazy" />
        <span class="book-card-discount">${discount}% OFF</span>
        <div class="book-card-actions">
          <button title="Add to Wishlist"><i class="far fa-heart"></i></button>
          <button title="Quick View"><i class="far fa-eye"></i></button>
        </div>
      </div>
      <div class="book-card-body">
        <div class="book-card-rating">
          ${Array(5).fill('').map((_, si) => {
            if (si < fullStars) return '<i class="fas fa-star"></i>';
            if (si === fullStars && halfStar) return '<i class="fas fa-star-half-alt"></i>';
            return '<i class="fas fa-star empty"></i>';
          }).join('')}
          <span>(${rating})</span>
        </div>
        <h3 class="book-card-title">${bookTitles[idx]}</h3>
        <p class="book-card-author">${authors[idx]}</p>
        <div class="book-card-pricing">
          <span class="book-card-rent">₹${rentPrice}</span>
          <span class="book-card-original">₹${originalPrice}</span>
        </div>
        <span class="book-card-type">${genres[idx]}</span>
        <button class="book-card-add"><i class="fas fa-shopping-bag"></i> Rent Now</button>
      </div>
    `;
    track.appendChild(card);
  }
}

// ===== Hero Carousel =====
function initHeroCarousel() {
  const track = document.getElementById('carousel-track');
  const dots = document.querySelectorAll('.dot');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  let currentSlide = 0;
  const totalSlides = 3;
  let autoplayInterval;

  function goToSlide(index) {
    currentSlide = index;
    if (currentSlide < 0) currentSlide = totalSlides - 1;
    if (currentSlide >= totalSlides) currentSlide = 0;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlide);
    });
  }

  function startAutoplay() {
    autoplayInterval = setInterval(() => goToSlide(currentSlide + 1), 5000);
  }

  function resetAutoplay() {
    clearInterval(autoplayInterval);
    startAutoplay();
  }

  prevBtn.addEventListener('click', () => { goToSlide(currentSlide - 1); resetAutoplay(); });
  nextBtn.addEventListener('click', () => { goToSlide(currentSlide + 1); resetAutoplay(); });
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      goToSlide(parseInt(dot.dataset.slide));
      resetAutoplay();
    });
  });

  // Touch/swipe support
  let startX = 0;
  const carousel = document.getElementById('hero-carousel');
  carousel.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  carousel.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      goToSlide(diff > 0 ? currentSlide + 1 : currentSlide - 1);
      resetAutoplay();
    }
  });

  startAutoplay();
}

// ===== Book Track Scroll Buttons =====
function initScrollButtons() {
  document.querySelectorAll('.scroll-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.target;
      const track = document.getElementById(targetId);
      if (!track) return;
      const scrollAmount = 440;
      if (btn.classList.contains('scroll-left')) {
        track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    });
  });
}

// ===== Back to Top =====
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== Sticky Header Shadow =====
function initStickyHeader() {
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
    } else {
      header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.06)';
    }
  });
}

// ===== Scroll Reveal =====
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  
  // Also reveal sections
  document.querySelectorAll('.book-section, .promo-banner, .how-it-works, .blog-section, .newsletter').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

// ===== Wishlist Heart Toggle =====
function initWishlistToggle() {
  document.addEventListener('click', (e) => {
    const heartBtn = e.target.closest('.book-card-actions button[title="Add to Wishlist"]');
    if (heartBtn) {
      const icon = heartBtn.querySelector('i');
      icon.classList.toggle('far');
      icon.classList.toggle('fas');
      icon.style.color = icon.classList.contains('fas') ? '#e74c8b' : '';
      
      // Add pulse animation
      heartBtn.style.transform = 'scale(1.3)';
      setTimeout(() => { heartBtn.style.transform = 'scale(1)'; }, 200);
    }
  });
}

// ===== Newsletter Form =====
function initNewsletter() {
  const form = document.getElementById('newsletter-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletter-email');
    const btn = document.getElementById('newsletter-submit');
    btn.textContent = '✓ Subscribed!';
    btn.style.background = '#27ae60';
    email.value = '';
    setTimeout(() => {
      btn.textContent = 'Subscribe';
      btn.style.background = '';
    }, 3000);
  });
}

// ===== Search Focus Animation =====
function initSearchAnimation() {
  const searchBar = document.getElementById('search-bar');
  const searchInput = document.getElementById('search-input');
  
  searchInput.addEventListener('focus', () => {
    searchBar.style.borderColor = 'var(--primary)';
  });
  searchInput.addEventListener('blur', () => {
    searchBar.style.borderColor = 'var(--primary-light)';
  });
}

// ===== Initialize Everything =====
document.addEventListener('DOMContentLoaded', () => {
  // Generate book sections
  const sections = [
    { track: 'trending-track', count: 10, offset: 0 },
    { track: 'bestseller-track', count: 10, offset: 3 },
    { track: 'newarrivals-track', count: 10, offset: 6 },
    { track: 'intl-track', count: 10, offset: 9 },
    { track: 'award-track', count: 10, offset: 12 },
    { track: 'sale50-track', count: 10, offset: 2 },
    { track: 'boxsets-track', count: 10, offset: 5 },
    { track: 'topbooks-track', count: 10, offset: 8 },
  ];

  sections.forEach(s => generateBookCards(s.track, s.count, s.offset));

  // Init features
  initHeroCarousel();
  initScrollButtons();
  initBackToTop();
  initStickyHeader();
  initWishlistToggle();
  initNewsletter();
  initSearchAnimation();

  // Init scroll reveal after a small delay to let cards render
  requestAnimationFrame(() => {
    initScrollReveal();
  });
});
