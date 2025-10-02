/* ---------- Utility ---------- */
const el = selector => document.querySelector(selector);
const els = selector => Array.from(document.querySelectorAll(selector));

/* ---------- Datos de ejemplo ---------- */
const examplePosts = [
  { id: 1, author: 'Ana Gómez', avatar: 'https://randomuser.me/api/portraits/women/44.jpg', text: '¿Alguien tiene apuntes de derecho constitucional?', likes: 3, liked: false, time: '2 h' },
  { id: 2, author: 'Juan Pérez', avatar: 'https://randomuser.me/api/portraits/men/32.jpg', text: 'Busco compañeros para proyecto de robótica.', likes: 5, liked: false, time: '5 h' },
];

const marketItems = [
  { id: 'p1', title: 'Libros 1er semestre', img: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=800&auto=format&fit=crop', price: 'COP 50.000', seller: 'Ana Gómez' },
  { id: 'p2', title: 'Asesorías de matemáticas (hora)', img: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?q=80&w=800&auto=format&fit=crop', price: 'COP 20.000', seller: 'Juan Pérez' },
  { id: 'p3', title: 'Calculadora científica', img: 'https://images.unsplash.com/photo-1581091870628-3d8d9bfd7e3a?q=80&w=800&auto=format&fit=crop', price: 'COP 80.000', seller: 'Carla Ruiz' },
];

let cart = [];

/* ---------- Inicialización ---------- */
document.addEventListener('DOMContentLoaded', () => {
  renderPosts();
  renderMarket();
  renderCart();
  initChat();
  initHamburger();
});

/* ---------- Escape HTML ---------- */
function escapeHtml(text){
  const map = { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;' };
  return String(text).replace(/[&<>"']/g, m => map[m]);
}

/* ---------- Chat entre usuarios ---------- */
function initChat(){
  const chatBtn = el('#openChat');
  const chatWidget = el('#chatWidget');
  const closeChat = el('#closeChat');
  const sendChat = el('#sendChat');
  const chatInput = el('#chatInput');
  const chatMessages = el('#chatMessages');

  if(chatBtn && chatWidget){
    chatBtn.addEventListener('click', () => chatWidget.classList.toggle('hidden'));
  }
  if(closeChat && chatWidget){
    closeChat.addEventListener('click', () => chatWidget.classList.add('hidden'));
  }
  if(sendChat && chatInput && chatMessages){
    sendChat.addEventListener('click', () => sendMessage(chatInput, chatMessages));
    chatInput.addEventListener('keypress', e => {
      if(e.key === 'Enter') sendMessage(chatInput, chatMessages);
    });
  }
}

function sendMessage(input, messages){
  const msg = input.value.trim();
  if(!msg) return;
  const div = document.createElement('div');
  div.classList.add('message', 'user');
  div.textContent = msg;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
  input.value = '';

  // Respuesta automática demo
  setTimeout(() => {
    const botDiv = document.createElement('div');
    botDiv.classList.add('message', 'bot');
    botDiv.textContent = "Gracias por tu mensaje 😃";
    messages.appendChild(botDiv);
    messages.scrollTop = messages.scrollHeight;
  }, 800);
}

/* ---------- Menú hamburguesa ---------- */
function initHamburger(){
  const hamburgerBtn = el('#hamburgerBtn');
  const mobileNav = el('#mobileNav');
  if(!hamburgerBtn || !mobileNav) return;

  hamburgerBtn.addEventListener('click', () => mobileNav.classList.toggle('hidden'));

  document.addEventListener('click', e => {
    if(!mobileNav.contains(e.target) && !hamburgerBtn.contains(e.target)){
      mobileNav.classList.add('hidden');
    }
  });
}



