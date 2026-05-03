// ===================== DATA =====================
const products = [
  // Jepit Rambut
  { id: 1, cat: 'jepit', name: 'Jepit Bunga Pastel', emoji: '🎀', bg: '#FFE4E4', price: 25000, rating: 4.9, reviews: 42, desc: 'Jepit rambut cantik dengan motif bunga pastel handmade. Cocok untuk rambut panjang maupun pendek. Tersedia dalam berbagai warna soft pastel.', tags: ['pastel', 'bunga', 'cute', 'handmade'] },
  { id: 2, cat: 'jepit', name: 'Jepit Ribbon Sage', emoji: '🎗️', bg: '#E4F4E4', price: 28000, rating: 4.8, reviews: 31, desc: 'Jepit pita elegan dengan warna sage green yang menenangkan. Dibuat dari bahan satin berkualitas. Perfect untuk daily look atau acara spesial.', tags: ['ribbon', 'sage', 'elegan', 'handmade'] },
  { id: 3, cat: 'jepit', name: 'Jepit Mini Floral', emoji: '🌸', bg: '#FCE4EC', price: 18000, rating: 4.7, reviews: 56, desc: 'Set jepit mini dengan ornamen floral cantik. Cocok dipasang beberapa sekaligus untuk look yang lebih playful dan cute!', tags: ['mini', 'floral', 'set', 'playful'] },
  { id: 4, cat: 'jepit', name: 'Jepit Pearl Dusty Pink', emoji: '✨', bg: '#F9E4FF', price: 32000, rating: 5.0, reviews: 28, desc: 'Jepit rambut premium dengan hiasan mutiara dan warna dusty pink yang mewah. Sempurna untuk kondangan atau acara formal.', tags: ['pearl', 'premium', 'formal', 'pink'] },
  // Gantungan Kunci
  { id: 5, cat: 'ganci', name: 'Ganci Bunga Floral', emoji: '🌺', bg: '#FFF0E4', price: 35000, rating: 4.9, reviews: 63, desc: 'Gantungan kunci bunga kawat cantik dengan detail yang halus. Warna-warna pastel yang calming. Bisa juga dijadikan hiasan tas!', tags: ['floral', 'kawat', 'tas', 'cute'] },
  { id: 6, cat: 'ganci', name: 'Ganci Bear Kawaii', emoji: '🧸', bg: '#E8F4FD', price: 30000, rating: 4.8, reviews: 44, desc: 'Gantungan kunci berbentuk beruang kawaii super lucu! Terbuat dari resin berkualitas tinggi dengan warna yang vivid dan tahan lama.', tags: ['bear', 'kawaii', 'resin', 'lucu'] },
  { id: 7, cat: 'ganci', name: 'Ganci Mushroom Deco', emoji: '🍄', bg: '#E4FFE8', price: 27000, rating: 4.7, reviews: 38, desc: 'Gantungan kunci jamur dekorasi yang aesthetic! Inspirasi dari cottagecore aesthetic. Warna pastel yang unik dan tidak pasaran.', tags: ['mushroom', 'cottagecore', 'aesthetic'] },
  { id: 8, cat: 'ganci', name: 'Ganci Heart Yarn', emoji: '💝', bg: '#FFE4E4', price: 22000, rating: 4.9, reviews: 51, desc: 'Gantungan kunci berbentuk hati terbuat dari benang wol handmade. Teksturnya lembut dan cozy banget! Cocok buat hadiah untuk sahabat.', tags: ['heart', 'yarn', 'gift', 'wooly'] },
  // Bunga Kawat
  { id: 9, cat: 'bunga', name: 'Bunga Bulu Pastel Bouquet', emoji: '💐', bg: '#F4E4FF', price: 65000, rating: 5.0, reviews: 29, desc: 'Rangkaian bunga kawat bulu premium dalam nuansa pastel. Sangat cocok untuk dekorasi meja belajar, foto-fotoan, atau kado istimewa. Tidak layu!', tags: ['bouquet', 'dekorasi', 'premium', 'bulu'] },
  { id: 10, cat: 'bunga', name: 'Bunga Kawat Sakura', emoji: '🌸', bg: '#FCE4EC', price: 45000, rating: 4.8, reviews: 37, desc: 'Bunga kawat terinspirasi dari sakura Jepang. Detail mahkota bunga yang halus dan warna pink yang lembut. Datang bersama pot mini lucu!', tags: ['sakura', 'jepang', 'pot', 'pink'] },
  { id: 11, cat: 'bunga', name: 'Bunga Bulu Lavender', emoji: '💜', bg: '#EEE4FF', price: 55000, rating: 4.9, reviews: 22, desc: 'Bunga bulu berwarna lavender yang calming dan aesthetic. Perfect untuk sudut kamar yang instagramable. Aromaterapi lavender tersedia!', tags: ['lavender', 'calming', 'bedroom', 'aesthetic'] },
  { id: 12, cat: 'bunga', name: 'Bunga Sage Mini Set', emoji: '🌿', bg: '#E4F4E4', price: 40000, rating: 4.7, reviews: 18, desc: 'Set 3 bunga kawat mini dengan daun sage yang natural dan calming. Cocok untuk dekorasi minimalis namun tetap aesthetic. Tahan lama.', tags: ['sage', 'mini', 'natural', 'minimalis'] },
];

