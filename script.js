/* ====================================================
   THE CASA BASICS — JAVASCRIPT
   Cart, Wishlist, Filters, Slider, Dark Mode, Animations
   ==================================================== */

// ===== PRODUCT DATA =====
const products = [
  { id:1,  name:"Rose Gold Cookware Set",      price:89.99,  originalPrice:129.99, category:"cookware",    tag:"bestseller", rating:5, reviews:324, image:"https://images.unsplash.com/photo-1584990347449-a6526a7abd8e?w=400&h=400&fit=crop" },
  { id:2,  name:"Airtight Storage Jars (Set of 6)", price:34.99, originalPrice:49.99, category:"storage",    tag:"bestseller", rating:5, reviews:218, image:"https://images.unsplash.com/photo-1631125915902-d8abe9225ff2?w=400&h=400&fit=crop" },
  { id:3,  name:"Porcelain Dinner Set",        price:74.99,  originalPrice:99.99,  category:"dinnerware",  tag:"new",        rating:4.5, reviews:156, image:"https://images.unsplash.com/photo-1603199506016-5d54ebfb0053?w=400&h=400&fit=crop" },
  { id:4,  name:"Silicone Utensil Set",        price:24.99,  originalPrice:39.99,  category:"tools",       tag:"bestseller", rating:5, reviews:412, image:"https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?w=400&h=400&fit=crop" },
  { id:5,  name:"Oil-Free Air Fryer",          price:119.99, originalPrice:179.99, category:"appliances",  tag:"new",        rating:5, reviews:89,  image:"https://images.unsplash.com/photo-1585237672814-8922cbc27cb7?w=400&h=400&fit=crop" },
  { id:6,  name:"Eco Cleaning Spray Kit",      price:18.99,  originalPrice:null,   category:"cleaning",    tag:"new",        rating:4, reviews:67,  image:"https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=400&fit=crop" },
  { id:7,  name:"Bamboo Drawer Organizer",     price:29.99,  originalPrice:42.99,  category:"organizers",  tag:"bestseller", rating:4.5, reviews:195, image:"https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=400&h=400&fit=crop" },
  { id:8,  name:"Ceramic Non-Stick Pan",       price:44.99,  originalPrice:64.99,  category:"cookware",    tag:"new",        rating:4.5, reviews:278, image:"https://images.unsplash.com/photo-1574269923091-1784daecf06a?w=400&h=400&fit=crop" },
  { id:9,  name:"Glass Food Containers (8pc)", price:42.99,  originalPrice:59.99,  category:"storage",     tag:"bestseller", rating:5, reviews:301, image:"https://images.unsplash.com/photo-1610725463378-20f030bced63?w=400&h=400&fit=crop" },
  { id:10, name:"Gold Accent Mug Set",         price:32.99,  originalPrice:null,   category:"dinnerware",  tag:"new",        rating:4, reviews:143, image:"https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=400&fit=crop" },
  { id:11, name:"Electric Hand Mixer",         price:54.99,  originalPrice:79.99,  category:"appliances",  tag:"bestseller", rating:4.5, reviews:187, image:"https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=400&h=400&fit=crop" },
  { id:12, name:"Spice Rack Organizer",        price:27.99,  originalPrice:38.99,  category:"organizers",  tag:"new",        rating:4.5, reviews:164, image:"https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=400&fit=crop" },
];

// ===== STATE =====
let cart = [];
let wishlist = [];
let currentFilters = { category: 'all', price: 'all', tag: 'all' };

// ===== DOM REFS =====
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ===== LOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    $('#loader').classList.add('hidden');
  }, 1200);
});

// ===== NAVBAR =====
const navbar = $('#navbar');
const hamburger = $('#hamburger');
const navLinks = $('#navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  const backBtn = $('#backToTop');
  backBtn.classList.toggle('visible', window.scrollY > 400);
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('active');
});

// Close mobile nav on link click
$$('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
  });
});

// ===== DARK / LIGHT TOGGLE =====
const themeToggle = $('#themeToggle');
const savedTheme = localStorage.getItem('casa-theme');
if (savedTheme === 'dark') {
  document.body.classList.add('dark');
  themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
  localStorage.setItem('casa-theme', isDark ? 'dark' : 'light');
});

// ===== HERO SLIDER =====
const heroSlides = $$('.hero-slide');
const sliderDotsContainer = $('#sliderDots');
let heroIndex = 0;

