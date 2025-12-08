// script.js — consolidated, robust version
// - homepage units show contact
// - products page shows product list (no contact block)
// - product detail page loads ?id= and renders product
// - add-to-cart modal & cart operations included
// - helpful console logs for debugging

/* ----------------- small DOM helpers ----------------- */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

/* ----------------- safe escape ----------------- */
function escapeHtml(s){
  if(s == null) return '';
  return String(s).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
}

/* ----------------- cart (localStorage) ----------------- */
function getCart(){ try { return JSON.parse(localStorage.getItem('pjt_cart') || '[]'); } catch(e){ return []; } }
function saveCart(c){ localStorage.setItem('pjt_cart', JSON.stringify(c)); }
function clearCart(){ saveCart([]); updateCartCount(); }
function updateCartCount(){
  const cnt = getCart().reduce((s,it)=>s + (it.qty||0), 0);
  $$('#cartCount, #cartCount2, #cartCount3, #cartCount4, #cartCount-checkout').forEach(el => { if(el) el.textContent = cnt; });
}

/* ----------------- small toast ----------------- */
function showToast(text, time=1100){
  const node = document.createElement('div');
  node.textContent = text;
  Object.assign(node.style, {position:'fixed',right:'18px',bottom:'18px',background:'rgba(0,0,0,0.8)',color:'#fff',padding:'8px 12px',borderRadius:'8px',zIndex:9999});
  document.body.appendChild(node);
  setTimeout(()=>{ node.style.transition='opacity 300ms'; node.style.opacity='0'; setTimeout(()=> node.remove(), 320); }, time);
}

/* ----------------- menu toggle ----------------- */
function initMenuToggle(){
  const toggleIds = ['#menuToggle','#menuToggle2','#menuToggle3','#menuToggle4','#menuToggle-checkout'];
  toggleIds.forEach(id=>{
    const btn = document.querySelector(id);
    if(!btn) return;
    btn.addEventListener('click', () => {
      const nav = document.getElementById('mainNav') || document.querySelector('.nav');
      if(!nav) return;
      nav.classList.toggle('open');
    });
  });
  
  // Close menu when clicking on a nav link
  document.addEventListener('click', (e) => {
    const nav = document.querySelector('.nav');
    const menuBtn = document.querySelector('.menu-icon');
    if(nav && !nav.contains(e.target) && !menuBtn.contains(e.target)) {
      nav.classList.remove('open');
    }
  });
}

/* ----------------- add-to-cart modal ----------------- */
function ensureAddModal(){
  if(document.getElementById('addModal')) return;
  const html = `
  <div id="addModal" style="position:fixed;inset:0;display:none;align-items:center;justify-content:center;z-index:9999">
    <div style="position:absolute;inset:0;background:rgba(0,0,0,0.35)"></div>
    <div style="background:#fff;border-radius:10px;padding:18px;max-width:440px;min-width:300px;z-index:10000;box-shadow:0 10px 30px rgba(0,0,0,0.25)">
      <div style="display:flex;gap:12px;align-items:center">
        <div id="addModalIcon" style="width:56px;height:56px;border-radius:8px;background:#f3f6f2;display:flex;align-items:center;justify-content:center;font-size:28px">✓</div>
        <div style="flex:1">
          <div id="addModalTitle" style="font-weight:700;font-size:16px">Added to cart</div>
          <div id="addModalSub" style="color:#666;font-size:13px;margin-top:6px">Item added</div>
        </div>
      </div>
      <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:14px">
        <button id="addModalContinue" style="padding:8px 12px;border-radius:8px;border:1px solid #ddd;background:#fff;">Continue shopping</button>
        <button id="addModalViewCart" style="padding:8px 12px;border-radius:8px;background:#33543c;color:#fff;border:none;">View cart</button>
      </div>
    </div>
  </div>`;
  document.body.insertAdjacentHTML('beforeend', html);
  document.getElementById('addModalContinue').addEventListener('click', ()=> document.getElementById('addModal').style.display='none');
  document.getElementById('addModalViewCart').addEventListener('click', ()=> window.location.href='cart.html');
}
function showAddModal(name, image){
  ensureAddModal();
  const modal = document.getElementById('addModal');
  $('#addModalTitle').textContent = `${name} added to cart`;
  $('#addModalSub').textContent = `We've added ${name} to your cart.`;
  if(image){
    const icon = $('#addModalIcon');
    icon.style.backgroundImage = `url(${image})`;
    icon.style.backgroundSize = 'cover';
    icon.style.backgroundPosition = 'center';
    icon.textContent = '';
  }
  modal.style.display = 'flex';
}

