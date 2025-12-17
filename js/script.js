// ===============================
// CATEGORY PILLS INTERACTION & FILTERING
// ===============================
const pills = document.querySelectorAll('.pill');
const productCards = document.querySelectorAll('.product-card');

pills.forEach(pill => {
  pill.addEventListener('click', () => {
    pills.forEach(p => p.classList.remove('active'));
    pill.classList.add('active');

    const category = pill.textContent.trim().toLowerCase();

    // Filter products by category
    productCards.forEach(card => {
      const title = card.querySelector('.product-title').textContent.toLowerCase();
      if (category === 'rings' && title.includes('ring')) {
        card.style.display = 'block';
      } else if (category === 'earrings' && title.includes('earring')) {
        card.style.display = 'block';
      } else if (category === 'pendants' && title.includes('pendant')) {
        card.style.display = 'block';
      } else if (category === 'bracelets' && title.includes('bracelet')) {
        card.style.display = 'block';
      } else if (category === 'bangles' && title.includes('bangle')) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// ===============================
// HERO BUTTON SMOOTH SCROLL
// ===============================
const heroBtn = document.querySelector('.hero-btn');
const productsSection = document.querySelector('.products-section');

heroBtn.addEventListener('click', (e) => {
  e.preventDefault();
  productsSection.scrollIntoView({ behavior: 'smooth' });
});

// ===============================
// RECENTLY VIEWED HORIZONTAL SCROLL (MOBILE)
// ===============================
const recContainer = document.querySelector('.rec-container');

if (recContainer) {
  recContainer.addEventListener('wheel', (e) => {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      recContainer.scrollLeft += e.deltaY;
    }
  });
}

// ===============================
// TESTIMONIALS BUTTON SCROLL
// ===============================
const reviewBtn = document.querySelector('.testimonial-btn');

reviewBtn.addEventListener('click', (e) => {
  e.preventDefault();
  document.querySelector('.site-footer').scrollIntoView({ behavior: 'smooth' });
});

// ===============================
// PRODUCT COLOR DOTS INTERACTION
// ===============================
const colorDots = document.querySelectorAll('.color-dots .dot');

colorDots.forEach(dot => {
  dot.addEventListener('click', () => {
    const parentCard = dot.closest('.product-card');
    const productTitle = parentCard.querySelector('.product-title').textContent;
    const selectedColor = dot.classList.contains('gold') ? 'Gold' : 'Silver';
    alert(`You selected ${selectedColor} for "${productTitle}"`);
  });
});

// ===============================
// GIFT CARD HOVER EFFECT
// ===============================
const giftCards = document.querySelectorAll('.gift-card button');

giftCards.forEach(button => {
  button.addEventListener('mouseenter', () => {
    button.style.backgroundColor = '#1f4f46';
    button.style.color = '#fff';
    button.style.transition = 'all 0.3s ease';
  });

  button.addEventListener('mouseleave', () => {
    button.style.backgroundColor = '';
    button.style.color = '';
  });
});

// ===============================
// DUAL PROMO HOVER EFFECTS
// ===============================
const promoCards = document.querySelectorAll('.promo-card');

promoCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'scale(1.03)';
    card.style.transition = 'all 0.3s ease';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ===============================
// MOBILE MENU TOGGLE (OPTIONAL)
// ===============================
const nav = document.querySelector('.main-nav ul');
const hamburger = document.createElement('div');
hamburger.classList.add('hamburger');
hamburger.innerHTML = '<i class="fa-solid fa-bars"></i>';
document.querySelector('.header-main-content').appendChild(hamburger);

hamburger.addEventListener('click', () => {
  nav.classList.toggle('active');
});

// Add CSS for mobile menu toggle dynamically
const style = document.createElement('style');
style.innerHTML = `
  .main-nav ul.active {
    flex-direction: column;
    position: absolute;
    top: 72px;
    left: 0;
    width: 100%;
    background-color: #f1e2d6;
    padding: 10px 0;
    display: flex !important;
    gap: 0 !important;
  }
  .main-nav ul.active li {
    margin: 10px 0;
    text-align: center;
  }
  .hamburger {
    display: none;
    cursor: pointer;
    font-size: 22px;
    color: #222;
  }
  @media(max-width: 768px){
    .hamburger {
      display: block;
    }
    .main-nav ul {
      display: none;
    }
  }
`;
document.head.appendChild(style);
