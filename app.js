// ---- Utils ----
const fmt = (n) => n.toLocaleString('pt-BR', {style:'currency', currency:'BRL'});
const el = (sel, root=document) => root.querySelector(sel);
const els = (sel, root=document) => [...root.querySelectorAll(sel)];
const store = {
  get(k, def){ try{ const v = JSON.parse(localStorage.getItem(k)); return v ?? def; } catch{ return def; } },
  set(k, v){ localStorage.setItem(k, JSON.stringify(v)); }
};
const toast = (msg) => {
  const t = el('#toast');
  t.textContent = msg;
  t.style.display = 'block';
  t.style.opacity = '1';
  setTimeout(()=>{ t.style.opacity='0'; setTimeout(()=>{ t.style.display='none' }, 300)}, 1800);
};
const debounce = (fn, ms=300) => { let id; return (...a)=>{ clearTimeout(id); id=setTimeout(()=>fn(...a), ms); } };

// ---- Data ----
const categories = ['Todos', 'Eletrônicos','Moda','Casa e Cozinha','Esportes e Lazer','Beleza','Games'];
const productsSeed = [
  {id:'p1',  name:'Smartphone Pro Max', category:'Eletrônicos', price:4899.90, stock:8,  rating:4.8, sold:721, image:'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1200&auto=format&fit=crop', desc:'Tela OLED 6,7", 256GB, 5G, câmera tripla com estabilização.'},
  {id:'p2',  name:'Fone Bluetooth Noise', category:'Eletrônicos', price:399.90,  stock:22, rating:4.6, sold:1560, image:'https://images.unsplash.com/photo-1518441902110-3f8c5f1e4748?q=80&w=1200&auto=format&fit=crop', desc:'Cancelamento de ruído ativo, 30h de bateria, recarga rápida USB-C.'},
  {id:'p3',  name:'Notebook Ultrafino 14"', category:'Eletrônicos', price:3499.00, stock:5,  rating:4.4, sold:312, image:'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop', desc:'Intel i7, 16GB RAM, SSD 512GB, leve e resistente.'},
  {id:'p4',  name:'Camiseta Básica Premium', category:'Moda', price:59.90, stock:40, rating:4.5, sold:1890, image:'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop', desc:'Algodão penteado 100%, corte confortável e durável.'},
  {id:'p5',  name:'Jaqueta Jeans Unissex', category:'Moda', price:219.90, stock:11, rating:4.7, sold:620, image:'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop', desc:'Jeans resistente, acabamento premium, estilo atemporal.'},
  {id:'p6',  name:'Tênis Esportivo Runner', category:'Esportes e Lazer', price:329.00, stock:18, rating:4.3, sold:1041, image:'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1200&auto=format&fit=crop', desc:'Amortecimento responsivo, leve, ideal para corridas.'},
  {id:'p7',  name:'Liquidificador Turbo 900W', category:'Casa e Cozinha', price:219.00, stock:16, rating:4.2, sold:387, image:'https://images.unsplash.com/photo-1621939514649-280e2ee25f47?q=80&w=1200&auto=format&fit=crop', desc:'6 lâminas inox, copo 2L, várias velocidades.'},
  {id:'p8',  name:'Air Fryer 5L Inox', category:'Casa e Cozinha', price:499.00, stock:9,  rating:4.6, sold:812, image:'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?q=80&w=1200&auto=format&fit=crop', desc:'Crocante com menos óleo, fácil de limpar, display digital.'},
  {id:'p9',  name:'Jogo de Panelas 6pçs', category:'Casa e Cozinha', price:329.90, stock:13, rating:4.1, sold:266, image:'https://images.unsplash.com/photo-1526312426976-593c2e61510c?q=80&w=1200&auto=format&fit=crop', desc:'Revestimento antiaderente, tampas de vidro, cabo soft touch.'},
  {id:'p10', name:'Bicicleta Mountain 29"', category:'Esportes e Lazer', price:2299.00, stock:4, rating:4.5, sold:140, image:'https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1200&auto=format&fit=crop', desc:'Quadro alumínio, 24v, freio a disco hidráulico.'},
  {id:'p11', name:'Bola de Futebol Pro', category:'Esportes e Lazer', price:139.00, stock:30, rating:4.4, sold:932, image:'https://images.unsplash.com/photo-1500479694472-551d1fb6258d?q=80&w=1200&auto=format&fit=crop', desc:'Costura reforçada, tamanho oficial, excelente controle.'},
  {id:'p12', name:'Mochila Impermeável 30L', category:'Esportes e Lazer', price:199.90, stock:21, rating:4.3, sold:504, image:'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop', desc:'Compartimentos inteligentes, resistente à água, zíper selado.'},
  {id:'p13', name:'Hidratante Facial 50ml', category:'Beleza', price:79.90, stock:35, rating:4.6, sold:780, image:'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop', desc:'Hidratação prolongada, ideal para todos os tipos de pele.'},
  {id:'p14', name:'Perfume Clássico 100ml', category:'Beleza', price:289.00, stock:7, rating:4.7, sold:342, image:'https://images.unsplash.com/photo-1585386959984-a415522316f0?q=80&w=1200&auto=format&fit=crop', desc:'Notas amadeiradas, fixação intensa, frasco elegante.'},
  {id:'p15', name:'Console Gamer 1TB', category:'Games', price:3999.00, stock:3, rating:4.8, sold:198, image:'https://images.unsplash.com/photo-1605901309584-818e25960a8b?q=80&w=1200&auto=format&fit=crop', desc:'4K HDR, taxa 120Hz, biblioteca extensa de jogos.'},
  {id:'p16', name:'Controle Sem Fio', category:'Games', price:349.00, stock:17, rating:4.5, sold:615, image:'https://images.unsplash.com/photo-1593642634315-48f5414c3ad9?q=80&w=1200&auto=format&fit=crop', desc:'Resposta tátil, ergonomia premium, bateria longa.'},
  {id:'p17', name:'Cadeira Gamer Ergonômica', category:'Games', price:1199.00, stock:6, rating:4.4, sold:266, image:'https://images.unsplash.com/photo-1595079831058-f7e90c5a1a1b?q=80&w=1200&auto=format&fit=crop', desc:'Apoio lombar, reclínio 170°, base reforçada.'},
  {id:'p18', name:'Teclado Mecânico RGB', category:'Eletrônicos', price:499.00, stock:10, rating:4.6, sold:452, image:'https://images.unsplash.com/photo-1518441902110-3f8c5f1e4748?q=80&w=1200&auto=format&fit=crop', desc:'Switches táteis, iluminação dinâmica, anti-ghosting.'},
];
// Persist estoque inicial se não existir
const inventory = store.get('inventory', null) ?? (() => {
  const inv = {}; productsSeed.forEach(p => inv[p.id] = p.stock); store.set('inventory', inv); return inv;
})();
const products = productsSeed.map(p => ({...p, stock: inventory[p.id] ?? p.stock}));

