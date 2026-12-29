const STORE_CONFIG = {
  name: 'Вкусы Каспия',
  logoUrl: 'images/logo.png',
  city: 'г. Кизляр',
  address: 'ул. Победы, 56/2',
  hours: 'Ежедневно 09:00–23:00',
  phoneDisplay: '+7 (989) 885-10-80',
  phoneTel: '+79898851080',
  whatsappPhone: '79898851080',
  instagramUrl: 'https://www.instagram.com/vkusy_kaspiya/',
  instagramHandle: '@vkusy_kaspiya',
};

const products = [
  {
    id: 'ready-set',
    category: 'sets',
    name: 'Готовый сет',
    image: 'images/gotovyy_set.png',
    badge: 'Хит',
    inStock: true,
    unitType: 'set',
    price: 800,
    step: 1,
    minQty: 1,
    unitLabel: 'сет',
    isDemo: false,
  },
  {
    id: 'caviar-jar',
    category: 'sets',
    name: 'Икра в баночке',
    image: 'images/ikra_v_banochke.webp',
    badge: 'Пример',
    inStock: true,
    unitType: 'piece',
    price: 1200,
    step: 1,
    minQty: 1,
    unitLabel: 'шт',
    isDemo: true,
  },
  {
    id: 'premium-set',
    category: 'sets',
    name: 'Премиум сет',
    image: 'images/premium_set.png',
    badge: 'Пример',
    inStock: true,
    unitType: 'set',
    price: 1500,
    step: 1,
    minQty: 1,
    unitLabel: 'сет',
    isDemo: true,
  },
  {
    id: 'family-set',
    category: 'sets',
    name: 'Семейный сет',
    image: 'images/family_set.png',
    badge: 'Пример',
    inStock: true,
    unitType: 'set',
    price: 2000,
    step: 1,
    minQty: 1,
    unitLabel: 'сет',
    isDemo: true,
  },
  {
    id: 'smoked-balyk',
    category: 'smoked',
    name: 'Балык холодного копчения',
    image: 'images/balyk_kholodnogo_kopcheniya.png',
    badge: 'Пример',
    inStock: true,
    unitType: 'weight',
    price: 1800,
    step: 200,
    minQty: 200,
    unitLabel: 'кг',
    isDemo: true,
  },
  {
    id: 'hot-smoked-mackerel',
    category: 'smoked',
    name: 'Скумбрия горячего копчения',
    image: 'images/skumbriya_goryachego_kopcheniya.webp',
    badge: 'Пример',
    inStock: true,
    unitType: 'piece',
    price: 450,
    step: 1,
    minQty: 1,
    unitLabel: 'шт',
    isDemo: true,
  },
  {
    id: 'smoked-fish',
    category: 'smoked',
    name: 'Рыба холодного копчения',
    image: 'images/ryba_kholodnogo_kopcheniya.png',
    badge: 'Пример',
    inStock: true,
    unitType: 'weight',
    price: 1600,
    step: 300,
    minQty: 300,
    unitLabel: 'кг',
    isDemo: true,
  },
  {
    id: 'smoked-trout',
    category: 'smoked',
    name: 'Копчёная форель',
    image: 'images/kopchenaya_forel.png',
    badge: 'Пример',
    inStock: true,
    unitType: 'weight',
    price: 1900,
    step: 200,
    minQty: 200,
    unitLabel: 'кг',
    isDemo: true,
  },
  {
    id: 'salted-slices',
    category: 'fresh',
    name: 'Нарезка слабосолёная',
    image: 'images/narezka_slabosolenaya.webp',
    badge: 'Пример',
    inStock: true,
    unitType: 'weight',
    price: 1600,
    step: 300,
    minQty: 300,
    unitLabel: 'кг',
    isDemo: true,
  },
  {
    id: 'fresh-fish',
    category: 'fresh',
    name: 'Свежая рыба',
    image: 'images/fresh_fish_142.webp',
    badge: 'Пример',
    inStock: false,
    unitType: 'weight',
    price: 900,
    step: 500,
    minQty: 500,
    unitLabel: 'кг',
    isDemo: true,
  },
  {
    id: 'shrimp-pack',
    category: 'fresh',
    name: 'Креветки в упаковке',
    image: 'images/krevetki_v_upakovke.webp',
    badge: 'Пример',
    inStock: true,
    unitType: 'piece',
    price: 780,
    step: 1,
    minQty: 1,
    unitLabel: 'шт',
    isDemo: true,
  },
  {
    id: 'fresh-calamari',
    category: 'fresh',
    name: 'Свежие кальмары',
    image: 'images/svezhiye_kalmari.webp',
    badge: 'Пример',
    inStock: true,
    unitType: 'weight',
    price: 1100,
    step: 500,
    minQty: 500,
    unitLabel: 'кг',
    isDemo: true,
  },
  {
    id: 'dried-fish',
    category: 'dried',
    name: 'Вяленая рыба',
    image: 'images/vyalenaya_ryba.webp',
    badge: 'Пример',
    inStock: true,
    unitType: 'weight',
    price: 1400,
    step: 500,
    minQty: 500,
    unitLabel: 'кг',
    isDemo: true,
  },
  {
    id: 'dried-slices',
    category: 'dried',
    name: 'Вяленая нарезка',
    image: 'images/vyalenaya_narezka.webp',
    badge: 'Пример',
    inStock: true,
    unitType: 'weight',
    price: 1500,
    step: 300,
    minQty: 300,
    unitLabel: 'кг',
    isDemo: true,
  },
  {
    id: 'dried-mackerel',
    category: 'dried',
    name: 'Вяленая скумбрия',
    image: 'images/vyalenaya_skumbriya.webp',
    badge: 'Пример',
    inStock: true,
    unitType: 'piece',
    price: 350,
    step: 1,
    minQty: 1,
    unitLabel: 'шт',
    isDemo: true,
  },
  {
    id: 'dried-fish-mix',
    category: 'dried',
    name: 'Ассорти вяленой рыбы',
    image: 'images/assorti_vyalenoy_ryby.webp',
    badge: 'Пример',
    inStock: true,
    unitType: 'set',
    price: 1200,
    step: 1,
    minQty: 1,
    unitLabel: 'сет',
    isDemo: true,
  },
];

