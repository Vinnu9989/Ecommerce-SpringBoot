const API = '/api';

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function money(n) { return '₹' + Number(n).toLocaleString('en-IN'); }
function fmtDate(d) {
  if (Array.isArray(d)) d = new Date(d[0], d[1] - 1, d[2], d[3] || 0, d[4] || 0);
  return new Date(d).toLocaleString();
}

// ---- login state (stored in the browser) ----
function getUser() { try { return JSON.parse(localStorage.getItem('user')); } catch (e) { return null; } }
function setUser(u) { localStorage.setItem('user', JSON.stringify(u)); }
function logout() { localStorage.removeItem('user'); location.href = 'index.html'; }

// ---- cart (stored in the browser) ----
function getCart() { try { return JSON.parse(localStorage.getItem('cart')) || []; } catch (e) { return []; } }
function saveCart(c) { localStorage.setItem('cart', JSON.stringify(c)); updateCartCount(); }
function updateCartCount() {
  const el = document.getElementById('cartCount');
  if (el) el.textContent = getCart().reduce((n, i) => n + i.quantity, 0);
}

// ---- one function for every API call; adds the JWT automatically ----
async function api(path, options = {}) {
  const user = getUser();
  const headers = { 'Content-Type': 'application/json' };
  if (user && user.token) headers['Authorization'] = 'Bearer ' + user.token;

  const res = await fetch(API + path, { ...options, headers });
  const text = await res.text();
  let data = null;
  if (text) { try { data = JSON.parse(text); } catch (e) { data = text; } }

  if (!res.ok) {
    // token expired or invalid: send the user to login
    if (res.status === 401 && user && !path.startsWith('/auth')) {
      localStorage.removeItem('user');
      location.href = 'login.html?next=' + location.pathname.split('/').pop();
      throw new Error('Session expired. Please log in again.');
    }
    let msg = 'Request failed (' + res.status + ')';
    if (data && typeof data === 'object') {
      msg = data.message || Object.values(data).join(', ') || msg;
    }
    throw new Error(msg);
  }
  return data;
}

// ---- navbar ----
function renderNavbar(active) {
  const u = getUser();
  const link = (href, label, key) =>
    `<li class="nav-item"><a class="nav-link ${active === key ? 'active' : ''}" href="${href}">${label}</a></li>`;

  let items = link('index.html', 'Shop', 'shop');
  if (u) items += link('orders.html', 'My Orders', 'orders');
  if (u && u.role === 'ROLE_ADMIN') items += link('admin.html', 'Admin', 'admin');

  const right = u
    ? `<span class="navbar-text me-3">Hi, ${esc(u.name)}</span>
       <button class="btn btn-outline-light btn-sm" onclick="logout()">Logout</button>`
    : `<a class="btn btn-outline-light btn-sm" href="login.html">Login / Register</a>`;

  const cartBtn = document.getElementById('cartOffcanvas')
    ? `<button class="btn btn-warning btn-sm me-3" data-bs-toggle="offcanvas" data-bs-target="#cartOffcanvas">
         Cart <span class="badge bg-dark" id="cartCount">0</span></button>`
    : '';

  document.getElementById('nav').innerHTML = `
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark mb-4"><div class="container">
      <a class="navbar-brand" href="index.html">ShopEasy</a>
      <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu">
        <span class="navbar-toggler-icon"></span></button>
      <div class="collapse navbar-collapse" id="menu">
        <ul class="navbar-nav me-auto">${items}</ul>${cartBtn}${right}
      </div></div></nav>`;
  updateCartCount();
}