const productEmojiBg = {
  1: 'linear-gradient(135deg, #FFE4E4, #FECACA)',
  2: 'linear-gradient(135deg, #E4F4E4, #CFE8CF)',
  3: 'linear-gradient(135deg, #FCE4EC, #F8BBD0)',
  4: 'linear-gradient(135deg, #F9E4FF, #E9D5FF)',
  5: 'linear-gradient(135deg, #FFF0E4, #FED7AA)',
  6: 'linear-gradient(135deg, #E8F4FD, #BAE6FD)',
  7: 'linear-gradient(135deg, #E4FFE8, #BBF7D0)',
  8: 'linear-gradient(135deg, #FFE4E4, #FECACA)',
  9: 'linear-gradient(135deg, #F4E4FF, #DDD6FE)',
  10: 'linear-gradient(135deg, #FCE4EC, #F8BBD0)',
  11: 'linear-gradient(135deg, #EEE4FF, #DDD6FE)',
  12: 'linear-gradient(135deg, #E4F4E4, #CFE8CF)',
};

// ===================== STATE =====================
let cart = JSON.parse(localStorage.getItem('pindrops_cart') || '[]');
let user = JSON.parse(localStorage.getItem('pindrops_user') || 'null');
let currentFilter = 'all';
let currentSearch = '';
let reviews = JSON.parse(localStorage.getItem('pindrops_reviews') || '{}');
let selectedStars = {};
let currentProductId = null;

// ===================== INIT =====================
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 1800);
  createFloatingDeco();
  initBgCanvas();
  createHeroPetals();
  renderPopularProducts();
  renderCatalog();
  updateCartBadge();
  updateNavUI();

  // Scroll-based navbar
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    nav?.classList.toggle('scrolled', window.scrollY > 10);
  });
});

// ===================== 3D CANVAS PARTICLES =====================
function initBgCanvas() {
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W = canvas.width = window.innerWidth;
  let H = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  });

  const COLORS = ['#D89A9A','#8FBF8F','#CFE8CF','#C98989','#F5D5D5','#B5D8B5'];
  const shapes = ['circle','petal','ring'];

  // Create particles with 3D-like z depth
  const particles = Array.from({length: 55}, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    z: Math.random(), // 0=far, 1=close
    r: Math.random() * 6 + 2,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    shape: shapes[Math.floor(Math.random() * shapes.length)],
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3,
    rot: Math.random() * Math.PI * 2,
    rotV: (Math.random() - 0.5) * 0.01,
    alpha: Math.random() * 0.4 + 0.05,
    pulse: Math.random() * Math.PI * 2,
    pulseSpeed: Math.random() * 0.02 + 0.005,
  }));

  // Connections between nearby particles
  function drawParticle(p) {
    const scale = 0.4 + p.z * 0.6; // depth scaling
    const size = p.r * scale * (1 + 0.15 * Math.sin(p.pulse));
    ctx.save();
    ctx.globalAlpha = p.alpha * scale;
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.strokeStyle = p.color;

    if (p.shape === 'circle') {
      ctx.beginPath();
      ctx.arc(0, 0, size, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.shape === 'petal') {
      // Petal shape
      ctx.beginPath();
      ctx.ellipse(0, -size, size * 0.5, size, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.shape === 'ring') {
      ctx.beginPath();
      ctx.arc(0, 0, size, 0, Math.PI * 2);
      ctx.lineWidth = size * 0.3;
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i], b = particles[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 120) {
          ctx.save();
          ctx.globalAlpha = (1 - dist/120) * 0.06;
          ctx.strokeStyle = '#D89A9A';
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
          ctx.restore();
        }
      }
    }
  }

  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, W, H);
    frame++;
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.rotV;
      p.pulse += p.pulseSpeed;
      if (p.x < -30) p.x = W + 30;
      if (p.x > W + 30) p.x = -30;
      if (p.y < -30) p.y = H + 30;
      if (p.y > H + 30) p.y = -30;
      drawParticle(p);
    });
    drawConnections();
    requestAnimationFrame(animate);
  }
  animate();
}