const categories = [
  { id: 'all', label: 'Все', icon: 'layout-grid' },
  { id: 'sets', label: 'Сеты', icon: 'gift' },
  { id: 'smoked', label: 'Копчёное', icon: 'flame' },
  { id: 'dried', label: 'Вяленое', icon: 'sun' },
  { id: 'fresh', label: 'Свежая рыба', icon: 'waves' },
];
const heroSlides = [
  { image: 'images/plashka1.webp', alt: 'Вяленая рыба', label: 'Вяленая рыба' },
  { image: 'images/plashka2.webp', alt: 'Ассортимент даров Каспия', label: 'Дары Каспия' },
  { image: 'images/plashka3.png', alt: 'Чёрная икра', label: 'Чёрная икра' },
  { image: 'images/plashka4.png', alt: 'Рыбные деликатесы', label: 'Рыбные деликатесы' },
  { image: 'images/plashka5.png', alt: 'Копчёный балык', label: 'Копчёный балык' },
  { image: 'images/kaspijsky-rassvet.webp', alt: 'Каспийский рассвет', label: 'Каспийский рассвет' },
  { id: 'map', label: 'Мы на карте', address: 'г. Кизляр, ул. Победы, 56/2' },
];
let heroSlideIndex = 0;
let heroCarouselTimer;

// State
let category = 'all';
let tab = 'home';
let cart = [];
let cartOpen = false;
const cardQuantities = new Map();
let name = '';
let phone = '';
let address = '';
let delivery = false;
let comment = '';

// Utility functions
const money = (value) => `${new Intl.NumberFormat('ru-RU').format(value)} ₽`;
const weight = (grams) => grams < 1000 ? `${grams} г` : `${(grams / 1000).toLocaleString('ru-RU')} кг`;
const quantityText = (type, quantity) => type === 'weight' ? weight(quantity) : `${quantity} ${type === 'set' ? 'сет' : 'шт'}`;
const lineTotal = (line) => line.unitType === 'weight' ? Math.round(line.price * line.quantity / 1000) : line.price * line.quantity;