// ---- State ----
const state = {
  search: '',
  category: 'Todos',
  maxPrice: Math.ceil(Math.max(...products.map(p => p.price))),
  sort: 'relevance',
  cart: store.get('cart', []), // [{id, qty}]
  coupon: store.get('coupon', null), // {code, type, value}
  shipping: store.get('shipping', 'economico'),
  selectedProduct: null,
  checkout: { step:1, method:'cartao', address:null },
};

// ---- Derived helpers ----
const getProduct = id => products.find(p => p.id === id);
const cartItemsExpanded = () => state.cart.map(it => ({...it, product: getProduct(it.id)}));
const cartSubtotal = () => cartItemsExpanded().reduce((s, it)=> s + it.product.price * it.qty, 0);
const shippingCost = (subtotal, method) => {
  if (method === 'retirada') return 0;
  if (method === 'economico') return subtotal >= 250 ? 0 : 15;
  if (method === 'expresso') return 35;
  return 0;
};
const applyCouponCalc = (subtotal, ship, coupon) => {
  if (!coupon) return {discount:0, ship};
  let discount = 0, shipCost = ship;
  if (coupon.code === 'DESC10') discount = subtotal * 0.10;
  if (coupon.code === 'FRETEGRATIS') shipCost = 0;
  if (coupon.code === 'BEMVINDO') discount = subtotal >= 150 ? 20 : 0;
  return {discount, ship:shipCost};
};

