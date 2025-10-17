// Datos del menú estructurados por categorías > subcategorías > grupos > items
// Incluye ejemplos: Bebidas (Limonadas, Sabores cítricos), Carnes (por tipo y método), Entradas, Postres.

const DATA = {
  recomendadosIds: [
    'plato_lomo_pimienta', 'plato_salm_sitrus', 'bebida_limo_coco',
    'postre_cheesecake', 'entrada_ceviche', 'plato_costillas_bbq', 'pizza_margarita', 'pasta_carbonara'
  ],
  categorias: [
    {
      id: 'bebidas',
      nombre: 'Bebidas',
      descripcion: 'Refrescantes para cada gusto: limonadas, cítricos y más.',
      subcategorias: [
        {
          id: 'limonadas',
          nombre: 'Limonadas',
          descripcion: 'Clásicas, de coco y sabores.',
          grupos: [
            {
              id: 'clasicas',
              nombre: 'Clásicas',
              items: [
                { id: 'bebida_limo_nat', nombre: 'Limonada Natural', descripcion: 'Refrescante, limón fresco y azúcar.', precio: 8000, imagen: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=1200&auto=format&fit=crop' },
                { id: 'bebida_limo_menta', nombre: 'Limonada con Menta', descripcion: 'Toque herbal y refrescante.', precio: 9000, imagen: 'https://images.unsplash.com/photo-1568572933382-74d440642117?q=80&w=1200&auto=format&fit=crop' },
                { id: 'bebida_limo_fresa', nombre: 'Limonada de Fresa', descripcion: 'Frutal y fresca.', precio: 11000, imagen: 'https://images.unsplash.com/photo-1564135624576-c5c88640f235?q=80&w=1200&auto=format&fit=crop' },
              ]
            },
            {
              id: 'cremosas',
              nombre: 'Cremosas',
              items: [
                { id: 'bebida_limo_coco', nombre: 'Limonada de Coco', descripcion: 'Suave y cremosa con coco.', precio: 12000, imagen: 'https://images.unsplash.com/photo-1542996966-2e31c00bae27?q=80&w=1200&auto=format&fit=crop' },
                { id: 'bebida_limo_pitaya', nombre: 'Limonada de Pitaya', descripcion: 'Colorida y tropical.', precio: 13000, imagen: 'https://images.unsplash.com/photo-1551934262-db2d7dd517a8?q=80&w=1200&auto=format&fit=crop' },
                { id: 'bebida_limo_mango', nombre: 'Limonada de Mango Cremosa', descripcion: 'Dulce y aterciopelada.', precio: 13000, imagen: 'https://images.unsplash.com/photo-1556679346-6f1b3b4136c2?q=80&w=1200&auto=format&fit=crop' },
              ]
            },
            {
              id: 'citricos',
              nombre: 'Sabores Cítricos',
              items: [
                { id: 'bebida_cit_lulo', nombre: 'Limonada de Lulo', descripcion: 'Cítrica con toque andino.', precio: 11000, imagen: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?q=80&w=1200&auto=format&fit=crop' },
                { id: 'bebida_cit_mandarina', nombre: 'Naranjada-Mandarina', descripcion: 'Dulce-cítrica, muy refrescante.', precio: 11000, imagen: 'https://images.unsplash.com/photo-1542444459-db63c4e9606e?q=80&w=1200&auto=format&fit=crop' },
                { id: 'bebida_cit_maracuya', nombre: 'Limonada de Maracuyá', descripcion: 'Ácida y aromática.', precio: 12000, imagen: 'https://images.unsplash.com/photo-1562059390-a761a084768e?q=80&w=1200&auto=format&fit=crop' },
              ]
            },
          ]
        },
        {
          id: 'gaseosas',
          nombre: 'Gaseosas y Aguas',
          descripcion: 'Clásicos en botella o lata.',
          grupos: [
            {
              id: 'gaseosas',
              nombre: 'Gaseosas',
              items: [
                { id: 'bebida_gas_cola', nombre: 'Cola', descripcion: 'Botella 400 ml.', precio: 7000, imagen: 'https://images.unsplash.com/photo-1600275669283-4d50ae307f80?q=80&w=1200&auto=format&fit=crop' },
                { id: 'bebida_gas_naranja', nombre: 'Naranja', descripcion: 'Botella 400 ml.', precio: 7000, imagen: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?q=80&w=1200&auto=format&fit=crop' },
                { id: 'bebida_gas_limon', nombre: 'Lima-Limón', descripcion: 'Botella 400 ml.', precio: 7000, imagen: 'https://images.unsplash.com/photo-1604909052698-c7f7e55fef2b?q=80&w=1200&auto=format&fit=crop' },
              ]
            },
            {
              id: 'aguas',
              nombre: 'Aguas',
              items: [
                { id: 'bebida_agua_nat', nombre: 'Agua Natural', descripcion: 'Botella 600 ml.', precio: 5000, imagen: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?q=80&w=1200&auto=format&fit=crop' },
                { id: 'bebida_agua_gas', nombre: 'Agua con Gas', descripcion: 'Botella 600 ml.', precio: 6000, imagen: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?q=80&w=1200&auto=format&fit=crop' },
              ]
            },
          ]
        }
      ]
    },
    {
      id: 'carnes',
      nombre: 'Carnes',
      descripcion: 'Cortes seleccionados por tipo y método de cocción.',
      subcategorias: [
        {
          id: 'res',
          nombre: 'Ress',
          descripcion: 'Cortes de res y salsas.aa',
          grupos: [
            {
              id: 'plancha',
              nombre: 'A la plancha',
              items: [
                { id: 'plato_lomo_pimienta', nombre: 'Lomo en Salsa Pimienta', descripcion: 'Lomo fino con salsa cremosa de pimienta.', precio: 37000, imagen: 'https://images.unsplash.com/photo-1558030006-4506756b3576?q=80&w=1200&auto=format&fit=crop' },
                { id: 'plato_bife_chimichurri', nombre: 'Bife con Chimichurri', descripcion: 'Corte jugoso con hierbas.', precio: 36000, imagen: 'https://images.unsplash.com/photo-1606756790138-261d2b21cd30?q=80&w=1200&auto=format&fit=crop' },
                { id: 'plato_churrasco', nombre: 'Churrasco', descripcion: 'Corte ancho a la plancha.', precio: 39000, imagen: 'https://images.unsplash.com/photo-1553163147-622ab57be1c3?q=80&w=1200&auto=format&fit=crop' },
              ]
            },
            {
              id: 'brasa',
              nombre: 'A la brasa',
              items: [
                { id: 'plato_costillas_bbq', nombre: 'Costillas BBQ', descripcion: 'Glaseadas y ahumadas lentamente.', precio: 42000, imagen: 'https://images.unsplash.com/photo-1603048297172-c92544798d5a?q=80&w=1200&auto=format&fit=crop' },
                { id: 'plato_punta_anca', nombre: 'Punta de Anca', descripcion: 'Asado a término.', precio: 39000, imagen: 'https://images.unsplash.com/photo-1615937691194-97dbd3f31fd9?q=80&w=1200&auto=format&fit=crop' },
              ]
            }
          ]
        },
        {
          id: 'cerdo',
          nombre: 'Cerdo',
          descripcion: 'Jugoso y sabroso.',
          grupos: [
            {
              id: 'horno',
              nombre: 'Al horno',
              items: [
                { id: 'plato_bondiola', nombre: 'Bondiola al Horno', descripcion: 'Lenta cocción, salsa de la casa.', precio: 36000, imagen: 'https://images.unsplash.com/photo-1604085573001-9a8f3a4e9fb4?q=80&w=1200&auto=format&fit=crop' },
              ]
            },
            {
              id: 'salteado',
              nombre: 'Salteados',
              items: [
                { id: 'plato_salteado_cerdo', nombre: 'Salteado Oriental de Cerdo', descripcion: 'Verduras crujientes y salsa teriyaki.', precio: 34000, imagen: 'https://images.unsplash.com/photo-1604908812147-bb8e76b1be70?q=80&w=1200&auto=format&fit=crop' },
              ]
            }
          ]
        },
        {
          id: 'pollo',
          nombre: 'Pollo',
          descripcion: 'Preparaciones clásicas y modernas.',
          grupos: [
            {
              id: 'grill',
              nombre: 'A la parrilla',
              items: [
                { id: 'plato_pechuga_parrilla', nombre: 'Pechuga a la Parrilla', descripcion: 'Con hierbas y limón.', precio: 29000, imagen: 'https://images.unsplash.com/photo-1553160343-4f8b2120d1b3?q=80&w=1200&auto=format&fit=crop' },
                { id: 'plato_alitas_bbq', nombre: 'Alitas BBQ', descripcion: 'Acompañadas de vegetales.', precio: 27000, imagen: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=1200&auto=format&fit=crop' },
                { id: 'plato_brochetas_pollo', nombre: 'Brochetas de Pollo', descripcion: 'Con vegetales y adobo de la casa.', precio: 28000, imagen: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=1200&auto=format&fit=crop' },
              ]
            },
            {
              id: 'empanizado',
              nombre: 'Empanizados',
              items: [
                { id: 'plato_milanesa_pollo', nombre: 'Milanesa de Pollo', descripcion: 'Crujiente y dorada.', precio: 30000, imagen: '' },
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'pescados',
      nombre: 'Pescados y Mariscos',
      descripcion: 'Del mar a tu mesa.',
      subcategorias: [
        {
          id: 'pescado',
          nombre: 'Pescado',
          descripcion: 'Filetes y preparaciones.',
          grupos: [
            {
              id: 'sarten',
              nombre: 'A la sartén',
              items: [
                { id: 'plato_salm_sitrus', nombre: 'Salmón Cítricos', descripcion: 'Con salsa de naranja y limón.', precio: 45000, imagen: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop' },
                { id: 'plato_roballo_mantequilla', nombre: 'Róbalo a la Mantequilla', descripcion: 'Fresco y delicado.', precio: 43000, imagen: 'https://images.unsplash.com/photo-1619715800418-58fec7b6b629?q=80&w=1200&auto=format&fit=crop' },
                { id: 'plato_trucha_almendras', nombre: 'Trucha a la Almendra', descripcion: 'Crujiente y aromática.', precio: 42000, imagen: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop' },
              ]
            }
          ]
        },
        {
          id: 'mariscos',
          nombre: 'Mariscos',
          descripcion: 'Especialidades del mar.',
          grupos: [
            {
              id: 'frio',
              nombre: 'Fríos',
              items: [
                { id: 'entrada_ceviche', nombre: 'Ceviche de Camarón', descripcion: 'Cítrico, cebolla morada, cilantro.', precio: 28000, imagen: 'https://images.unsplash.com/photo-1604908176997-43162d0d2575?q=80&w=1200&auto=format&fit=crop' },
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'entradas',
      nombre: 'Entradas',
      descripcion: 'Para abrir el apetito.',
      subcategorias: [
        {
          id: 'clasicas',
          nombre: 'Clásicas',
          grupos: [
            {
              id: 'fritas',
              nombre: 'Fritas',
              items: [
                { id: 'entrada_yucas', nombre: 'Yucas Fritas', descripcion: 'Crujientes con alioli.', precio: 12000, imagen: 'https://images.unsplash.com/photo-1604908553984-abe6fd5f34c9?q=80&w=1200&auto=format&fit=crop' },
                { id: 'entrada_papas', nombre: 'Papas Rústicas', descripcion: 'Hierbas y sal marina.', precio: 11000, imagen: 'https://images.unsplash.com/photo-1546549039-49bfd014f3b0?q=80&w=1200&auto=format&fit=crop' },
                { id: 'entrada_tequenos', nombre: 'Tequeños', descripcion: 'Palitos de queso crujientes.', precio: 15000, imagen: 'https://images.unsplash.com/photo-1601312375129-5c0ae6755c25?q=80&w=1200&auto=format&fit=crop' },
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'postres',
      nombre: 'Postres',
      descripcion: 'El final perfecto.',
      subcategorias: [
        {
          id: 'clasicos',
          nombre: 'Clásicos',
          grupos: [
            {
              id: 'horneados',
              nombre: 'Horneados',
              items: [
                { id: 'postre_cheesecake', nombre: 'Cheesecake de Frutos Rojos', descripcion: 'Cremoso y balanceado.', precio: 15000, imagen: 'https://images.unsplash.com/photo-1544378730-8b5104b3d090?q=80&w=1200&auto=format&fit=crop' },
                { id: 'postre_brownie', nombre: 'Brownie con Helado', descripcion: 'Caliente y frío, combinación perfecta.', precio: 16000, imagen: 'https://images.unsplash.com/photo-1541976076758-347942db1970?q=80&w=1200&auto=format&fit=crop' },
                { id: 'postre_tiramisu', nombre: 'Tiramisú', descripcion: 'Clásico italiano con café.', precio: 17000, imagen: 'https://images.unsplash.com/photo-1508737804141-4c3b688e2546?q=80&w=1200&auto=format&fit=crop' },
              ]
            }
          ]
        }
      ]
    }
  ]
};

// Utilidades de render
function money(n){
  return new Intl.NumberFormat('es-CO',{ style:'currency', currency:'COP', maximumFractionDigits: 0 }).format(n);
}

function el(tag, attrs={}, ...children){
  const node = document.createElement(tag);
  for(const [k,v] of Object.entries(attrs)){
    if(k === 'class') node.className = v;
    else if(k === 'html') node.innerHTML = v;
    else if(k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v);
  }
  for(const c of children){
    if(c == null) continue;
    node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
  }
  return node;
}

function renderRecomendados(){
  const cont = document.getElementById('recomendados');
  if(!cont) return;
  cont.innerHTML = '';

  const mapa = {};
  for(const cat of DATA.categorias){
    for(const sub of cat.subcategorias){
      for(const g of sub.grupos){
        for(const it of g.items){
          mapa[it.id] = { ...it, categoria: cat.nombre };
        }
      }
    }
  }

  DATA.recomendadosIds.forEach(id => {
    const item = mapa[id];
    if(!item) return;
    cont.appendChild(cardProducto(item));
  });
}

function badge(texto, clase=''){
  return el('span', { class: `badge ${clase}` }, texto);
}

function cardProducto(item){
  return el('article', { class: 'card' },
    el('div', { class: 'media', role: 'img', 'aria-label': item.nombre, style: item.imagen ? `background-image:url('${item.imagen}')` : '' }),
    el('div', { class: 'body' },
      el('h3', {}, item.nombre),
      el('p', {}, item.descripcion || ''),
      el('div', { class: 'badges' }, badge(item.categoria, 'accent')),
      el('div', { class: 'price' }, money(item.precio))
    )
  );
}

function renderMenu(){
  const raiz = document.getElementById('menu-categorias');
  const side = document.getElementById('menu-sidebar');
  if(!raiz) return;
  raiz.innerHTML = '';
  if(side) side.innerHTML = '';

  DATA.categorias.forEach((cat, idx) => {
    const item = el('div', { class: 'acc-item', id: `cat-${cat.id}` });
    const toggle = el('button', { class: 'acc-toggle', 'aria-expanded': idx===0 ? 'true' : 'false' },
      el('span', {}, cat.nombre),
      el('span', { class: 'desc' }, cat.descripcion || '')
    );
    const panel = el('div', { class: 'acc-panel', 'data-open': idx===0 ? 'true' : 'false' });

    toggle.addEventListener('click', () => {
      const isOpen = panel.getAttribute('data-open') === 'true';
      panel.setAttribute('data-open', String(!isOpen));
      toggle.setAttribute('aria-expanded', String(!isOpen));
    });

    // Subcategorías
    const subAcc = el('div', { class: 'sub-accordion' });
    for(const sub of cat.subcategorias){
      const subWrap = el('div');
      const subToggle = el('button', { class: 'sub-acc-toggle', 'aria-expanded': 'false' },
        el('span', {}, sub.nombre),
        el('span', { class: 'desc' }, sub.descripcion || '')
      );
      const subPanel = el('div', { class: 'sub-acc-panel', 'data-open': 'false' });

      subToggle.addEventListener('click', () => {
        const open = subPanel.getAttribute('data-open') === 'true';
        subPanel.setAttribute('data-open', String(!open));
        subToggle.setAttribute('aria-expanded', String(!open));
      });

      // Grupos dentro de subcategoría
      for(const grupo of sub.grupos){
        const grupoTitle = el('h3', { style: 'margin: 0.4rem 0 0.2rem; font-size: 1rem;' }, grupo.nombre);
        const grid = el('div', { class: 'product-grid' });
        for(const it of grupo.items){
          grid.appendChild(productCard(it));
        }
        subPanel.appendChild(grupoTitle);
        subPanel.appendChild(grid);
      }

      subWrap.appendChild(subToggle);
      subWrap.appendChild(subPanel);
      subAcc.appendChild(subWrap);
    }

    panel.appendChild(subAcc);
    item.appendChild(toggle);
    item.appendChild(panel);
    raiz.appendChild(item);

    // Sidebar
    if(side){
      const btn = el('button', { class: `sidebar-btn ${idx===0?'active':''}`, onclick: () => {
        document.querySelectorAll('.sidebar-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const target = document.getElementById(`cat-${cat.id}`);
        if(target){
          // Abrir panel si está cerrado
          const tgl = target.querySelector('.acc-toggle');
          const pnl = target.querySelector('.acc-panel');
          if(pnl && tgl){ pnl.setAttribute('data-open','true'); tgl.setAttribute('aria-expanded','true'); }
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } }, cat.nombre);
      const li = el('li', {});
      li.appendChild(btn);
      side.appendChild(li);
    }
  });
}

function productCard(item){
  return el('article', { class: 'product-card' },
    el('div', { class: 'media', role: 'img', 'aria-label': item.nombre, style: item.imagen ? `background-image:url('${item.imagen}')` : '' }),
    el('div', { class: 'body' },
      el('h4', {}, item.nombre),
      el('p', {}, item.descripcion || ''),
      el('div', { class: 'price' }, money(item.precio))
    )
  );
}

// Render de cuadrícula de categorías en menu.html
function renderCategoriasGrid(){
  const grid = document.getElementById('categorias-grid');
  if(!grid) return;
  grid.innerHTML = '';
  const images = getCategoriaImages();
  DATA.categorias.forEach(cat => {
    const url = `category.html?id=${encodeURIComponent(cat.id)}`;
    const card = el('a', { class: 'cat-card', href: url, title: cat.nombre },
      el('div', { class: 'bg', style: `background-image:url('${images[cat.id] || images.__default}');` }),
      el('div', { class: 'overlay' }),
      el('div', { class: 'label' }, cat.nombre)
    );
    grid.appendChild(card);
  });
}

function getCategoriaImages(){
  return {
    bebidas: 'https://images.unsplash.com/photo-1546177461-88a0131bb60b?q=80&w=1200&auto=format&fit=crop',
    carnes: 'https://images.unsplash.com/photo-1604909052698-c7f7e55fef2b?q=80&w=1200&auto=format&fit=crop',
    pescados: 'https://images.unsplash.com/photo-1516683037151-9d526f3f6fa4?q=80&w=1200&auto=format&fit=crop',
    entradas: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop',
    postres: 'https://images.unsplash.com/photo-1600326145359-8bf803d1d4be?q=80&w=1200&auto=format&fit=crop',
    __default: 'https://images.unsplash.com/photo-1541542684-4a6e4e5a1c87?q=80&w=1200&auto=format&fit=crop'
  };
}

// Render pantalla de categoría en category.html
function renderCategoriaPage(){
  const wrap = document.getElementById('categoria-wrap');
  if(!wrap) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const cat = DATA.categorias.find(c => c.id === id) || DATA.categorias[0];
  const images = getCategoriaImages();

  // Hero de la categoría
  const hero = el('div', { class: 'cat-hero' },
    el('div', { class: 'bg', style: `background-image:url('${images[cat.id] || images.__default}');` }),
    el('div', { class: 'overlay' }),
    el('div', { class: 'inner' },
      el('h1', {}, cat.nombre),
      el('p', {}, cat.descripcion || '')
    )
  );

  // Barra de filtros por subcategoría (Tipos)
  const filtersBar = el('div', { class: 'filters', style: 'display:flex;gap:8px;flex-wrap:wrap;margin:12px 0;' });
  let currentSub = '';

  function makePill(label, subId){
    const active = (subId || '') === (currentSub || '');
    const btn = el('button', {
      class: 'badge',
      'data-id': subId || '',
      role: 'button',
      'aria-pressed': String(active),
      style: `cursor:pointer;${active?'background:#ffedd5;border-color:#fb923c;color:#9a3412;':''}`,
      onclick: () => { currentSub = subId || ''; renderContent(); }
    }, label);
    return btn;
  }

  const content = el('div', { class: 'categoria-content' });

  function renderContent(){
    // Actualizar estilos activos de los filtros
    filtersBar.querySelectorAll('button.badge').forEach(b => {
      const active = (b.getAttribute('data-id') || '') === (currentSub || '');
      b.setAttribute('aria-pressed', String(active));
      b.style.background = active ? '#ffedd5' : '#fff7ed';
      b.style.borderColor = active ? '#fb923c' : 'var(--border)';
      b.style.color = active ? '#9a3412' : '#0b1220';
    });

    // Render del contenido según filtro
    content.innerHTML = '';
    const subs = currentSub ? cat.subcategorias.filter(s => s.id === currentSub) : cat.subcategorias;
    subs.forEach(sub => {
      const subTitle = el('h2', { style: 'margin: 1rem 0 .3rem; font-size: 1.2rem; color: var(--primary-700);' }, sub.nombre);
      content.appendChild(subTitle);
      sub.grupos.forEach(gr => {
        const groupTitle = el('h3', { style: 'margin: .4rem 0 .2rem; font-size: 1rem;' }, gr.nombre);
        const grid = el('div', { class: 'product-grid' });
        gr.items.forEach(it => grid.appendChild(productCard(it)));
        content.appendChild(groupTitle);
        content.appendChild(grid);
      });
    });
  }

  // Construir filtros: 'Todos' + cada subcategoría
  filtersBar.appendChild(makePill('Todos', ''));
  cat.subcategorias.forEach(sub => {
    filtersBar.appendChild(makePill(sub.nombre, sub.id));
  });

  // Montaje
  wrap.appendChild(hero);
  wrap.appendChild(filtersBar);
  wrap.appendChild(content);

  // Render inicial
  renderContent();
}

window.addEventListener('DOMContentLoaded', () => {
  renderRecomendados();
  // Vista antigua (dashboard) si existiera
  if (document.getElementById('menu-categorias')) {
    renderMenu();
  }
  // Nueva cuadrícula de categorías
  renderCategoriasGrid();
  // Pantalla de categoría
  renderCategoriaPage();
});