// ===================== FALLING PETALS =====================
function createHeroPetals() {
  const container = document.getElementById('heroPetals');
  if (!container) return;
  const petals = ['🌸','🌷','✿','❀','🌺','✦'];
  for (let i = 0; i < 14; i++) {
    const el = document.createElement('div');
    el.className = 'hero-petal';
    el.textContent = petals[Math.floor(Math.random() * petals.length)];
    el.style.cssText = `
      left: ${Math.random() * 100}%;
      font-size: ${Math.random() * 1 + 0.7}rem;
      animation-duration: ${Math.random() * 8 + 7}s;
      animation-delay: ${Math.random() * 6}s;
    `;
    container.appendChild(el);
  }
}

// ===================== FLOATING DECORATIONS =====================
function createFloatingDeco() {
  const container = document.getElementById('floatingDeco');
  const shapes = ['🌸','✦','○','◯','🌷'];
  for (let i = 0; i < 18; i++) {
    const el = document.createElement('div');
    el.className = 'deco-item';
    const size = Math.random() * 60 + 20;
    el.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random()*100}%; top:${Math.random()*100}%;
      background: ${['#D89A9A','#8FBF8F','#CFE8CF','#C98989'][Math.floor(Math.random()*4)]};
      animation-duration: ${Math.random()*15+8}s;
      animation-delay: ${Math.random()*5}s;
    `;
    container.appendChild(el);
  }
}

// ===================== NAVIGATION =====================
function showSection(name) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(name);
  if (target) { target.classList.add('active'); window.scrollTo(0, 0); }
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

  if (name === 'profile' && !user) { showSection('login'); return; }
  if (name === 'cart') renderCart();
  if (name === 'profile') renderProfile();

  document.getElementById('navLinks').classList.remove('open');
}

function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

function updateNavUI() {
  const loginBtn = document.getElementById('loginNavBtn');
  const profileBtn = document.getElementById('profileNavBtn');
  if (user) {
    loginBtn.style.display = 'none';
    profileBtn.style.display = 'flex';
  } else {
    loginBtn.style.display = 'block';
    profileBtn.style.display = 'none';
  }
}

// ===================== PRODUCT RENDERING =====================
function createProductCard(p, onClick) {
  const div = document.createElement('div');
  div.className = 'product-card';
  div.innerHTML = `
    <div class="product-img" style="background:${productEmojiBg[p.id] || '#fff'}">
      ${p.emoji}
      <div class="product-img-overlay">
        <button class="btn-add-cart" onclick="event.stopPropagation();addToCart(${p.id})" title="Tambah ke keranjang">+</button>
      </div>
    </div>
    <div class="product-info">
      <div class="product-cat">${catLabel(p.cat)}</div>
      <div class="product-name">${p.name}</div>
      <div class="product-desc">${p.desc.substring(0,70)}...</div>
      <div class="product-footer">
        <div>
          <div class="product-price">Rp ${p.price.toLocaleString('id-ID')}</div>
          <div class="product-rating">⭐ ${p.rating} (${p.reviews})</div>
        </div>
        <button class="btn-add-cart" onclick="event.stopPropagation();addToCart(${p.id})">+</button>
      </div>
    </div>
  `;
  div.addEventListener('click', () => openProductDetail(p.id));
  return div;
}

function catLabel(cat) {
  return { jepit: 'Jepit Rambut', ganci: 'Gantungan Kunci', bunga: 'Bunga Kawat Bulu' }[cat] || cat;
}

function renderPopularProducts() {
  const grid = document.getElementById('popularGrid');
  if (!grid) return;
  grid.innerHTML = '';
  const popular = products.slice(0, 4);
  popular.forEach(p => grid.appendChild(createProductCard(p)));
}

function renderCatalog() {
  const grid = document.getElementById('catalogGrid');
  if (!grid) return;
  grid.innerHTML = '';
  const filtered = products.filter(p => {
    const matchCat = currentFilter === 'all' || p.cat === currentFilter;
    const matchSearch = !currentSearch || p.name.toLowerCase().includes(currentSearch.toLowerCase()) || p.desc.toLowerCase().includes(currentSearch.toLowerCase());
    return matchCat && matchSearch;
  });
  if (filtered.length === 0) {
    grid.innerHTML = '<div class="no-products">😔 Produk tidak ditemukan. Coba kata kunci lain!</div>';
    return;
  }
  filtered.forEach(p => grid.appendChild(createProductCard(p)));
}

function setFilter(cat, btn) {
  currentFilter = cat;
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderCatalog();
}

function filterProducts() {
  currentSearch = document.getElementById('searchInput').value;
  renderCatalog();
}

// ===================== PRODUCT DETAIL =====================
function openProductDetail(id) {
  currentProductId = id;
  const p = products.find(x => x.id === id);
  if (!p) return;
  const container = document.getElementById('productDetailContent');
  const productReviews = reviews[id] || [];
  container.innerHTML = `
    <div class="detail-img" style="background:${productEmojiBg[p.id]||'#fff'}">${p.emoji}</div>
    <div class="detail-info">
      <div class="detail-cat">${catLabel(p.cat)}</div>
      <div class="detail-name">${p.name}</div>
      <div class="detail-rating">⭐ ${p.rating} · ${p.reviews + productReviews.length} ulasan</div>
      <div class="detail-price">Rp ${p.price.toLocaleString('id-ID')}</div>
      <div class="detail-desc">${p.desc}</div>
      <div class="detail-tags">${p.tags.map(t=>`<span class="tag">#${t}</span>`).join('')}</div>
      <div class="detail-qty">
        <button class="qty-btn" onclick="changeDetailQty(-1)">−</button>
        <span class="qty-num" id="detailQty">1</span>
        <button class="qty-btn" onclick="changeDetailQty(1)">+</button>
      </div>
      <div class="detail-actions">
        <button class="btn-primary" onclick="addToCartQty(${p.id})">🛒 Tambah ke Keranjang</button>
        <button class="btn-outline" onclick="buyNow(${p.id})">Beli Sekarang</button>
      </div>
    </div>
    <div class="reviews-section">
      <h3>💬 Ulasan Produk</h3>
      <div class="review-form">
        <h4>Tulis Ulasanmu</h4>
        <div class="star-select" id="starSelect${id}">
          ${[1,2,3,4,5].map(n=>`<button class="star-btn" onclick="setStars(${id},${n})" id="star${id}_${n}">☆</button>`).join('')}
        </div>
        <div class="form-group">
          <input type="text" id="reviewName${id}" placeholder="Nama kamu" class="form-input" style="margin-bottom:8px">
          <textarea id="reviewText${id}" placeholder="Bagikan pengalamanmu dengan produk ini..." class="form-input" rows="3"></textarea>
        </div>
        <button class="btn-primary" onclick="submitReview(${id})">Kirim Ulasan 💌</button>
      </div>
      <div class="review-list" id="reviewList${id}">
        ${renderReviewItems(productReviews)}
      </div>
    </div>
  `;
  selectedStars[id] = 0;
  showSection('productDetail');
}

function renderReviewItems(revs) {
  if (!revs.length) return '<p style="color:#aaa;text-align:center;padding:20px">Belum ada ulasan. Jadilah yang pertama! 🌸</p>';
  return revs.map(r => `
    <div class="review-item">
      <div class="review-header">
        <div class="review-av">${r.name[0]?.toUpperCase()}</div>
        <div class="review-meta">
          <strong>${r.name}</strong>
          <div class="rev-stars">${'★'.repeat(r.stars)}${'☆'.repeat(5-r.stars)}</div>
        </div>
      </div>
      <div class="review-text">${r.text}</div>
    </div>
  `).join('');
}

function setStars(productId, num) {
  selectedStars[productId] = num;
  for (let i = 1; i <= 5; i++) {
    const star = document.getElementById(`star${productId}_${i}`);
    if (star) star.textContent = i <= num ? '★' : '☆';
  }
}

function submitReview(productId) {
  const name = document.getElementById(`reviewName${productId}`)?.value.trim();
  const text = document.getElementById(`reviewText${productId}`)?.value.trim();
  const stars = selectedStars[productId] || 0;
  if (!name || !text || !stars) { showToast('⚠️ Lengkapi nama, ulasan, dan rating bintang dulu ya!'); return; }
  if (!reviews[productId]) reviews[productId] = [];
  reviews[productId].unshift({ name, text, stars });
  localStorage.setItem('pindrops_reviews', JSON.stringify(reviews));
  document.getElementById(`reviewList${productId}`).innerHTML = renderReviewItems(reviews[productId]);
  document.getElementById(`reviewName${productId}`).value = '';
  document.getElementById(`reviewText${productId}`).value = '';
  setStars(productId, 0);
  showToast('✅ Terima kasih atas ulasanmu! 💕');
}

let detailQty = 1;
function changeDetailQty(d) {
  detailQty = Math.max(1, detailQty + d);
  document.getElementById('detailQty').textContent = detailQty;
}

function addToCartQty(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  for (let i = 0; i < detailQty; i++) addToCart(id, false);
  showToast(`✅ ${p.name} (×${detailQty}) ditambahkan ke keranjang!`);
  detailQty = 1;
  if (document.getElementById('detailQty')) document.getElementById('detailQty').textContent = 1;
}

function buyNow(id) {
  addToCart(id, false);
  showSection('cart');
}

// ===================== CART =====================
function addToCart(id, notify = true) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const existing = cart.find(c => c.id === id);
  if (existing) existing.qty++;
  else cart.push({ id, qty: 1 });
  saveCart();
  updateCartBadge();
  if (notify) showToast(`🛒 ${p.name} ditambahkan!`);
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  saveCart();
  updateCartBadge();
  renderCart();
}

function changeCartQty(id, d) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + d);
  saveCart();
  renderCart();
}

function saveCart() {
  localStorage.setItem('pindrops_cart', JSON.stringify(cart));
}

function updateCartBadge() {
  const total = cart.reduce((s, c) => s + c.qty, 0);
  document.getElementById('cartBadge').textContent = total;
}

function renderCart() {
  const itemsEl = document.getElementById('cartItems');
  const summaryEl = document.getElementById('cartSummary');
  if (!itemsEl || !summaryEl) return;

  if (!cart.length) {
    itemsEl.innerHTML = `<div class="cart-empty" style="grid-column:1/-1">
      <div class="cart-empty-icon">🛒</div>
      <h3 style="margin-bottom:10px;color:#5c5c5c">Keranjangmu kosong</h3>
      <p style="color:#aaa;margin-bottom:20px">Yuk belanja dulu! 🌸</p>
      <button class="btn-primary" onclick="showSection('catalog')">Mulai Belanja</button>
    </div>`;
    summaryEl.innerHTML = '';
    return;
  }

  let subtotal = 0;
  itemsEl.innerHTML = '';
  cart.forEach(c => {
    const p = products.find(x => x.id === c.id);
    if (!p) return;
    const total = p.price * c.qty;
    subtotal += total;
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <div class="cart-item-emoji" style="background:${productEmojiBg[p.id]||'#f5f5f5'};border-radius:12px;padding:8px;font-size:2rem">${p.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${p.name}</div>
        <div class="cart-item-price">Rp ${p.price.toLocaleString('id-ID')}</div>
        <div class="cart-item-qty">
          <button class="cart-qty-btn" onclick="changeCartQty(${p.id},-1)">−</button>
          <span style="font-weight:700">${c.qty}</span>
          <button class="cart-qty-btn" onclick="changeCartQty(${p.id},1)">+</button>
        </div>
      </div>
      <div style="text-align:right">
        <div style="font-weight:700;color:#C98989;margin-bottom:8px">Rp ${total.toLocaleString('id-ID')}</div>
        <button class="cart-remove" onclick="removeFromCart(${p.id})" title="Hapus">🗑️</button>
      </div>
    `;
    itemsEl.appendChild(el);
  });

  const ongkir = 15000;
  const grandTotal = subtotal + ongkir;
  const msg = encodeURIComponent(`Halo Pindrops! 🌸 Saya ingin order:\n${cart.map(c=>{const p=products.find(x=>x.id===c.id);return p?`- ${p.name} (×${c.qty}) = Rp${(p.price*c.qty).toLocaleString('id-ID')}`:''}).join('\n')}\n\nSubtotal: Rp${subtotal.toLocaleString('id-ID')}\nOngkir: Rp${ongkir.toLocaleString('id-ID')}\nTotal: Rp${grandTotal.toLocaleString('id-ID')}\n\nMohon konfirmasi pesanan saya. Terima kasih!`);

  summaryEl.innerHTML = `
    <h3>Ringkasan Pesanan</h3>
    <div class="summary-row"><span>Subtotal (${cart.reduce((s,c)=>s+c.qty,0)} item)</span><span>Rp ${subtotal.toLocaleString('id-ID')}</span></div>
    <div class="summary-row"><span>Ongkir (estimasi)</span><span>Rp ${ongkir.toLocaleString('id-ID')}</span></div>
    <div class="summary-row total"><span>Total</span><span>Rp ${grandTotal.toLocaleString('id-ID')}</span></div>
    <button class="btn-primary btn-checkout" onclick="checkoutWA(${grandTotal})">Checkout Sekarang 🛒</button>
    <a href="https://wa.me/6285725715255?text=${msg}" target="_blank" class="btn-wa-checkout">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      Order via WhatsApp
    </a>
  `;
}