heroSlides.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.classList.add('dot');
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => goToSlide(i));
  sliderDotsContainer.appendChild(dot);
});

function goToSlide(index) {
  heroSlides.forEach(s => s.classList.remove('active'));
  $$('.slider-dots .dot').forEach(d => d.classList.remove('active'));
  heroIndex = index;
  heroSlides[heroIndex].classList.add('active');
  $$('.slider-dots .dot')[heroIndex].classList.add('active');
}

setInterval(() => {
  goToSlide((heroIndex + 1) % heroSlides.length);
}, 4000);

// ===== PRODUCTS RENDERING =====
const productsGrid = $('#productsGrid');

function renderProducts() {
  const filtered = products.filter(p => {
    const catMatch = currentFilters.category === 'all' || p.category === currentFilters.category;
    const tagMatch = currentFilters.tag === 'all' || p.tag === currentFilters.tag;
    let priceMatch = true;
    if (currentFilters.price !== 'all') {
      const [min, max] = currentFilters.price.split('-').map(Number);
      priceMatch = p.price >= min && p.price <= max;
    }
    return catMatch && tagMatch && priceMatch;
  });

  if (filtered.length === 0) {
    productsGrid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--gray);padding:40px 0;">No products found matching your filters.</p>';
    return;
  }

  productsGrid.innerHTML = filtered.map((p, i) => {
    const inCart = cart.find(c => c.id === p.id);
    const inWish = wishlist.includes(p.id);
    const stars = renderStars(p.rating);
    const badgeClass = p.tag === 'bestseller' ? 'badge-bestseller' : 'badge-new';
    const badgeText = p.tag === 'bestseller' ? 'Best Seller' : 'New';

    return `
      <div class="product-card" style="animation-delay:${i * 0.08}s">
        <div class="product-img">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
          <span class="product-badge ${badgeClass}">${badgeText}</span>
          <button class="product-wishlist ${inWish ? 'active' : ''}" data-id="${p.id}" aria-label="Add to wishlist">
            <i class="fas fa-heart"></i>
          </button>
        </div>
        <div class="product-info">
          <h3>${p.name}</h3>
          <p class="product-price">
            $${p.price.toFixed(2)}
            ${p.originalPrice ? `<span class="product-original-price">$${p.originalPrice.toFixed(2)}</span>` : ''}
          </p>
          <div class="product-rating">${stars}<span>(${p.reviews})</span></div>
          <button class="product-add-btn ${inCart ? 'added' : ''}" data-id="${p.id}">
            <i class="fas ${inCart ? 'fa-check' : 'fa-shopping-bag'}"></i>
            ${inCart ? 'Added' : 'Add to Cart'}
          </button>
        </div>
      </div>`;
  }).join('');

  // Attach events
  $$('.product-add-btn').forEach(btn => btn.addEventListener('click', () => addToCart(+btn.dataset.id)));
  $$('.product-wishlist').forEach(btn => btn.addEventListener('click', () => toggleWishlist(+btn.dataset.id)));
}

function renderStars(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) html += '<i class="fas fa-star"></i>';
    else if (i - rating < 1) html += '<i class="fas fa-star-half-alt"></i>';
    else html += '<i class="far fa-star"></i>';
  }
  return html;
}

// ===== FILTERS =====
$('#categoryFilter').addEventListener('change', (e) => {
  currentFilters.category = e.target.value;
  renderProducts();
});

$('#priceFilter').addEventListener('change', (e) => {
  currentFilters.price = e.target.value;
  renderProducts();
});

$$('.pill').forEach(pill => {
  pill.addEventListener('click', () => {
    $$('.pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    currentFilters.tag = pill.dataset.tag;
    renderProducts();
  });
});

// Category card explore buttons
$$('.category-card .btn-small').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const filterVal = btn.dataset.filter;
    $('#categoryFilter').value = filterVal;
    currentFilters.category = filterVal;
    renderProducts();
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  });
});

// ===== CART =====
const cartSidebar = $('#cartSidebar');
const cartOverlay = $('#cartOverlay');
const cartCountEl = $('#cartCount');
const cartTotalEl = $('#cartTotal');
const cartItemsEl = $('#cartItems');

$('#cartBtn').addEventListener('click', openCart);
$('#cartClose').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

function openCart() {
  cartSidebar.classList.add('active');
  cartOverlay.classList.add('active');
}
function closeCart() {
  cartSidebar.classList.remove('active');
  cartOverlay.classList.remove('active');
}