const getStoredCart = () => {
  try {
    const value = JSON.parse(localStorage.getItem('vkusy-kaspiya-cart') || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
};

const saveCart = () => {
  localStorage.setItem('vkusy-kaspiya-cart', JSON.stringify(cart));
  updateCartUI();
};

const getVisibleProducts = () => {
  return category === 'all' ? products : products.filter((item) => item.category === category);
};

const getTotal = () => cart.reduce((sum, line) => sum + lineTotal(line), 0);
const getCount = () => cart.reduce((sum, line) => sum + (line.unitType === 'weight' ? 1 : line.quantity), 0);

const addProduct = (product, quantity = product.minQty) => {
  const existing = cart.find((line) => line.productId === product.id);
  if (existing) {
    cart = cart.map((line) => line.id === existing.id ? { ...line, quantity: line.quantity + quantity } : line);
  } else {
    cart = [...cart, {
      id: `product-${product.id}`,
      productId: product.id,
      name: product.name,
      image: product.image,
      unitType: product.unitType,
      step: product.step,
      quantity,
      price: product.price,
    }];
  }
  cardQuantities.set(product.id, quantity);
  saveCart();
  syncProductCard(product.id);
};

const changeQuantity = (id, delta) => {
  const removedProductIds = [];
  cart = cart.flatMap((line) => {
    if (line.id !== id) return [line];
    const product = products.find((item) => item.id === line.productId);
    const minimum = line.unitType === 'weight' ? product?.minQty ?? line.step : 1;
    const next = line.quantity + delta;
    if (next < minimum) {
      removedProductIds.push(line.productId);
      cardQuantities.delete(line.productId);
      return [];
    }
    return [{ ...line, quantity: next }];
  });
  cart.forEach((line) => cardQuantities.set(line.productId, line.quantity));
  saveCart();
  cart.forEach((line) => syncProductCard(line.productId));
  removedProductIds.forEach((productId) => syncProductCard(productId));
};

const removeLine = (id) => {
  const removedLine = cart.find((item) => item.id === id);
  cart = cart.filter((item) => item.id !== id);
  if (removedLine) cardQuantities.delete(removedLine.productId);
  saveCart();
  if (removedLine) syncProductCard(removedLine.productId);
};

const submitOrder = (event) => {
  event.preventDefault();
  const form = event.target;
  const formData = new FormData(form);
  name = formData.get('name') || name;
  phone = formData.get('phone') || phone;
  address = formData.get('address') || address;
  comment = formData.get('comment') || comment;
  if (!name.trim() || !phone.trim() || !cart.length) {
    alert('Пожалуйста, заполните имя и телефон, и добавьте товары в корзину');
    return;
  }
  const lines = cart.map((line) => `• ${line.name} — ${quantityText(line.unitType, line.quantity)} · ${money(lineTotal(line))}`).join('\n');
  
  let text;
  if (delivery) {
    text = [
      `📦 Новый заказ на доставку`,
      ``,
      `👤 Клиент: ${name.trim()}`,
      `📱 Телефон: ${phone.trim()}`,
      `📍 Адрес доставки: ${address.trim() || 'адрес уточнить'}`,
      ``,
      `🛒 Заказ:`,
      lines,
      ``,
      `💰 Итого: ${money(getTotal())}`,
      comment.trim() ? `💬 Комментарий: ${comment.trim()}` : '',
      ``,
      `⚠️ Точный вес и итоговую сумму подтвердим при сборке заказа.`,
    ].filter(Boolean).join('\n');
  } else {
    text = [
      `📦 Новый заказ на самовывоз`,
      ``,
      `👤 Клиент: ${name.trim()}`,
      `📱 Телефон: ${phone.trim()}`,
      `🏪 Адрес самовывоза: ${STORE_CONFIG.address}`,
      ``,
      `🛒 Заказ:`,
      lines,
      ``,
      `💰 Итого: ${money(getTotal())}`,
      comment.trim() ? `💬 Комментарий: ${comment.trim()}` : '',
      ``,
      `⚠️ Точный вес и итоговую сумму подтвердим при сборке заказа.`,
    ].filter(Boolean).join('\n');
  }
  
  window.open(`https://wa.me/${STORE_CONFIG.whatsappPhone}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  cart = [];
  cardQuantities.clear();
  saveCart();
  products.forEach((product) => syncProductCard(product.id));
};

// Icon SVG strings
const icons = {
  'concierge-bell': `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h20"/><path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"/><path d="M15 12V7a3 3 0 0 0-6 0v5"/></svg>`,
  'fish': `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 16s9-15 20-4C11 19 2 16 2 16"/><path d="M2 12h20"/><path d="M2 8s9 15 20 4C11 3 2 8 2 8"/></svg>`,
  'gift': `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/></svg>`,
  'flame': `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
  'snowflake': `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="2" y1="12" x2="22" y2="12"/><line x1="12" y1="2" x2="12" y2="22"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/></svg>`,
  'sun': `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>`,
  'waves': `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></svg>`,
  'home': `<svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  'layout-grid': `<svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>`,
  'shopping-cart': `<svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.58a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>`,
  'plus': `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`,
  'minus': `<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/></svg>`,
  'x': `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  'message-circle': `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7.9 20.9 4.1-1.5a9 9 0 1 0-4-4l-1.5 4.1a2 2 0 0 0 1.4 1.4Z"/></svg>`,
  'map-pin': `<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  'clock3': `<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
};

// Render functions
const renderHeroCarousel = () => {
  const container = document.querySelector('.hero-carousel');
  const track = container?.querySelector('.hero-carousel-track');
  const dots = document.querySelector('.hero-carousel-dots');
  if (!container || !track || !dots) return;

  const mapUrl = `https://yandex.ru/maps/?text=${encodeURIComponent(heroSlides.at(-1).address)}`;
  track.innerHTML = heroSlides.map((slide, index) => `
    <div class="hero-slide" role="group" aria-roledescription="слайд" aria-label="${index + 1} из ${heroSlides.length}">
      ${slide.id === 'map' ? `
        <a class="hero-map-card" href="${mapUrl}" target="_blank" rel="noopener noreferrer" aria-label="Открыть адрес магазина в Яндекс Картах">
          <div class="hero-map-art" aria-hidden="true"><span class="hero-map-road road-one"></span><span class="hero-map-road road-two"></span><span class="hero-map-block block-one"></span><span class="hero-map-block block-two"></span><span class="hero-map-pin">${icons['map-pin']}</span></div>
          <span class="hero-map-copy"><small>ВКУСЫ КАСПИЯ · КИЗЛЯР</small><strong>Мы на карте</strong><span>${slide.address}</span><b>Открыть в Яндекс Картах <span aria-hidden="true">↗</span></b></span>
        </a>
      ` : `
        <img data-src="${slide.image}" alt="${slide.alt}" decoding="async" ${index === 0 ? 'fetchpriority="high"' : ''} />
        <div class="hero-slide-shade"></div>
        <span class="hero-slide-caption">${slide.label}</span>
      `}
    </div>
  `).join('');
  dots.innerHTML = heroSlides.map((slide, index) => `<button type="button" role="tab" aria-label="Слайд ${index + 1}: ${slide.label}" aria-selected="${index === heroSlideIndex}" class="${index === heroSlideIndex ? 'active' : ''}" data-hero-slide="${index}"></button>`).join('');

  const loadSlide = (i) => {
    const img = track.children[i]?.querySelector('img[data-src]');
    if (img) {
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
    }
  };
  const loadAround = (i) => {
    loadSlide(i);
    loadSlide(i + 1);
    loadSlide(i - 1);
  };
  loadAround(0);

  const updateSlide = (index) => {
    heroSlideIndex = (index + heroSlides.length) % heroSlides.length;
    loadAround(heroSlideIndex);
    track.style.transform = `translateX(-${heroSlideIndex * 100}%)`;
    dots.querySelectorAll('button').forEach((dot, dotIndex) => {
      const active = dotIndex === heroSlideIndex;
      dot.classList.toggle('active', active);
      dot.setAttribute('aria-selected', String(active));
    });
  };

  dots.querySelectorAll('button').forEach((dot) => dot.addEventListener('click', () => updateSlide(Number(dot.dataset.heroSlide))));
  container.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') updateSlide(heroSlideIndex - 1);
    if (event.key === 'ArrowRight') updateSlide(heroSlideIndex + 1);
  });
  container.tabIndex = 0;

  let touchStartX = 0;
  container.addEventListener('touchstart', (event) => { touchStartX = event.changedTouches[0].clientX; }, { passive: true });
  container.addEventListener('touchend', (event) => {
    const delta = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 45) updateSlide(heroSlideIndex + (delta < 0 ? 1 : -1));
  }, { passive: true });

  clearInterval(heroCarouselTimer);
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    heroCarouselTimer = setInterval(() => updateSlide(heroSlideIndex + 1), 3000);
  }
};