function checkoutWA(total) {
  const msg = encodeURIComponent(`Halo Pindrops! 🌸 Saya ingin checkout.\nTotal: Rp${total.toLocaleString('id-ID')}\nMohon konfirmasi pesanan saya. Terima kasih!`);
  window.open(`https://wa.me/6285725715255?text=${msg}`, '_blank');
}

// ===================== AUTH =====================
function switchAuth(type) {
  document.getElementById('loginCard').style.display = type === 'login' ? 'block' : 'none';
  document.getElementById('registerCard').style.display = type === 'register' ? 'block' : 'none';
}

function doLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const pass = document.getElementById('loginPass').value.trim();
  if (!email || !pass) { showToast('⚠️ Isi email dan password dulu ya!'); return; }
  const stored = JSON.parse(localStorage.getItem('pindrops_users') || '[]');
  const found = stored.find(u => u.email === email && u.pass === pass);
  if (!found) { showToast('❌ Email atau password salah!'); return; }
  user = { name: found.name, email: found.email };
  localStorage.setItem('pindrops_user', JSON.stringify(user));
  updateNavUI();
  showToast(`✅ Selamat datang, ${user.name}! 🌸`);
  setTimeout(() => showSection('home'), 500);
}

function doRegister() {
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const pass = document.getElementById('regPass').value.trim();
  if (!name || !email || !pass) { showToast('⚠️ Lengkapi semua data!'); return; }
  if (pass.length < 6) { showToast('⚠️ Password minimal 6 karakter!'); return; }
  const stored = JSON.parse(localStorage.getItem('pindrops_users') || '[]');
  if (stored.find(u => u.email === email)) { showToast('❌ Email sudah terdaftar!'); return; }
  stored.push({ name, email, pass });
  localStorage.setItem('pindrops_users', JSON.stringify(stored));
  user = { name, email };
  localStorage.setItem('pindrops_user', JSON.stringify(user));
  updateNavUI();
  showToast(`✅ Akun berhasil dibuat! Selamat datang, ${name}! 🌸`);
  setTimeout(() => showSection('home'), 500);
}

