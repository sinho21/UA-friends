/* app.js - versión corregida y robusta */

/* ---------- Utilities ---------- */
const el = selector => document.querySelector(selector);
const els = selector => Array.from(document.querySelectorAll(selector));

/* ---------- Datos de ejemplo ---------- */
const examplePosts = [
  { id: 1, author: 'Ana Gómez', avatar: 'https://randomuser.me/api/portraits/women/44.jpg', text: '¿Alguien tiene apuntes de derecho constitucional?', likes: 3, liked: false, time: '2 h' },
  { id: 2, author: 'Juan Pérez', avatar: 'https://randomuser.me/api/portraits/men/32.jpg', text: 'Busco compañeros para proyecto de robótica.', likes: 5, liked: false, time: '5 h' },
];

const marketItems = [
  { id: 'p1', title: 'Laptop Lenovo Ideapad', img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800', price: 'COP 1.200.000', seller: 'Ana Gómez' },
  { id: 'p2', title: 'Pack de cuadernos', img: 'https://images.unsplash.com/photo-1598032894512-63c37d0f97a6?w=800', price: 'COP 25.000', seller: 'María López' },
  { id: 'p3', title: 'Tutorías de matemáticas', img: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=800', price: 'COP 30.000 /hora', seller: 'Juan Pérez' },
  { id: 'p4', title: 'Audífonos JBL', img: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800', price: 'COP 180.000', seller: 'Carla Ruiz' },
];

let cart = [];

/* ---------- Helpers ---------- */
function escapeHtml(text){
  const map = { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;' };
  return String(text).replace(/[&<>"']/g, m => map[m]);
}
function toast(msg){
  const t = document.createElement('div');
  t.textContent = msg;
  t.style.position = 'fixed';
  t.style.right = '20px';
  t.style.bottom = '20px';
  t.style.background = 'var(--brand-blue)';
  t.style.color = 'white';
  t.style.padding = '10px 14px';
  t.style.borderRadius = '10px';
  t.style.boxShadow = '0 8px 20px rgba(2,6,23,0.2)';
  t.style.zIndex = 2000;
  document.body.appendChild(t);
  setTimeout(()=> t.remove(), 2400);
}

/* ---------- Render: Posts ---------- */
function renderPosts(){
  const list = el('#postsList');
  if(!list) return; // página no tiene posts
  list.innerHTML = examplePosts.map(p => `
    <article class="post-card" id="post-${p.id}">
      <div class="post-meta">
        <img src="${p.avatar}" alt="${p.author}" style="width:44px;height:44px;border-radius:10px;object-fit:cover">
        <div>
          <h4>${escapeHtml(p.author)} <small style="color:var(--muted);font-weight:500"> · ${escapeHtml(p.time)}</small></h4>
        </div>
      </div>
      <p>${escapeHtml(p.text)}</p>
      <div class="post-actions">
        <button class="icon-btn ${p.liked ? 'active' : ''}" onclick="toggleLike(${p.id})" id="like-btn-${p.id}">
          <i class="${p.liked ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}"></i>
          <span id="like-count-${p.id}">${p.likes}</span>
        </button>
        <button class="icon-btn" onclick="commentPost(${p.id})"><i class="fa-regular fa-comment"></i></button>
      </div>
    </article>
  `).join('');
}

function toggleLike(id){
  const p = examplePosts.find(x=>x.id===id);
  if(!p) return;
  p.liked = !p.liked;
  p.likes += p.liked ? 1 : -1;
  // re-render sencillo
  renderPosts();
}

/* ---------- Post creation (demo) ---------- */
function createPost(){
  const textarea = el('#postText');
  if(!textarea) return toast('Función disponible en la página de Feed.');
  const txt = textarea.value.trim();
  if(!txt) return alert('Escribe algo antes de publicar.');
  const newPost = { id: Date.now(), author: 'Tú (demo)', avatar: 'https://randomuser.me/api/portraits/men/75.jpg', text: txt, likes: 0, liked:false, time:'ahora' };
  examplePosts.unshift(newPost);
  textarea.value = '';
  renderPosts();
  toast('Publicación creada (demo)');
}

/* ---------- Marketplace ---------- */
function renderMarket(){
  const grid = el('#marketGrid');
  if(!grid) return;
  grid.innerHTML = marketItems.map(item => `
    <article class="market-item">
      <img src="${item.img}" alt="${escapeHtml(item.title)}" class="market-img">
      <h4>${escapeHtml(item.title)}</h4>
      <p class="small">Vendido por <strong>${escapeHtml(item.seller)}</strong></p>
      <p class="price">${escapeHtml(item.price)}</p>
      <div style="display:flex;gap:8px;margin-top:8px">
        <button class="btn primary small" onclick="addToCart('${item.id}')"><i class="fa-solid fa-cart-plus"></i> Añadir</button>
        <button class="btn outline small" onclick="viewItem('${item.id}')"><i class="fa-solid fa-eye"></i> Ver</button>
      </div>
    </article>
  `).join('');
}

function addToCart(id){
  const item = marketItems.find(i=>i.id===id);
  if(!item) return;
  cart.push(item);
  renderCart();
  toast(`${item.title} añadido al carrito`);
}

function renderCart(){
  const list = el('#cartList');
  if(!list) return;
  if(cart.length===0){
    list.innerHTML = '<li style="color:var(--muted)">Carrito vacío</li>';
    const checkoutBtn = el('#checkoutBtn');
    if(checkoutBtn) checkoutBtn.disabled = true;
    return;
  }
  const checkoutBtn = el('#checkoutBtn');
  if(checkoutBtn) checkoutBtn.disabled = false;
  list.innerHTML = cart.map((c, idx)=>`<li>${escapeHtml(c.title)} — <strong>${escapeHtml(c.price)}</strong> <button class="btn small outline" onclick="removeFromCart(${idx})">Quitar</button></li>`).join('');
}

function removeFromCart(idx){
  cart.splice(idx,1);
  renderCart();
}

function clearCart(){ cart = []; renderCart(); toast('Carrito vaciado'); }
function checkout(){ alert('Simulación: proceso de compra (demo).'); }

/* ---------- Modal perfil / view item ---------- */
function openProfile(id){ /* opcional: si existe perfiles */ }
function closeProfile(){ const m = el('#profileModal'); if(m) m.classList.add('hidden'); }

function viewItem(id){
  const it = marketItems.find(x=>x.id===id);
  if(!it) return;
  const container = el('#profileContent') || el('#modalContent') || el('#noticeContent');
  if(!container) return alert(`${it.title}\nVendedor: ${it.seller}\nPrecio: ${it.price}`);
  container.innerHTML = `
    <div style="display:flex;gap:12px">
      <img src="${it.img}" alt="${escapeHtml(it.title)}" style="width:120px;height:80px;object-fit:cover;border-radius:8px">
      <div>
        <h2 style="margin-bottom:6px">${escapeHtml(it.title)}</h2>
        <p style="color:var(--muted)">Vendedor: <strong>${escapeHtml(it.seller)}</strong></p>
        <p style="font-weight:700;color:var(--brand-blue);margin-top:6px">${escapeHtml(it.price)}</p>
        <div style="margin-top:10px;display:flex;gap:8px;justify-content:flex-end">
          <button class="btn primary small" onclick="addToCart('${it.id}')">Añadir al carrito</button>
          <button class="btn outline small" onclick="closeProfile()">Cerrar</button>
        </div>
      </div>
    </div>
  `;
  const modal = el('#profileModal');
  if(modal) modal.classList.remove('hidden');
}

/* ---------- Notices (opcional) ---------- */
function openNotice(key){
  const data = {
    matricula: { title: 'Apertura de matrícula semestre 2026-1', body: 'La matrícula inicia el 5 de octubre...'},
    feria: { title: 'Feria de emprendimiento', body: 'Inscripciones abiertas...'},
    bienestar: { title: 'Atención psicológica', body: 'Atención presencial y virtual...'}
  };
  const n = data[key];
  const container = el('#noticeContent');
  if(container){
    container.innerHTML = `<h2>${escapeHtml(n.title)}</h2><p style="color:var(--muted);margin-top:6px">${escapeHtml(n.body)}</p>`;
    const modal = el('#noticeModal'); if(modal) modal.classList.remove('hidden');
  } else {
    alert(`${n.title}\n\n${n.body}`);
  }
}
function closeNotice(){ const m = el('#noticeModal'); if(m) m.classList.add('hidden'); }

/* ---------- Chat (widget simple) ---------- */
function initChat(){
  const chatBtn = el('#openChat');
  const chatWidget = el('#chatWidget');
  const closeChat = el('#closeChat');
  const sendChatBtn = el('#sendChat');
  const chatInput = el('#chatInput');
  const chatMessages = el('#chatMessages');

  if(chatBtn && chatWidget){
    chatBtn.addEventListener('click', (e) => { e.stopPropagation(); chatWidget.classList.toggle('hidden'); });
  }
  if(closeChat && chatWidget){
    closeChat.addEventListener('click', () => chatWidget.classList.add('hidden'));
  }
  if(sendChatBtn && chatInput && chatMessages){
    sendChatBtn.addEventListener('click', () => sendMessage(chatInput, chatMessages));
    chatInput.addEventListener('keypress', e => { if(e.key === 'Enter') sendMessage(chatInput, chatMessages); });
  }
}

function sendMessage(input, messages){
  const msg = input.value.trim();
  if(!msg) return;
  const div = document.createElement('div');
  div.className = 'message user';
  div.textContent = msg;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
  input.value = '';

  setTimeout(() => {
    const botDiv = document.createElement('div');
    botDiv.className = 'message bot';
    botDiv.textContent = 'Respuesta (demo): Gracias, recibimos tu mensaje.';
    messages.appendChild(botDiv);
    messages.scrollTop = messages.scrollHeight;
  }, 700);
}

/* ---------- Menú hamburguesa ---------- */
function initHamburger(){
  const hamburgerBtn = el('#hamburgerBtn');
  const mobileNav = el('#mobileNav');
  if(!hamburgerBtn || !mobileNav) return;

  hamburgerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    mobileNav.classList.toggle('hidden');
  });

  // Cerrar al click fuera
  document.addEventListener('click', (e) => {
    if(!mobileNav.contains(e.target) && !hamburgerBtn.contains(e.target)){
      mobileNav.classList.add('hidden');
    }
  });
}

/* ---------- Inicialización ---------- */
document.addEventListener('DOMContentLoaded', () => {
  // Renderiza solo en páginas que tengan los contenedores
  renderPosts();
  renderMarket();
  renderCart();
  initChat();
  initHamburger();
});