const renderCategories = () => {
  const container = document.querySelector('.reference-categories');
  if (!container) return;
  container.innerHTML = categories.map((item) => `
    <div class="cat-item">
      <button type="button" data-category="${item.id}" class="${category === item.id ? 'selected' : ''}" aria-label="Категория: ${item.label}">
        ${icons[item.icon]}
      </button>
      <span class="cat-label">${item.label}</span>
    </div>
  `).join('');
  
  container.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      category = btn.dataset.category;
      tab = 'catalog';
      renderCategories();
      renderProducts();
      updateHeading();
    });
  });

};

const renderProducts = () => {
  const container = document.querySelector('.reference-grid');
  if (!container) return;
  const visible = getVisibleProducts();
  
  if (visible.length === 0) {
    container.innerHTML = `
      <div class="reference-empty">
        <p>Пока ничего не добавлено</p>
        <button type="button" onclick="openCatalog()">Открыть каталог</button>
      </div>
    `;
    return;
  }
  
  let html = '';
  let lastCategory = null;
  
  visible.forEach((product) => {
    const line = cart.find((item) => item.productId === product.id);
    const qty = line?.quantity ?? cardQuantities.get(product.id) ?? product.minQty;
    const badge = product.id === 'ready-set' || product.id === 'smoked-balyk' ? 'Хит' : product.id === 'fresh-fish' ? 'Свежая' : '';
    const badgeIcon = badge === 'Свежая' ? icons.waves : icons.snowflake;
    
    // Add category header if category changed and we're in "all" view
    if (category === 'all' && product.category !== lastCategory) {
      const catInfo = categories.find((c) => c.id === product.category);
      if (catInfo) {
        html += `<div class="category-header"><h3>${catInfo.label}</h3></div>`;
      }
      lastCategory = product.category;
    }
    
    html += `
      <article class="reference-product" data-id="${product.id}">
        <div class="reference-photo">
          <img data-src="${product.image}" alt="${product.name}" decoding="async">
          ${badge ? `<span class="product-badge ${badge === 'Свежая' ? 'fresh' : ''}">${badgeIcon} ${badge}</span>` : ''}
        </div>
        <div class="reference-product-body">
          <h2>${product.name}</h2>
          <p class="reference-price">${money(product.price)} <span>/ ${product.unitType === 'weight' ? 'кг' : product.unitLabel}</span></p>
          <div class="reference-card-actions">
            <div class="reference-quantity card-quantity" data-product-id="${product.id}" data-line-id="${line?.id ?? ''}" data-step="${product.step}" data-min="${product.minQty}">
              <button type="button" data-action="decrease" aria-label="Уменьшить количество ${product.name}" ${!line && qty <= product.minQty ? 'disabled' : ''}>${icons.minus}</button>
              <span>${quantityText(product.unitType, qty)}</span>
              <button type="button" data-action="increase" aria-label="Увеличить количество ${product.name}" ${!product.inStock ? 'disabled' : ''}>${icons.plus}</button>
            </div>
            <button type="button" class="reference-add ${line ? 'in-cart' : ''}" ${!product.inStock || line ? 'disabled' : ''} data-id="${product.id}">
              ${line ? '✓ В корзине' : product.inStock ? `${icons.plus} В корзину` : 'Нет в наличии'}
            </button>
          </div>
        </div>
      </article>
    `;
  });
  
  container.innerHTML = html;
  
  // Lazy-load product images slightly before they enter the viewport
  const lazyImages = container.querySelectorAll('.reference-photo img[data-src]');
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      });
    }, { rootMargin: '300px' });
    lazyImages.forEach((img) => imageObserver.observe(img));
  } else {
    lazyImages.forEach((img) => {
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
    });
  }
  
  // Add event listeners
  container.querySelectorAll('.reference-add').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const product = products.find((p) => p.id === btn.dataset.id);
      const quantity = cardQuantities.get(product?.id) ?? product?.minQty;
      if (product && quantity) addProduct(product, quantity);
    });
  });
  
  container.querySelectorAll('.card-quantity').forEach((qtyDiv) => {
    const productId = qtyDiv.dataset.productId;
    const lineId = qtyDiv.dataset.lineId;
    const step = Number(qtyDiv.dataset.step);
    const minimum = Number(qtyDiv.dataset.min);
    const product = products.find((p) => p.id === productId);
    
    const updateCardUI = () => {
      const currentQty = cardQuantities.get(productId) ?? minimum;
      qtyDiv.querySelector('span').textContent = quantityText(product.unitType, currentQty);
      qtyDiv.querySelector('[data-action="decrease"]').disabled = currentQty <= minimum;
    };
    
    qtyDiv.querySelector('[data-action="decrease"]').addEventListener('click', (e) => {
      e.preventDefault();
      if (lineId) {
        changeQuantity(lineId, -step);
      } else {
        cardQuantities.set(productId, Math.max(minimum, (cardQuantities.get(productId) ?? minimum) - step));
        updateCardUI();
      }
    });
    qtyDiv.querySelector('[data-action="increase"]').addEventListener('click', (e) => {
      e.preventDefault();
      if (lineId) {
        changeQuantity(lineId, step);
      } else {
        cardQuantities.set(productId, (cardQuantities.get(productId) ?? minimum) + step);
        updateCardUI();
      }
    });
  });
};