function doLogout() {
  user = null;
  localStorage.removeItem('pindrops_user');
  updateNavUI();
  showToast('👋 Sampai jumpa lagi!');
  showSection('home');
}

function renderProfile() {
  const el = document.getElementById('profileContent');
  if (!user) { showSection('login'); return; }
  const orderCount = Math.floor(Math.random() * 5) + 1;
  el.innerHTML = `
    <div class="profile-hero">
      <div class="profile-av">${user.name[0]?.toUpperCase()}</div>
      <div class="profile-name">${user.name}</div>
      <div class="profile-email">${user.email}</div>
      <button class="btn-logout" style="margin-top:16px" onclick="doLogout()">Logout</button>
    </div>
    <div class="profile-cards">
      <div class="profile-card">
        <div class="profile-card-icon">🛒</div>
        <div class="profile-card-num">${cart.reduce((s,c)=>s+c.qty,0)}</div>
        <div class="profile-card-label">Item di Keranjang</div>
      </div>
      <div class="profile-card">
        <div class="profile-card-icon">📦</div>
        <div class="profile-card-num">${orderCount}</div>
        <div class="profile-card-label">Pesanan</div>
      </div>
      <div class="profile-card">
        <div class="profile-card-icon">⭐</div>
        <div class="profile-card-num">${Object.values(reviews).flat().filter(r=>true).length}</div>
        <div class="profile-card-label">Ulasan Ditulis</div>
      </div>
    </div>
    <div style="background:white;border-radius:20px;padding:24px;box-shadow:0 4px 20px rgba(216,154,154,0.1)">
      <h3 style="margin-bottom:16px;font-weight:700">Edit Profil</h3>
      <div class="form-group">
        <label>Nama</label>
        <input type="text" id="editName" value="${user.name}" class="form-input">
      </div>
      <div class="form-group">
        <label>Email</label>
        <input type="email" value="${user.email}" class="form-input" disabled style="opacity:0.6">
      </div>
      <button class="btn-primary" onclick="saveProfile()">Simpan Perubahan</button>
    </div>
  `;
}