function addToCart(id) {
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty++;
  } else {
    const product = products.find(p => p.id === id);
    cart.push({ ...product, qty: 1 });
  }
  updateCart();
  renderProducts();
  // Bump animation
  cartCountEl.classList.add('bump');
  setTimeout(() => cartCountEl.classList.remove('bump'), 400);
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  updateCart();
  renderProducts();
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty < 1) item.qty = 1;
  updateCart();
}

function updateCart() {
  const totalItems = cart.reduce((s, c) => s + c.qty, 0);
  const totalPrice = cart.reduce((s, c) => s + c.price * c.qty, 0);
  cartCountEl.textContent = totalItems;
  cartTotalEl.textContent = '$' + totalPrice.toFixed(2);

  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p class="cart-empty">Your cart is empty</p>';
    return;
  }

  cartItemsEl.innerHTML = cart.map(c => `
    <div class="cart-item">
      <img src="${c.image}" alt="${c.name}" />
      <div class="cart-item-info">
        <h4>${c.name}</h4>
        <span class="cart-item-price">$${(c.price * c.qty).toFixed(2)}</span>
        <div class="cart-item-qty">
          <button onclick="changeQty(${c.id}, -1)"><i class="fas fa-minus"></i></button>
          <span>${c.qty}</span>
          <button onclick="changeQty(${c.id}, 1)"><i class="fas fa-plus"></i></button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${c.id})"><i class="fas fa-trash-alt"></i></button>
    </div>
  `).join('');
}

// ===== WISHLIST =====
const wishlistCountEl = $('#wishlistCount');

function toggleWishlist(id) {
  const idx = wishlist.indexOf(id);
  if (idx > -1) {
    wishlist.splice(idx, 1);
  } else {
    wishlist.push(id);
  }
  wishlistCountEl.textContent = wishlist.length;
  wishlistCountEl.classList.add('bump');
  setTimeout(() => wishlistCountEl.classList.remove('bump'), 400);
  renderProducts();
}

// ===== TESTIMONIAL SLIDER =====
const testimonialTrack = $('#testimonialTrack');
const testCards = $$('.testimonial-card');
let testIndex = 0;

function getTestimonialSlideWidth() {
  if (!testCards.length) return 0;
  const card = testCards[0];
  const style = getComputedStyle(card);
  return card.offsetWidth + parseInt(style.marginRight || 0) + 28; // 28 = gap
}

function slideTestimonials(dir) {
  const maxIndex = Math.max(0, testCards.length - Math.floor(testimonialTrack.parentElement.offsetWidth / getTestimonialSlideWidth()));
  testIndex += dir;
  if (testIndex < 0) testIndex = maxIndex;
  if (testIndex > maxIndex) testIndex = 0;
  testimonialTrack.style.transform = `translateX(-${testIndex * getTestimonialSlideWidth()}px)`;
}

$('#testPrev').addEventListener('click', () => slideTestimonials(-1));
$('#testNext').addEventListener('click', () => slideTestimonials(1));

// Auto-slide testimonials
setInterval(() => slideTestimonials(1), 5000);

// ===== NEWSLETTER =====
$('#newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = e.target.querySelector('input');
  if (input.value) {
    const btn = e.target.querySelector('button');
    btn.innerHTML = '<i class="fas fa-check"></i> Subscribed!';
    btn.style.background = 'var(--success)';
    input.value = '';
    setTimeout(() => {
      btn.innerHTML = 'Subscribe <i class="fas fa-paper-plane"></i>';
      btn.style.background = '';
    }, 3000);
  }
});

// ===== BACK TO TOP =====
$('#backToTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== SCROLL REVEAL =====
const revealElements = $$('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// ===== CHATBOT WIDGET =====
const chatbotToggle = $('#chatbotToggle');
const chatbotWindow = $('#chatbotWindow');
const chatbotClose = $('#chatbotClose');

chatbotToggle.addEventListener('click', () => {
  chatbotWindow.classList.toggle('active');
  const isOpen = chatbotWindow.classList.contains('active');
  chatbotToggle.innerHTML = isOpen ? '<i class="fas fa-times"></i>' : '<i class="fas fa-comments"></i>';
});

chatbotClose.addEventListener('click', () => {
  chatbotWindow.classList.remove('active');
  chatbotToggle.innerHTML = '<i class="fas fa-comments"></i>';
});

// ===== INIT =====
renderProducts();