const updateHeading = () => {
  const heading = document.querySelector('.reference-heading h1');
  const count = document.querySelector('.reference-heading > span');
  if (!heading) return;
  
  const visible = getVisibleProducts();
  if (category === 'all') {
    heading.textContent = 'Все товары';
  } else {
    heading.textContent = categories.find((item) => item.id === category)?.label ?? 'Все товары';
  }
  
  if (count) count.innerHTML = `${visible.length} позиций <span class="chevron-right">›</span>`;
};

const updateCartUI = () => {
  const count = getCount();
  document.body.classList.toggle('has-cart', cart.length > 0);
  const cartBar = document.querySelector('.cart-bar');
  if (cartBar) {
    cartBar.classList.toggle('hidden', cart.length === 0);
    const barCount = cartBar.querySelector('.cart-bar-count');
    const barTotal = cartBar.querySelector('.cart-bar-total');
    if (barCount) barCount.textContent = `${count} ${count === 1 ? 'товар' : count < 5 ? 'товара' : 'товаров'}`;
    if (barTotal) barTotal.textContent = money(getTotal());
  }
  renderCart();
};

const syncProductCard = (productId) => {
  const product = products.find((item) => item.id === productId);
  const card = document.querySelector(`.reference-product[data-id="${productId}"]`);
  if (!product || !card) return;
  const line = cart.find((item) => item.productId === productId);
  const qty = line?.quantity ?? cardQuantities.get(productId) ?? product.minQty;
  const qtyDiv = card.querySelector('.card-quantity');
  const addBtn = card.querySelector('.reference-add');
  if (qtyDiv) {
    qtyDiv.dataset.lineId = line?.id ?? '';
    const span = qtyDiv.querySelector('span');
    if (span) span.textContent = quantityText(product.unitType, qty);
    const decreaseBtn = qtyDiv.querySelector('[data-action="decrease"]');
    if (decreaseBtn) decreaseBtn.disabled = qty <= product.minQty;
  }
  if (addBtn) {
    addBtn.classList.toggle('in-cart', Boolean(line));
    addBtn.disabled = !product.inStock || Boolean(line);
    addBtn.innerHTML = line ? '✓ В корзине' : product.inStock ? `${icons.plus} В корзину` : 'Нет в наличии';
  }
};