function saveProfile() {
  const newName = document.getElementById('editName')?.value.trim();
  if (!newName) { showToast('⚠️ Nama tidak boleh kosong!'); return; }
  user.name = newName;
  localStorage.setItem('pindrops_user', JSON.stringify(user));
  showToast('✅ Profil berhasil diperbarui!');
  renderProfile();
}

// ===================== CONTACT =====================
function sendContact() {
  const name = document.getElementById('contactName')?.value.trim();
  const email = document.getElementById('contactEmail')?.value.trim();
  const msg = document.getElementById('contactMsg')?.value.trim();
  if (!name || !email || !msg) { showToast('⚠️ Lengkapi semua kolom ya!'); return; }
  const waMsg = encodeURIComponent(`Halo Pindrops! 🌸\n\nNama: ${name}\nEmail: ${email}\nPesan: ${msg}`);
  window.open(`https://wa.me/6285725715255?text=${waMsg}`, '_blank');
  document.getElementById('contactName').value = '';
  document.getElementById('contactEmail').value = '';
  document.getElementById('contactMsg').value = '';
  showToast('✅ Pesan dikirim! Kami akan segera menghubungi kamu 💕');
}

// ===================== AI CHAT =====================
function openAIChat() {
  document.getElementById('aiChatWidget').style.display = 'flex';
  document.getElementById('aiFloatBtn').style.display = 'none';
}