/* ----------------- RENDER: homepage units ----------------- */
function renderUnitsOnHomepage(){
  const grid = $('#unitsGrid');
  if(!grid) return; // not on homepage
  if(typeof UNITS === 'undefined') { console.warn('UNITS not defined (data.js missing)'); return; }
  grid.innerHTML = '';
  UNITS.forEach((u, idx) => {
    const sample = (typeof PRODUCTS !== 'undefined') ? (PRODUCTS.find(p=>p.unit===u.id) || {}) : {};
    const div = document.createElement('div');
    div.className = 'unit-card';
    // center content for homepage cards
    div.style.textAlign = 'center';
    div.innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;gap:10px">
        <div class="unit-icon" style="font-size:28px">${escapeHtml(u.icon || (idx%2===0? '🌿':'🍃'))}</div>
        <h3 style="margin:0">${escapeHtml(u.title)}</h3>
        <p class="subtitle" style="margin:6px 0 0;color:#666">${escapeHtml(sample.short || '')}</p>
      </div>

      <div style="margin-top:12px;color:#444;font-size:13px">
        <div><strong>Phone:</strong> ${escapeHtml(u.phone || '—')}</div>
        <div style="margin-top:4px"><strong>Email:</strong> <a href="mailto:${encodeURIComponent(u.email||'')}" style="color:inherit">${escapeHtml(u.email || '—')}</a></div>
      </div>

      <div style="margin-top:12px;display:flex;gap:8px;justify-content:center">
        <a href="products.html?unit=${encodeURIComponent(u.id)}" class="btn-green" style="display:inline-block;width:160px;text-align:center">View Products</a>
        <a href="tel:${encodeURIComponent(u.phone||'')}" class="btn-outline-white" style="display:inline-block;padding:8px 12px;border-radius:8px;text-decoration:none">Call</a>
      </div>
    `;
    grid.appendChild(div);
  });
}

/* ----------------- RENDER: products page ----------------- */
function renderProductsPage(){
  const grid = $('#productGrid');
  if(!grid) return; // not on products page
  const search = $('#searchInput');
  const filter = $('#categoryFilter');

  // populate category filter with units (if available)
  if(filter && typeof UNITS !== 'undefined'){
    filter.innerHTML = '<option value="">All Units</option>';
    UNITS.forEach(u=>{
      const opt = document.createElement('option');
      opt.value = u.id;
      opt.textContent = u.title;
      filter.appendChild(opt);
    });
  }

  function draw(){
    const q = search ? search.value.trim().toLowerCase() : '';
    const filterVal = filter ? filter.value : '';
    const urlUnit = new URLSearchParams(window.location.search).get('unit');
    const activeUnit = urlUnit ? urlUnit : filterVal;

    const list = (typeof PRODUCTS !== 'undefined' ? PRODUCTS : []).filter(p=>{
      const matchesQ = q === '' || (p.name && p.name.toLowerCase().includes(q)) || (p.short && p.short.toLowerCase().includes(q));
      const matchesU = activeUnit === '' || p.unit === activeUnit;
      return matchesQ && matchesU;
    });

    grid.innerHTML = '';
    if(list.length === 0){
      grid.innerHTML = `<div style="padding:28px;text-align:center;color:#666">No products found.</div>`;
      return;
    }

    list.forEach(p=>{
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" />
        <h4 style="margin:8px 0 6px">${escapeHtml(p.name)}</h4>
        <div style="font-size:13px;color:#666;margin-bottom:10px">${escapeHtml(p.short || '')}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div style="font-weight:700">₹${p.price} / ${escapeHtml(p.unitLabel)}</div>
          <div>
            <button class="add-btn" data-id="${p.id}">Add</button>
            <a class="detail-link" href="product.html?id=${p.id}" style="margin-left:8px;text-decoration:none;color:var(--green)">View</a>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });

    // attach add handlers
    Array.from(grid.querySelectorAll('.add-btn')).forEach(btn=>{
      btn.onclick = () => {
        const id = Number(btn.dataset.id);
        addToCart(id,1,true);
        const p = (typeof PRODUCTS !== 'undefined') ? PRODUCTS.find(x=>x.id===id) : null;
        showAddModal(p ? p.name : 'Item', p ? p.image : null);
      };
    });
  }

  if(search) search.addEventListener('input', draw);
  if(filter) filter.addEventListener('change', ()=> {
    history.replaceState(null,'', window.location.pathname);
    draw();
  });

  // pre-fill filter from URL param if any
  const q = new URLSearchParams(window.location.search);
  const unitq = q.get('unit');
  if(unitq && filter) filter.value = unitq;

  draw();
}

/* ----------------- RENDER: product detail page ----------------- */
function renderProductDetail(){
  const container = $('#productDetail');
  if(!container) return; // not on product detail page
  const qp = new URLSearchParams(window.location.search);
  const idParam = qp.get('id');
  if(!idParam){
    container.innerHTML = '<p>Product id missing. <a href="products.html">Back to shop</a></p>';
    console.warn('renderProductDetail: id param missing');
    return;
  }
  const id = Number(idParam);
  if(isNaN(id)){
    container.innerHTML = '<p>Invalid product id. <a href="products.html">Back to shop</a></p>';
    console.warn('renderProductDetail: id not a number:', idParam);
    return;
  }
  if(typeof PRODUCTS === 'undefined'){ container.innerHTML = '<p>No product data available.</p>'; console.warn('PRODUCTS undefined'); return; }
  const p = PRODUCTS.find(x=>x.id === id);
  if(!p){
    container.innerHTML = `<p>Product not found. <a href="products.html">Back to shop</a></p>`;
    console.warn('Product not found for id', id);
    return;
  }

  // render fully (use CSS classes for responsive layout; avoid inline grid sizing)
  container.innerHTML = `
    <div class="product-detail">
      <div class="detail-img">
        <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" />
      </div>
      <div class="detail-info">
        <a href="products.html" class="back-link">&larr; Back to Products</a>
        <h2>${escapeHtml(p.name)}</h2>
        <p class="short-desc">${escapeHtml(p.short||'')}</p>
        <p class="price">₹${p.price} <span class="unit-label">/ ${escapeHtml(p.unitLabel)}</span></p>

        <div class="detail-actions">
          <div class="qty-wrap">
            <button id="qtyDec" class="btn-qty" aria-label="Decrease quantity">−</button>
            <div id="qtyVal" class="qty-val" aria-live="polite">1</div>
            <button id="qtyInc" class="btn-qty" aria-label="Increase quantity">+</button>
          </div>

          <button id="addDetailBtn" class="btn-primary" aria-label="Add to cart">Add to Cart</button>
          <a href="cart.html" class="btn-outline-white view-cart-link">View Cart</a>
        </div>

        <div class="product-info">
          <h4>Product Info</h4>
          <p>Unit: ${escapeHtml(((typeof UNITS!=='undefined') ? (UNITS.find(u=>u.id===p.unit)?.title) : '') || p.unit)}</p>
          <p>Contact: ${(typeof UNITS!=='undefined' && UNITS.find(u=>u.id===p.unit)) ? escapeHtml(UNITS.find(u=>u.id===p.unit).phone || '') : ''} ${(typeof UNITS!=='undefined' && UNITS.find(u=>u.id===p.unit)) ? ' • ' + escapeHtml(UNITS.find(u=>u.id===p.unit).email || '') : ''}</p>
        </div>
      </div>
    </div>
  `;

  // qty handlers
  let qty = 1;
  const qtyVal = $('#qtyVal');
  $('#qtyInc').onclick = ()=> { qty++; qtyVal.textContent = qty; };
  $('#qtyDec').onclick = ()=> { qty = Math.max(1, qty-1); qtyVal.textContent = qty; };

  $('#addDetailBtn').addEventListener('click', ()=> {
    addToCart(p.id, qty, true);
    showAddModal(p.name, p.image);
  });
}

/* ----------------- CART operations & render ----------------- */
function addToCart(productId, qty=1, showToastFlag=false){
  const cart = getCart();
  const it = cart.find(x=>x.id===productId);
  if(it) it.qty = (it.qty||0) + qty;
  else cart.push({ id: productId, qty });
  saveCart(cart);
  updateCartCount();
  if(showToastFlag) showToast('Added to cart');
}

function renderCartPage(){
  const container = $('#cartContainer');
  if(!container) return;
  let cart = getCart();
  if(!cart || cart.length===0){
    container.innerHTML = '<p>Your cart is empty. <a href="products.html">Shop now</a></p>';
    return;
  }

  container.innerHTML = '';
  let subtotal = 0;

  cart.forEach(item=>{
    const p = (typeof PRODUCTS!=='undefined') ? PRODUCTS.find(x=>x.id===item.id) : null;
    if(!p) return;
    const row = document.createElement('div');
    row.className = 'cart-row';
    row.innerHTML = `
      <div style="display:flex;gap:12px;align-items:center">
        <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" style="width:80px;height:60px;object-fit:cover;border-radius:6px" />
        <div style="flex:1">
          <div style="font-weight:700">${escapeHtml(p.name)}</div>
          <div style="color:#666;font-size:13px">₹${p.price} / ${escapeHtml(p.unitLabel)}</div>
        </div>
        <div style="text-align:right">
          <div style="display:flex;align-items:center;gap:8px;justify-content:flex-end">
            <button class="dec" data-id="${p.id}">−</button>
            <div class="qty" data-id="${p.id}" style="min-width:28px;text-align:center">${item.qty}</div>
            <button class="inc" data-id="${p.id}">+</button>
            <button class="remove" data-id="${p.id}" style="margin-left:12px;color:crimson">Remove</button>
          </div>
          <div style="margin-top:8px;font-weight:700">₹${p.price * item.qty}</div>
        </div>
      </div>
    `;
    container.appendChild(row);
    subtotal += p.price * item.qty;
  });

  const footer = document.createElement('div');
  footer.style.marginTop='16px';
  footer.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center">
      <div style="font-size:18px;font-weight:700">Subtotal</div>
      <div style="font-size:18px;font-weight:700">₹${subtotal}</div>
    </div>
    <div style="margin-top:12px;display:flex;gap:12px;justify-content:flex-end">
      <button id="clearCartBtn" class="btn-outline-white">Clear Cart</button>
      <button id="checkoutBtn" class="btn-primary">Proceed to Checkout</button>
    </div>
  `;
  container.appendChild(footer);

  // handlers
  function refreshAndSave(newCart){ saveCart(newCart); updateCartCount(); renderCartPage(); }

  Array.from(document.querySelectorAll('.inc')).forEach(b=> b.onclick = ()=>{
    const id = Number(b.dataset.id); const c = getCart(); const it = c.find(x=>x.id===id); if(!it) return; it.qty+=1; refreshAndSave(c);
  });
  Array.from(document.querySelectorAll('.dec')).forEach(b=> b.onclick = ()=>{
    const id = Number(b.dataset.id); const c = getCart(); const it = c.find(x=>x.id===id); if(!it) return; if(it.qty>1) it.qty-=1; refreshAndSave(c);
  });
  Array.from(document.querySelectorAll('.remove')).forEach(b=> b.onclick = ()=>{
    const id = Number(b.dataset.id); const c = getCart().filter(x=>x.id!==id); refreshAndSave(c);
  });

  const clearBtn = $('#clearCartBtn'); if(clearBtn) clearBtn.onclick = ()=> { if(confirm('Clear cart?')){ clearCart(); renderCartPage(); } };
  const checkoutBtn = $('#checkoutBtn'); if(checkoutBtn) {
    // redirect to checkout page where form exists
  };
  // safe checkout redirect (ensure button exists)
  if($('#checkoutBtn')) $('#checkoutBtn').onclick = ()=> {
    if(getCart().length===0) { alert('Cart empty'); return; }
    window.location.href = 'checkout.html';
  };
}

/* ----------------- small helpers ----------------- */
function setYears(){
  const y = new Date().getFullYear();
  ['#year','#year2','#year3','#year4','#year-checkout'].forEach(id=>{
    const el = document.querySelector(id);
    if(el) el.textContent = y;
  });
}

/* ---------- Checkout form handler ---------- */
function initCheckoutHandler(){
  const form = document.getElementById('checkoutForm');
  if(!form) return;

  const alertEl = document.getElementById('checkoutAlert');
  function showAlert(msg, isError=false){
    if(!alertEl) return;
    alertEl.style.display = 'block';
    alertEl.style.background = isError ? '#fdecea' : '#e6f6ea';
    alertEl.style.color = isError ? '#7a1a1a' : '#114b22';
    alertEl.textContent = msg;
  }

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    showAlert('Sending order...');

    const name = document.getElementById('custName').value.trim();
    const email = document.getElementById('custEmail').value.trim();
    const phone = document.getElementById('custPhone').value.trim();
    const district = document.getElementById('custDistrict').value.trim();
    const address = document.getElementById('custAddress').value.trim();
    const pincode = document.getElementById('custPincode').value.trim();
    const country = document.getElementById('custCountry').value.trim();

    // minimal client-side validation
    if(!name || !email || !phone || !district || !address || !pincode){
      showAlert('Please fill all fields.', true);
      return;
    }

    const cart = getCart(); // re-uses getCart() from your script.js
    if(!cart || cart.length === 0){
      showAlert('Your cart is empty.', true);
      return;
    }

    // payload to backend
    const unitsInOrder = getUnitsFromCart(cart);

const payload = { 
  name, 
  email, 
  phone, 
  district, 
  address, 
  pincode, 
  country, 
  cart,
  unitsInOrder   // ✅ THIS IS THE KEY FIX
};


    try {
      const resp = await fetch('http://localhost:4000/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await resp.json().catch(()=> null);
      if(!resp.ok) {
        // show backend message if present
        const msg = data && data.error ? data.error : `Network error — status ${resp.status}`;
        showAlert(msg, true);

        // fallback: offer to open mail client prefilled if network truly unavailable
        // (only show fallback when there was a network problem)
        return;
      }

      // Success path:
      // backend returns details about adminMail and customerMail results
      if(data && data.ok) {
        showAlert('Order placed — confirmation sent. Thank you!');
        // clear cart via helper
        clearCart();
        // attempt to open user's mail client addressed to the unit emails with full order details
        try {
          sendOrderToUnits(cart, { name, email, phone, district, address, pincode, country });
        } catch(e) { /* ignore if mail client step fails */ }
        // optional: redirect to thankyou page
        setTimeout(()=> { window.location.href = 'thankyou.html'; }, 1200);
      } else {
        showAlert((data && data.error) ? data.error : 'Failed to place order', true);
      }

    } catch (err) {
      console.error('Checkout network error:', err);
      showAlert('Network error — could not send order. Opening email fallback...', true);
      try {
        sendOrderToUnits(cart, { name, email, phone, district, address, pincode, country });
      } catch(e){ console.error('Fallback email failed', e); }
    }
  });
}

// initialize when DOM ready
document.addEventListener('DOMContentLoaded', initCheckoutHandler);


/* ----------------- bootstrap ----------------- */
function bootstrap(){
  try { updateCartCount(); } catch(e){ console.warn('updateCartCount failed', e); }
  try { setYears(); } catch(e){}
  try { initMenuToggle(); } catch(e){}
  try { ensureAddModal(); } catch(e){}
  try { renderUnitsOnHomepage(); } catch(e){ console.warn('renderUnitsOnHomepage error', e); }
  try { renderProductsPage(); } catch(e){ console.warn('renderProductsPage error', e); }
  try { renderProductDetail(); } catch(e){ console.warn('renderProductDetail error', e); }
  try { renderCartPage(); } catch(e){ /* don't break if not on cart page */ }
}

document.addEventListener('DOMContentLoaded', bootstrap);

function getUnitsFromCart(cart) {
  const units = new Set();

  cart.forEach(item => {
    const product = PRODUCTS.find(p => p.id === item.id);
    if (product && product.unit) {
      units.add(product.unit);
    }
  });

  return Array.from(units); // example: ['hort', 'bio']
}

/**
 * Open user's mail client with prefilled email addressed to units involved in the cart.
 * @param {Array} cart - array of {id, qty}
 * @param {Object} customer - {name,email,phone,district,address,pincode,country}
 */
function sendOrderToUnits(cart, customer){
  if(!Array.isArray(cart)) return false;
  if(typeof PRODUCTS === 'undefined' || typeof UNITS === 'undefined') return false;

  const items = cart.map(it => {
    const p = PRODUCTS.find(x=>x.id === it.id) || {};
    return { id: it.id, qty: it.qty, name: p.name || 'Unknown', price: p.price || 0, unit: p.unit || '' };
  });

  const units = getUnitsFromCart(cart);
  let emails = units
    .map(uid => (UNITS.find(u=>u.id===uid) || {}).email)
    .filter(Boolean);

  if(!emails.length) emails = ['admin@yourdomain.com'];

  const subject = encodeURIComponent(`COD order from ${customer.name || 'Customer'}`);

  const lines = [];
  lines.push(`Name: ${customer.name || ''}`);
  lines.push(`Email: ${customer.email || ''}`);
  lines.push(`Phone: ${customer.phone || ''}`);
  lines.push(`District: ${customer.district || ''}`);
  lines.push(`Pincode: ${customer.pincode || ''}`);
  lines.push(`Country: ${customer.country || ''}`);
  lines.push(`Address: ${customer.address || ''}`);
  lines.push('');
  lines.push('Order Items:');
  items.forEach(it => lines.push(`- ${it.name} x ${it.qty} @ ₹${it.price} (${it.unit})`));

  const body = encodeURIComponent(lines.join('\n'));
  // open default mail client
  window.location.href = `mailto:${encodeURIComponent(emails.join(','))}?subject=${subject}&body=${body}`;
  return true;
}