const renderCart = () => {
  const cartLines = document.querySelector('.cart-lines');
  const cartTotal = document.querySelector('.cart-total strong');
  const emptyCart = document.querySelector('.empty-cart');
  const orderForm = document.querySelector('.order-form');
  
  if (!cartLines) return;
  
  if (cart.length === 0) {
    cartLines.innerHTML = '';
    if (emptyCart) emptyCart.style.display = 'block';
    if (orderForm) orderForm.style.display = 'none';
    if (cartTotal) cartTotal.textContent = money(0);
    return;
  }
  
  if (emptyCart) emptyCart.style.display = 'none';
  if (orderForm) orderForm.style.display = 'grid';
  
  // Reuse existing line nodes so images don't reload/flicker
  const existingLines = new Map();
  cartLines.querySelectorAll('.cart-line').forEach((el) => existingLines.set(el.dataset.id, el));
  const fragment = document.createDocumentFragment();
  
  cart.forEach((line) => {
    let el = existingLines.get(line.id);
    if (!el) {
      el = document.createElement('div');
      el.className = 'cart-line';
      el.dataset.id = line.id;
      el.innerHTML = `
        <img class="cart-line-thumb" src="${line.image || ''}" alt="${line.name}" loading="lazy" decoding="async" />
        <div class="cart-line-info">
          <div class="cart-line-top">
            <h3></h3>
            <button type="button" data-action="remove">${icons.x}</button>
          </div>
          <div class="cart-line-bottom">
            <span class="cart-line-qty"></span>
            <strong></strong>
          </div>
        </div>
      `;
      el.querySelector('[data-action="remove"]').addEventListener('click', () => removeLine(line.id));
    }
    el.querySelector('h3').textContent = line.name;
    el.querySelector('.cart-line-qty').textContent = quantityText(line.unitType, line.quantity);
    el.querySelector('.cart-line-bottom strong').textContent = money(lineTotal(line));
    const img = el.querySelector('.cart-line-thumb');
    if (img && img.getAttribute('src') !== line.image) img.src = line.image;
    fragment.appendChild(el);
  });
  
  cartLines.innerHTML = '';
  cartLines.appendChild(fragment);
  
  if (cartTotal) cartTotal.textContent = money(getTotal());
};