function closeAIChat() {
  document.getElementById('aiChatWidget').style.display = 'none';
  document.getElementById('aiFloatBtn').style.display = 'flex';
}

const aiResponses = {
  jepit: {
    msg: 'Wah, jepit rambut kita lucu-lucu banget! 🎀 Kalau kamu punya rambut panjang, aku rekomendasiin **Jepit Bunga Pastel** (Rp 25.000) atau **Jepit Pearl Dusty Pink** (Rp 32.000) yang premium. Untuk rambut pendek, **Jepit Mini Floral** (Rp 18.000) sangat cute! Mau lihat detail produknya?',
    products: [1, 3, 4]
  },
  ganci: {
    msg: 'Gantungan kunci kita ada yang super kawaii! 🗝️ Yang paling laris adalah **Ganci Bunga Floral** (Rp 35.000) dan **Ganci Bear Kawaii** (Rp 30.000). Kalau mau yang aesthetic cottagecore, **Ganci Mushroom Deco** (Rp 27.000) cocok banget! Mau aku bantu pilih salah satunya?',
    products: [5, 6, 7]
  },
  bunga: {
    msg: 'Bunga kawat bulu kita adalah karya seni mini yang tidak pernah layu! 🌸 **Bunga Bulu Pastel Bouquet** (Rp 65.000) sangat hits untuk dekorasi kamar. Untuk yang minimalis, **Bunga Sage Mini Set** (Rp 40.000) perfect. Ada juga **Bunga Kawat Sakura** (Rp 45.000) yang super aesthetic!',
    products: [9, 10, 12]
  },
  popular: {
    msg: 'Produk terpopuler Pindrops saat ini: 🌟\n\n1. **Bunga Bulu Pastel Bouquet** - Rating 5.0 ⭐\n2. **Jepit Pearl Dusty Pink** - Rating 5.0 ⭐\n3. **Ganci Bunga Floral** - 63 ulasan!\n\nSemuanya bestseller dan selalu habis cepat! Mau langsung lihat?',
    products: [9, 4, 5]
  },
  hadiah: {
    msg: 'Untuk hadiah, pilihan terbaik kita adalah: 🎁\n\n🎀 **Jepit Pearl Dusty Pink** - Elegan & premium\n🗝️ **Ganci Heart Yarn** - Cozy & penuh cinta\n💐 **Bunga Bulu Pastel Bouquet** - Tidak pernah layu!\n\nSemua produk bisa dikemas cantik dengan gift box tambahan! Mau info lebih lanjut?',
    products: [4, 8, 9]
  },
  default: {
    msg: 'Haii! 🌸 Aku bisa bantu kamu memilih produk yang paling cocok! Pindrops punya:\n\n🎀 **Jepit Rambut** - Mulai Rp 18.000\n🗝️ **Gantungan Kunci** - Mulai Rp 22.000\n🌸 **Bunga Kawat Bulu** - Mulai Rp 40.000\n\nMau aku rekomendasiin yang mana? Atau ceritain kebutuhanmu! 💕',
    products: []
  }
};