// ---- Render Category Chips ----
function renderCategories(){
  const wrap = el('#categoryChips'); wrap.innerHTML = '';
  categories.forEach(cat => {
    const c = document.createElement('button');
    c.className = 'chip' + (state.category===cat?' active':'');
    c.textContent = cat;
    c.onclick = () => { state.category = cat; renderProducts(); highlightChips(); };
    wrap.appendChild(c);
  });
}
function highlightChips(){
  els('.chip', el('#categoryChips')).forEach(ch => {
    ch.classList.toggle('active', ch.textContent === state.category);
  });
}

// ---- Render Hero Picks ----
function renderHeroPicks(){
  const picks = [...products].sort((a,b)=> b.sold - a.sold).slice(0,4);
  const hg = el('#heroGrid'); hg.innerHTML = '';
  picks.forEach(p=>{
    const row = document.createElement('div'); row.className='hero-p';
    row.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <div style="min-width:0">
        <div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${p.name}</div>
        <div class="mini">${fmt(p.price)} • <span style="color:#ffce56">★ ${p.rating.toFixed(1)}</span></div>
      </div>
      <button class="btn" style="margin-left:auto" data-quick-add="${p.id}">Adicionar</button>
    `;
    hg.appendChild(row);
  });
  hg.addEventListener('click', (e)=>{
    const id = e.target?.dataset?.quickAdd;
    if(!id) return;
    addToCart(id, 1);
  });
}

// ---- Render Products ----
function renderProducts(){
  const grid = el('#products');
  grid.setAttribute('aria-busy', 'true');
  const q = state.search.trim().toLowerCase();
  let list = products.filter(p =>
    (state.category==='Todos' || p.category===state.category) &&
    p.price <= state.maxPrice &&
    (p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q))
  );
  if (state.sort==='price-asc') list.sort((a,b)=> a.price - b.price);
  if (state.sort==='price-desc') list.sort((a,b)=> b.price - a.price);
  if (state.sort==='sold-desc') list.sort((a,b)=> b.sold - a.sold);

  grid.innerHTML = '';
  if (list.length===0){
    grid.innerHTML = `<div class="product" style="grid-column:1/-1;align-items:center;justify-content:center;padding:30px;color:var(--muted)">Nenhum produto encontrado. Tente ajustar os filtros.</div>`;
    grid.setAttribute('aria-busy', 'false'); return;
  }

  list.forEach(p=>{
    const maxStock = inventory[p.id] ?? p.stock;
    const oos = maxStock <= 0;
    const card = document.createElement('article'); card.className='product'; card.setAttribute('aria-label', p.name);
    card.innerHTML = `
      <div class="p-img">
        <img src="${p.image}" alt="${p.name}">
        <span class="badge-cat">${p.category}</span>
        ${oos ? `<span class="badge-oos">Esgotado</span>` : ''}
      </div>
      <div class="p-body">
        <h3 class="p-name">${p.name}</h3>
        <p class="p-desc">${p.desc}</p>
        <div class="p-meta">
          <div class="price">${fmt(p.price)}</div>
          <div class="stock">${oos ? 'Esgotado' : `Estoque: ${maxStock}`}</div>
        </div>
        <div style="color:#ffce56;margin-top:6px">★ ${p.rating.toFixed(1)} <span class="mini" style="margin-left:6px;color:var(--muted)">• ${p.sold} vendidos</span></div>
        <div class="p-actions">
          <button class="btn" data-view="${p.id}">Detalhes</button>
          <button class="btn primary" data-add="${p.id}" ${oos?'disabled':''}>Adicionar</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
  grid.setAttribute('aria-busy', 'false');
}

// ---- Search, Sort, Filters ----
function initFilters(){
  const max = state.maxPrice;
  const range = el('#priceRange'); range.max = String(Math.ceil(max/50)*50); range.value = range.max;
  el('#priceRangeLabel').textContent = fmt(Number(range.value));
  range.addEventListener('input', ()=>{
    el('#priceRangeLabel').textContent = fmt(Number(range.value));
    state.maxPrice = Number(range.value);
    renderProducts();
  });
  el('#clearFilters').onclick = ()=>{
    state.search=''; el('#search').value='';
    state.category='Todos'; highlightChips();
    state.sort='relevance'; el('#sortSelect').value='relevance';
    state.maxPrice = Number(range.max); range.value=range.max; el('#priceRangeLabel').textContent=fmt(Number(range.value));
    renderProducts();
  };
  el('#search').addEventListener('input', debounce((e)=>{ state.search = e.target.value; renderProducts(); }, 250));
  el('#sortSelect').addEventListener('change', (e)=>{ state.sort = e.target.value; renderProducts(); });
  el('#scrollToProducts').onclick = () => { window.scrollTo({top: el('#products').offsetTop - 60, behavior:'smooth'}); };
}

// ---- Cart ----
function saveCart(){ store.set('cart', state.cart); }
function updateCartCount(){
  const count = state.cart.reduce((s,it)=> s+it.qty, 0);
  el('#cartCount').textContent = count;
  const sum = cartSubtotal();
  el('#cartSummaryMini').textContent = `${count} item(s) • ${fmt(sum)}`;
}
function addToCart(id, qty=1){
  const available = inventory[id] ?? 0;
  const inCart = state.cart.find(it => it.id===id)?.qty ?? 0;
  if (inCart + qty > available){
    toast('Quantidade excede o estoque disponível.');
    return;
  }
  const item = state.cart.find(it => it.id===id);
  if (item) item.qty += qty; else state.cart.push({id, qty});
  saveCart(); updateCartCount(); renderCart();
  toast('Adicionado ao carrinho!');
}
function setQty(id, qty){
  const available = inventory[id] ?? 0;
  if (qty <= 0){ state.cart = state.cart.filter(it => it.id!==id); }
  else if (qty > available){ toast('Sem estoque suficiente.'); return; }
  else { const it = state.cart.find(i=>i.id===id); if(it) it.qty = qty; }
  saveCart(); updateCartCount(); renderCart();
}
function renderCart(){
  const wrap = el('#cartItems'); wrap.innerHTML='';
  const items = cartItemsExpanded();
  if (items.length===0){
    wrap.innerHTML = `<div class="mini" style="text-align:center;color:var(--muted)">Seu carrinho está vazio.</div>`;
  } else {
    items.forEach(({id, qty, product:p})=>{
      const row = document.createElement('div'); row.className='cart-item';
      row.innerHTML = `
        <img src="${p.image}" alt="${p.name}" style="width:64px;height:64px;object-fit:cover;border-radius:10px">
        <div style="min-width:0">
          <div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${p.name}</div>
          <div class="mini" style="color:#b3c6e6">${fmt(p.price)} • Estoque: ${inventory[p.id] ?? 0}</div>
          <div class="qty" style="margin-top:6px">
            <button data-dec="${id}">−</button>
            <div style="min-width:34px;text-align:center">${qty}</div>
            <button data-inc="${id}">+</button>
            <button class="btn" style="margin-left:auto;padding:6px 10px" data-remove="${id}">Remover</button>
          </div>
        </div>
        <div style="text-align:right">
          <div><strong>${fmt(p.price * qty)}</strong></div>
        </div>
      `;
      wrap.appendChild(row);
    });
  }

  // Totals
  const subtotal = cartSubtotal();
  const ship = shippingCost(subtotal, state.shipping);
  const {discount, ship:shipAfter} = applyCouponCalc(subtotal, ship, state.coupon);
  const total = Math.max(0, subtotal + shipAfter - discount);

  el('#subtotalLabel').textContent = fmt(subtotal);
  el('#shippingLabel').textContent = shipAfter===0 ? 'Grátis' : fmt(shipAfter);
  el('#discountLabel').textContent = discount ? `- ${fmt(discount)}` : '—';
  el('#totalLabel').textContent = fmt(total);
  // Persist extras
  store.set('coupon', state.coupon);
  store.set('shipping', state.shipping);
}

function cartEvents(){
  el('#openCart').onclick = ()=> openDrawer(true);
  els('[data-close="cart"]').forEach(btn => btn.onclick = ()=> openDrawer(false));
  el('#cartDrawer').addEventListener('click', (e)=>{
    const t = e.target;
    const idDec = t?.dataset?.dec, idInc = t?.dataset?.inc, idRem = t?.dataset?.remove;
    if (idDec){ const it = state.cart.find(i=>i.id===idDec); setQty(idDec, (it?.qty ?? 1)-1); }
    if (idInc){ const it = state.cart.find(i=>i.id===idInc); setQty(idInc, (it?.qty ?? 0)+1); }
    if (idRem){ setQty(idRem, 0); }
  });
  el('#applyCoupon').onclick = ()=>{
    const code = el('#couponInput').value.trim().toUpperCase();
    if (!code){ state.coupon = null; renderCart(); toast('Cupom removido.'); return; }
    const ok = ['DESC10','FRETEGRATIS','BEMVINDO'].includes(code);
    if (!ok){ toast('Cupom inválido.'); return; }
    state.coupon = {code};
    renderCart();
    toast('Cupom aplicado!');
  };
  el('#shippingSelect').value = state.shipping;
  el('#shippingSelect').onchange = (e)=>{ state.shipping = e.target.value; renderCart(); };
  el('#checkoutBtn').onclick = ()=> {
    if (state.cart.length===0) { toast('Seu carrinho está vazio.'); return; }
    openCheckout(true);
  };
}
function openDrawer(open){
  el('#cartDrawer').classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

// ---- Product Modal ----
function productModalEvents(){
  els('[data-close="product"]').forEach(btn => btn.onclick = ()=> openProduct(false));
  el('#products').addEventListener('click', (e)=>{
    const idView = e.target?.dataset?.view;
    const idAdd = e.target?.dataset?.add;
    if (idView){ showProduct(idView); }
    if (idAdd){ addToCart(idAdd, 1); }
  });
}
function openProduct(open){
  el('#productModal').classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
}
function showProduct(id){
  const p = getProduct(id); if (!p) return;
  state.selectedProduct = p;
  el('#pdImage').src = p.image;
  el('#pdImage').alt = p.name;
  el('#pdName').textContent = p.name;
  el('#pdCategory').textContent = p.category;
  el('#pdDesc').textContent = p.desc;
  el('#pdPrice').textContent = fmt(p.price);
  el('#pdStock').textContent = (inventory[p.id] ?? 0) > 0 ? `Estoque: ${inventory[p.id]}` : 'Esgotado';
  el('#pdRatingText').textContent = `(${p.rating.toFixed(1)} de 5)`;
  openProduct(true);
}
function productModalButtons(){
  el('#pdAdd').onclick = ()=>{
    if(!state.selectedProduct) return;
    addToCart(state.selectedProduct.id, 1);
  };
  el('#pdBuy').onclick = ()=>{
    if(!state.selectedProduct) return;
    if ((inventory[state.selectedProduct.id] ?? 0) <= 0) { toast('Produto esgotado.'); return; }
    // Clear cart and add only this product, then open checkout
    state.cart = [{id: state.selectedProduct.id, qty: 1}];
    saveCart(); updateCartCount(); renderCart();
    openProduct(false);
    openCheckout(true);
  };
}

// ---- Checkout ----
function openCheckout(open){
  el('#checkoutModal').classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
  if (open){ gotoStep(1); setupPix(); }
}
function gotoStep(n){
  state.checkout.step = n;
  els('.step').forEach(s => s.classList.toggle('active', Number(s.dataset.step)===n));
  els('#step1,#step2,#step3,#step4').forEach(sec => sec.style.display='none');
  el('#step'+n).style.display='block';
}
function checkoutEvents(){
  els('[data-close="checkout"]').forEach(btn => btn.onclick = ()=> openCheckout(false));
  // Step 1 -> 2
  el('#toStep2').onclick = ()=>{
    const addr = {
      nome: el('#inNome').value.trim(),
      email: el('#inEmail').value.trim(),
      fone: el('#inFone').value.trim(),
      cep: el('#inCEP').value.trim(),
      endereco: el('#inEndereco').value.trim(),
      cidade: el('#inCidade').value.trim(),
      uf: el('#inUF').value
    };
    if (!addr.nome || !addr.email || !addr.cep || !addr.endereco || !addr.cidade || !addr.uf){
      toast('Preencha os campos obrigatórios.'); return;
    }
    state.checkout.address = addr;
    gotoStep(2);
  };
  el('#backTo1').onclick = ()=> gotoStep(1);

  // Payment tabs
  els('.pm').forEach(pm => pm.onclick = ()=>{
    els('.pm').forEach(x=>x.classList.remove('active'));
    pm.classList.add('active');
    state.checkout.method = pm.dataset.method;
    el('#payCartao').style.display = (state.checkout.method==='cartao')?'block':'none';
    el('#payPIX').style.display = (state.checkout.method==='pix')?'block':'none';
    el('#payBoleto').style.display = (state.checkout.method==='boleto')?'block':'none';
    if (state.checkout.method==='pix') setupPix();
    if (state.checkout.method==='boleto') setupBoleto();
  });

  // Step 2 -> 3
  el('#toStep3').onclick = ()=>{
    if (state.checkout.method==='cartao'){
      const ok = validateCard();
      if (!ok){ el('#ccError').style.display='block'; return; }
      el('#ccError').style.display='none';
    }
    renderReview();
    gotoStep(3);
  };
  el('#backTo2').onclick = ()=> gotoStep(2);

  // Finish
  el('#finishOrder').onclick = async ()=>{
    el('#processingNote').style.display='block';
    await new Promise(r=>setTimeout(r, 1400)); // simula processamento
    processOrder();
    el('#processingNote').style.display='none';
    gotoStep(4);
  };
  el('#finishClose').onclick = ()=>{
    openCheckout(false);
    openDrawer(false);
  };
}
// Payment helpers
function onlyDigits(s){ return s.replace(/\D+/g, ''); }
function luhn(num){
  let sum=0, dbl=false;
  for(let i=num.length-1;i>=0;i--){
    let d = Number(num[i]); if(dbl){ d=d*2; if(d>9)d-=9; } sum+=d; dbl=!dbl;
  }
  return sum%10===0;
}
function validateCard(){
  const number = onlyDigits(el('#ccNumber').value);
  const expiry = el('#ccExpiry').value.trim();
  const cvv = onlyDigits(el('#ccCVV').value);
  const name = el('#ccName').value.trim();
  if (number.length<13 || !luhn(number)) return false;
  const m = /^(\d{2})\/(\d{2})$/.exec(expiry); if(!m) return false;
  const mm = +m[1], yy = +m[2]; if (mm<1 || mm>12) return false;
  if (cvv.length<3 || cvv.length>4) return false;
  if (!name) return false;
  return true;
}
function setupPix(){
  const total = computeTotals().total;
  const code = `00020126580014BR.GOV.BCB.PIX0114+5511999999995204000053039865407${(total).toFixed(2).replace('.', '')}5802BR5920Loja Virtual Demo6009Sao Paulo62070503***6304ABCD`;
  el('#pixCode').textContent = code;
  el('#pixQR').src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(code)}`;
}
function setupBoleto(){
  const total = computeTotals().total;
  const base = '34191.79001 01043.510047 91020.150008 4 ';
  const cents = Math.round(total*100).toString().padStart(10,'0'); // 10 digits
  el('#boletoCode').textContent = base + cents;
}
el('#copyPix').onclick = ()=> { navigator.clipboard.writeText(el('#pixCode').textContent); toast('Código PIX copiado!'); };
el('#copyBoleto').onclick = ()=> { navigator.clipboard.writeText(el('#boletoCode').textContent); toast('Linha digitável copiada!'); };

// Review rendering
function computeTotals(){
  const subtotal = cartSubtotal();
  const ship0 = shippingCost(subtotal, state.shipping);
  const {discount, ship} = applyCouponCalc(subtotal, ship0, state.coupon);
  const total = Math.max(0, subtotal + ship - discount);
  return {subtotal, ship, discount, total};
}
function renderReview(){
  const list = el('#reviewList'); list.innerHTML='';
  cartItemsExpanded().forEach(({product:p, qty})=>{
    const row = document.createElement('div');
    row.style.cssText = 'display:flex;gap:10px;align-items:center;background:#0d1422;border:1px solid #1e2e47;border-radius:12px;padding:8px';
    row.innerHTML = `<img src="${p.image}" alt="${p.name}" style="width:52px;height:52px;border-radius:10px;object-fit:cover">
      <div style="flex:1;min-width:0">
        <div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${p.name}</div>
        <div class="mini" style="color:#b3c6e6">Qtd: ${qty}</div>
      </div>
      <div><strong>${fmt(p.price * qty)}</strong></div>`;
    list.appendChild(row);
  });
  const {subtotal, ship, discount, total} = computeTotals();
  el('#revSubtotal').textContent = fmt(subtotal);
  el('#revShipping').textContent = ship===0 ? 'Grátis' : fmt(ship);
  el('#revDiscount').textContent = discount ? `- ${fmt(discount)}` : '—';
  el('#revTotal').textContent = fmt(total);
}
function processOrder(){
  // Debita estoque
  state.cart.forEach(({id, qty})=>{
    inventory[id] = Math.max(0, (inventory[id] ?? 0) - qty);
  });
  store.set('inventory', inventory);
  // Salva pedido
  const orderId = 'LV-' + Date.now().toString(36).toUpperCase();
  const order = {
    id: orderId,
    items: cartItemsExpanded().map(({product:p, qty})=>({id:p.id,name:p.name,price:p.price,qty})),
    totals: computeTotals(),
    address: state.checkout.address,
    method: state.checkout.method,
    createdAt: new Date().toISOString(),
    status: state.checkout.method==='boleto' ? 'Aguardando pagamento' : 'Pago'
  };
  const orders = store.get('orders', []); orders.push(order); store.set('orders', orders);
  // Limpa carrinho
  state.cart = []; saveCart(); updateCartCount(); renderCart();
  // Atualiza lista de produtos (estoque)
  products.forEach(p => p.stock = inventory[p.id] ?? p.stock);
  renderProducts();
  el('#orderId').textContent = order.id;
  toast('Pedido realizado com sucesso!');
}

// ---- Demo PIX from Hero ----
el('#openPixDemo').onclick = ()=>{
  if (state.cart.length===0){
    // adiciona algo barato para demo
    addToCart(products[1].id, 1);
  }
  openCheckout(true);
  gotoStep(2);
  // ativa PIX
  els('.pm').forEach(x=>x.classList.remove('active'));
  const pixBtn = els('.pm').find(x=>x.dataset.method==='pix'); pixBtn.classList.add('active');
  state.checkout.method='pix';
  el('#payCartao').style.display='none';
  el('#payPIX').style.display='block';
  el('#payBoleto').style.display='none';
  setupPix();
};

// ---- Init ----
function init(){
  renderCategories();
  renderHeroPicks();
  initFilters();
  renderProducts();
  updateCartCount();
  renderCart();
  cartEvents();
  productModalEvents();
  productModalButtons();
  checkoutEvents();

  // Global close handlers (backdrop)
  document.addEventListener('click', (e)=>{
    if (e.target?.dataset?.close === 'cart') openDrawer(false);
    if (e.target?.dataset?.close === 'product') openProduct(false);
    if (e.target?.dataset?.close === 'checkout') openCheckout(false);
  });

  // Keyboard ESC to close modals/drawer
  document.addEventListener('keydown', (e)=>{
    if (e.key === 'Escape'){
      openDrawer(false); openProduct(false); openCheckout(false);
    }
  });
}
init();