const openCatalog = () => {
  tab = 'catalog';
  category = 'all';
  renderCategories();
  renderProducts();
  updateHeading();
  setTimeout(() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0);
};

const toggleCart = (open) => {
  cartOpen = open;
  document.body.style.overflow = open ? 'hidden' : '';
  document.querySelector('.cart-overlay')?.classList.toggle('hidden', !open);
};

// Initialize
const init = () => {
  cart = getStoredCart();
  // Render initial state
  renderHeroCarousel();
  renderCategories();
  renderProducts();
  updateHeading();
  updateCartUI();
  // Event listeners
  document.getElementById('cartBarOpen')?.addEventListener('click', () => toggleCart(true));
  document.getElementById('cartBarCheckout')?.addEventListener('click', () => toggleCart(true));
  document.querySelector('.cart-overlay')?.addEventListener('mousedown', (e) => {
    if (e.target === e.currentTarget) toggleCart(false);
  });
  document.querySelector('.cart-head button')?.addEventListener('click', () => toggleCart(false));
  
  // Form listeners
  document.querySelector('.order-form')?.addEventListener('submit', submitOrder);
  
  document.querySelectorAll('.delivery-options button').forEach((btn, index) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      delivery = index === 1;
      document.querySelectorAll('.delivery-options button').forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      document.querySelector('.order-form label:nth-child(4)')?.classList.toggle('hidden', !delivery);
    });
  });
  
  // Input listeners
  const nameInput = document.querySelector('.order-form label:nth-of-type(1) input');
  const phoneInput = document.querySelector('.order-form label:nth-of-type(2) input');
  const addressInput = document.querySelector('.order-form label:nth-of-type(4) input');
  const commentInput = document.querySelector('.order-form textarea');
  
  nameInput?.addEventListener('input', (e) => name = e.target.value);
  phoneInput?.addEventListener('input', (e) => phone = e.target.value);
  addressInput?.addEventListener('input', (e) => address = e.target.value);
  commentInput?.addEventListener('input', (e) => comment = e.target.value);
  
};

window.openCatalog = openCatalog;

document.addEventListener('DOMContentLoaded', init);