function sendAIMsg(msg) {
  appendAIMsg(msg, 'user');
  document.getElementById('aiSuggestions').style.display = 'none';
  setTimeout(() => {
    const response = getAIResponse(msg);
    appendAIMsg(response.msg, 'bot');
    if (response.products.length) {
      const hint = document.createElement('div');
      hint.className = 'ai-msg bot';
      hint.innerHTML = `<div class="ai-bubble" style="background:#fff;border:1px solid rgba(216,154,154,0.2)">
        ${response.products.map(id => {
          const p = products.find(x => x.id === id);
          return p ? `<button onclick="openProductDetail(${id});closeAIChat()" style="display:block;width:100%;text-align:left;padding:6px;border-radius:8px;background:var(--sage);color:var(--dark);font-size:0.8rem;margin-bottom:4px;border:none;cursor:pointer">${p.emoji} ${p.name} - Rp${p.price.toLocaleString('id-ID')}</button>` : '';
        }).join('')}
      </div>`;
      document.getElementById('aiMessages').appendChild(hint);
      scrollAIChat();
    }
  }, 800);
}

function getAIResponse(msg) {
  const lower = msg.toLowerCase();
  if (lower.includes('jepit') || lower.includes('hair') || lower.includes('rambut panjang') || lower.includes('rambut pendek')) return aiResponses.jepit;
  if (lower.includes('ganci') || lower.includes('gantungan') || lower.includes('kunci')) return aiResponses.ganci;
  if (lower.includes('bunga') || lower.includes('kawat') || lower.includes('bulu') || lower.includes('dekorasi')) return aiResponses.bunga;
  if (lower.includes('populer') || lower.includes('terpopuler') || lower.includes('laris') || lower.includes('bestseller')) return aiResponses.popular;
  if (lower.includes('hadiah') || lower.includes('gift') || lower.includes('kado')) return aiResponses.hadiah;
  return aiResponses.default;
}

function appendAIMsg(text, role) {
  const msgs = document.getElementById('aiMessages');
  const el = document.createElement('div');
  el.className = `ai-msg ${role}`;
  el.innerHTML = `<div class="ai-bubble">${text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>')}</div>`;
  msgs.appendChild(el);
  scrollAIChat();
}

function scrollAIChat() {
  const msgs = document.getElementById('aiMessages');
  if (msgs) msgs.scrollTop = msgs.scrollHeight;
}

function sendAIFromInput() {
  const input = document.getElementById('aiInput');
  const val = input.value.trim();
  if (!val) return;
  input.value = '';
  sendAIMsg(val);
}

// ===================== TOAST =====================
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}
