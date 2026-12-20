    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', 'system-ui', 'sans-serif'],
            display: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
          },
          colors: {
            lidherma: {
              red: '#D81E28',
              redDark: '#B3151E',
              black: '#111111',
              alabaster: '#F6F7F9',
              surface: '#F8F8F8',
              border: '#E5E7EB',
              muted: '#6B7280',
              whatsapp: '#16A34A',
              whatsappDark: '#15803D',
            }
          }
        }
      }
    };

    // =========================================================================
    //  PANEL DE CONFIGURACIÓN FÁCIL — EDITÁ TODO DESDE AQUÍ
    // =========================================================================

    const CONFIG = {
      whatsappNumber: '5492901464146',
      productsImgFolder: './assets/productos/',
      fallbackImg: './assets/image/hero-skinhouse.jpg',
      // --- DATOS PARA TRANSFERENCIA ---
      titular: 'Lidherma Ushuaia SKINhouse',
      alias: 'lidherma.ushuaia.mp',
      cbu: '0000003100012345678901'
    };

    // 1) CUPONES DE DESCUENTO Y TARJETAS DE REGALO
    const CUPONES = [
      { codigo: 'BIENVENIDA10', tipo: 'porcentaje', valor: 10, descripcion: '10% OFF en tu primera compra online' },
      { codigo: 'SKINHOUSE15',  tipo: 'porcentaje', valor: 15, descripcion: '15% OFF beneficio exclusivo Instagram' },
      { codigo: 'RUTINA20',     tipo: 'porcentaje', valor: 20, descripcion: '20% OFF promoción especial' },
      { codigo: 'GIFT15000',    tipo: 'fijo',       valor: 15000, descripcion: 'Tarjeta de Regalo $15.000' },
      { codigo: 'GIFT30000',    tipo: 'fijo',       valor: 30000, descripcion: 'Tarjeta de Regalo $30.000' },
      { codigo: 'GIFT50000',    tipo: 'fijo',       valor: 50000, descripcion: 'Tarjeta de Regalo $50.000' }
    ];

    // 2) PRODUCTOS (Para agregar uno nuevo, copiá y pegá un bloque {})
    const PRODUCTS = [
      {
        id: 'hyalu-4d-serum',
        line: 'HYALU',
        category: 'HIDRATACIÓN',
        badge: 'DESTACADO',
        name: 'Fórmula Hialurónico 4D',
        benefit: 'Concentrado hidratante multinivel con cuatro pesos moleculares de ácido hialurónico.',
        size: '30 ml',
        precio: 34900,
        descuento: 10,
        actives: ['Ácido Hialurónico 4D', 'Pantenol', 'Glicerina Vegetal'],
        usage: 'Aplicá 3 a 4 gotas sobre la piel limpia de rostro y cuello mañana y noche.',
        imagen: 'hyalu-4d-serum.png'
      },
      {
        id: 'vita-b12-cream',
        line: 'VITA B12',
        category: 'HIDRATACIÓN',
        badge: 'ENVÍO SIN CARGO',
        name: 'Vita B12+ Face Cream',
        benefit: 'Emulsión reparadora que fortalece la barrera cutánea y protege frente al frío extremo.',
        size: '50 g',
        precio: 31500,
        descuento: 0,
        actives: ['Vitamina B12', 'Niacinamida', 'Ceramidas'],
        usage: 'Distribuí suavemente en todo el rostro limpio por la mañana y por la noche.',
        imagen: 'vita-b12-cream.png'
      },
      {
        id: 'dherma-science-night',
        line: 'DHERMA SCIENCE',
        category: 'ANTIAGE',
        badge: 'DESTACADO',
        name: 'Dherma Science Night Reset Cream',
        benefit: 'Crema nocturna de reparación celular que mejora la elasticidad y firmeza.',
        size: '50 g',
        precio: 42900,
        descuento: 15,
        actives: ['Complejo Reparador Nocturno', 'Péptidos', 'Ácido Hialurónico'],
        usage: 'Aplicá cada noche sobre rostro, cuello y escote con movimientos ascendentes.',
        imagen: 'dherma-science-night.webp'
      },
      {
        id: 'aqua-shot-gel',
        line: 'AQUA SHOT',
        category: 'HIDRATACIÓN',
        badge: 'NUEVO',
        name: 'Aqua Shot Gel Hidratante',
        benefit: 'Textura gel-crema fresca que retiene el agua intracelular durante 24 horas.',
        size: '50 g',
        precio: 27900,
        descuento: 0,
        actives: ['Aquaporinas', 'Ácido Hialurónico', 'Vitamina E'],
        usage: 'Aplicá diariamente sobre piel limpia como hidratante principal.',
        imagen: 'aqua-shot-gel.png'
      },
      {
        id: 'radian-c-serum',
        line: 'RADIAN C',
        category: 'ANTIAGE',
        badge: 'DESTACADO',
        name: 'Radian C Brightening Serum',
        benefit: 'Sérum antioxidante con Vitamina C estabilizada que devuelve luminosidad.',
        size: '30 g',
        precio: 36500,
        descuento: 0,
        actives: ['Vitamina C Estabilizada', 'Ácido Ferúlico', 'Vitamina E'],
        usage: 'Colocá 3 gotas cada mañana antes del hidratante y protector solar.',
        imagen: 'radian-c-serum.png'
      },
      {
        id: 'dherma-science-eye',
        line: 'DHERMA SCIENCE',
        category: 'ANTIAGE',
        badge: 'ENVÍO SIN CARGO',
        name: 'Eye Drone Technology Contorno',
        benefit: 'Tratamiento específico para el contorno de ojos que atenúa arrugas finas y ojeras.',
        size: '15 g',
        precio: 38900,
        descuento: 0,
        actives: ['Péptidos Encapsulados', 'Cafeína', 'Silicio Orgánico'],
        usage: 'Aplicá con suaves toques alrededor del contorno ocular mañana y noche.',
        imagen: 'dherma-science-eye.webp'
      },
      {
        id: 'acnex-cleanser',
        line: 'ACNEX DEPURE',
        category: 'LIMPIEZA',
        badge: 'DESTACADO',
        name: 'Acnex Depure Intensive Cleanser',
        benefit: 'Gel de higiene profunda que purifica poros y equilibra oleosidad sin resecar.',
        size: '100 g',
        precio: 22900,
        descuento: 0,
        actives: ['Ácido Salicílico', 'Niacinamida', 'Extracto de Sauce'],
        usage: 'Masajeá sobre el rostro húmedo mañana y noche y enjuagá con agua tibia.',
        imagen: 'acnex-cleanser.webp'
      },
      {
        id: 'agua-micelar-pure',
        line: 'HIGIENE FACIAL',
        category: 'LIMPIEZA',
        badge: 'ENVÍO SIN CARGO',
        name: 'Agua Micelar Desmaquillante',
        benefit: 'Limpieza suave sin enjuague que remueve maquillaje e impurezas.',
        size: '190 ml',
        precio: 19900,
        descuento: 0,
        actives: ['Micelas Suaves', 'Extracto de Manzanilla'],
        usage: 'Embebé un algodón y deslizalo suavemente por rostro, ojos y labios.',
        imagen: 'agua-micelar-pure.png'
      },
      {
        id: 'dherma-sun-fps50',
        line: 'DHERMA SUN',
        category: 'SOLARES',
        badge: 'DESTACADO',
        name: 'Fotoprotector Facial Toque Seco FPS 50',
        benefit: 'Alta protección UVA/UVB de amplio espectro y acabado mate sedoso.',
        size: '60 ml',
        precio: 31900,
        descuento: 10,
        actives: ['Filtros UVA/UVB Fotoestables', 'Vitamina E'],
        usage: 'Aplicá como último paso de la rutina diurna y renová cada 2 horas.',
        imagen: 'dherma-sun-fps50.webp'
      },
      {
        id: 'dherma-sun-color',
        line: 'DHERMA SUN',
        category: 'SOLARES',
        badge: 'NUEVO',
        name: 'Fotoprotector FPS 50 con Color',
        benefit: 'Protección solar alta con pigmentos minerales adaptables.',
        size: '60 ml',
        precio: 33900,
        descuento: 0,
        actives: ['Filtros Amplio Espectro', 'Pigmentos Minerales'],
        usage: 'Distribuí de manera uniforme sobre el rostro cada mañana.',
        imagen: 'dherma-sun-color.webp'
      },
      {
        id: 'skincolor-bb-cream',
        line: 'SKINCOLOR',
        category: 'MAQUILLAJE SKINCOLOR',
        badge: 'DESTACADO',
        name: 'SkinColor BB Cream Hidratante FPS 30',
        benefit: 'Maquillaje dermocosmético con ácido hialurónico que hidrata y perfecciona.',
        size: '40 g',
        precio: 29500,
        descuento: 0,
        actives: ['Ácido Hialurónico', 'Filtros UV', 'Pigmentos Soft-Focus'],
        usage: 'Aplicá con dedos o brocha desde el centro del rostro hacia afuera.',
        imagen: 'skincolor-bb-cream.png'
      },
      {
        id: 'skincolor-lip-balm',
        line: 'SKINCOLOR',
        category: 'MAQUILLAJE SKINCOLOR',
        badge: 'ENVÍO SIN CARGO',
        name: 'SkinColor Bálsamo Labial Reparador',
        benefit: 'Nutrición intensiva con manteca de karité para proteger los labios del viento.',
        size: '12 g',
        precio: 14900,
        descuento: 0,
        actives: ['Manteca de Karité', 'Ácido Hialurónico', 'Vitamina E'],
        usage: 'Reaplicá durante el día cada vez que sientas sequedad en los labios.',
        imagen: 'skincolor-lip-balm.webp'
      }
    ];

    // 3) RUTINAS COMPLETAS (COMBOS CON DESCUENTO)
    const COMBOS = [
      {
        id: 'rutina-clima-austral',
        nombre: 'Rutina Completa Hidratación Austral',
        descripcion: 'El trío esencial para proteger tu piel del frío, el viento y la calefacción de Ushuaia.',
        descuentoPorcentaje: 15,
        productIds: ['agua-micelar-pure', 'hyalu-4d-serum', 'vita-b12-cream']
      },
      {
        id: 'rutina-glow-diurno',
        nombre: 'Rutina Completa Luminosidad & Protección',
        descripcion: 'Vitamina C antioxidante + hidratación liviana + fotoprotección toque seco para el día.',
        descuentoPorcentaje: 12,
        productIds: ['radian-c-serum', 'aqua-shot-gel', 'dherma-sun-fps50']
      },
      {
        id: 'rutina-antiage-noche',
        nombre: 'Rutina Completa Renovación Nocturna',
        descripcion: 'Tratamiento intensivo con ácido hialurónico 4D, contorno de ojos y reparación celular.',
        descuentoPorcentaje: 18,
        productIds: ['hyalu-4d-serum', 'dherma-science-eye', 'dherma-science-night']
      },
      {
        id: 'rutina-control-brillo',
        nombre: 'Rutina Completa Equilibrio & Limpieza',
        descripcion: 'Purificación suave de poros, hidratación oil-free y protección solar mate.',
        descuentoPorcentaje: 10,
        productIds: ['acnex-cleanser', 'aqua-shot-gel', 'dherma-sun-fps50']
      }
    ];

    // =========================================================================
    //  FUNCIONES INTERNAS
    // =========================================================================

    const CATEGORIES = ['TODOS', 'RADIAN C', 'HYALURONIC 4D', 'SKINBIOMA', 'BIOSMOTIC', 'CELLACTIVE', 'COLLAGEN', 'RETINOL A+', 'ACNEX DEPURE', 'AQUA SHOT', 'FORMULAS CORPORALES', 'ESSENTIAL CARE', 'SILVER AGE', 'RENOVAGE', 'LINEA ROJA', 'ACTIVOS CONCENTRADOS', 'VITA SHIELD', 'NIACINAMIDA', 'PLASMA iNFUSION', 'HYDRAPORE', 'TENSE COMPLEX', 'DHERMA SCIENCE', 'SUPER', 'DHERMA SUN', 'TOTAL BRONCE', 'PROTECTOR SOLAR UVA PLUS', 'FORM.CORPORALES PROFESIONAL', 'SKINCOLOR' ];
    let currentCategory = 'TODOS';
    let currentSearch = '';
    let orderCart = [];
    let appliedCoupon = null;

    function formatARS(num) {
      return '$' + Math.round(num).toLocaleString('es-AR');
    }
    function getProductImg(prod) {
      return `${CONFIG.productsImgFolder}${prod.imagen}`;
    }
    function getProductFinalPrice(prod) {
      if (prod.descuento && prod.descuento > 0) {
        return Math.round(prod.precio * (1 - prod.descuento / 100));
      }
      return prod.precio;
    }
    function getComboPricing(combo) {
      const items = combo.productIds.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
      const originalTotal = items.reduce((sum, p) => sum + p.precio, 0);
      const finalTotal = Math.round(originalTotal * (1 - combo.descuentoPorcentaje / 100));
      return { items, originalTotal, finalTotal };
    }

    // TICKER
    const TICKER_MESSAGES = [
      { text: 'ENVÍOS A DOMICILIO SIN CARGO EN TODO USHUAIA →', href: '#experiencia' },
      { text: 'RUTINAS COMPLETAS CON HASTA 18% OFF →', href: '#combos' },
      { text: 'CANJEÁ TU CUPÓN O TARJETA DE REGALO EN TU CARRITO →', href: '#catalogo' }
    ];
    let tickerIndex = 0;
    function cycleTopTicker(dir = 1) {
      tickerIndex = (tickerIndex + dir + TICKER_MESSAGES.length) % TICKER_MESSAGES.length;
      document.getElementById('topTickerText').textContent = TICKER_MESSAGES[tickerIndex].text;
      document.getElementById('topTickerLink').href = TICKER_MESSAGES[tickerIndex].href;
    }
    setInterval(() => cycleTopTicker(1), 4500);

    // HERO
    let heroIdx = 0, heroInterval = null;
    function renderHeroPosition() {
      document.getElementById('heroTrack').style.transform = `translateX(-${heroIdx * 100}%)`;
      document.querySelectorAll('.hero-indicator').forEach((dot, idx) => {
        dot.className = idx === heroIdx ? 'hero-indicator w-8 h-1 bg-white transition-all' : 'hero-indicator w-3 h-1 bg-white/40 transition-all';
      });
    }
    function nextHero() { heroIdx = (heroIdx + 1) % 3; renderHeroPosition(); }
    function prevHero() { heroIdx = (heroIdx + 2) % 3; renderHeroPosition(); }
    function goHero(idx) { heroIdx = idx; renderHeroPosition(); }
    function pauseHero() { clearInterval(heroInterval); }
    function resumeHero() { pauseHero(); heroInterval = setInterval(nextHero, 6000); }

    // CATEGORÍAS Y PRODUCTOS
    function renderCategoryTabs() {
      document.getElementById('categoryTabs').innerHTML = CATEGORIES.map(cat => `
        <button onclick="filterProducts('${cat}')" class="shrink-0 text-[11px] font-bold tracking-[0.12em] uppercase px-4 py-2.5 transition ${cat === currentCategory ? 'bg-lidherma-black text-white' : 'bg-lidherma-alabaster text-lidherma-black hover:bg-lidherma-border/60'}">
          ${cat}
        </button>
      `).join('');
    }
    function filterProducts(cat) { currentCategory = cat; renderCategoryTabs(); renderProductsGrid(); }
    function handleSearchInput(val) { currentSearch = val.trim().toLowerCase(); renderProductsGrid(); }
    function toggleSearchBar() {
      const bar = document.getElementById('headerSearchBar');
      bar.classList.toggle('hidden');
      if (!bar.classList.contains('hidden')) document.getElementById('catalogSearchInput').focus();
    }
    function clearSearch() {
      currentSearch = '';
      document.getElementById('catalogSearchInput').value = '';
      renderProductsGrid();
    }
    function toggleMobileMenu() { document.getElementById('mobileNavPanel').classList.toggle('hidden'); }

    function renderProductsGrid() {
      const grid = document.getElementById('productsGrid');
      const emptyBox = document.getElementById('emptySearchBox');
      const filtered = PRODUCTS.filter(p => {
        const matchCat = currentCategory === 'TODOS' || p.category === currentCategory;
        const matchQuery = !currentSearch ||
          p.name.toLowerCase().includes(currentSearch) ||
          p.line.toLowerCase().includes(currentSearch) ||
          p.benefit.toLowerCase().includes(currentSearch);
        return matchCat && matchQuery;
      });
      document.getElementById('productCountLabel').textContent = `${filtered.length} producto${filtered.length === 1 ? '' : 's'}`;

      if (filtered.length === 0) {
        grid.innerHTML = '';
        emptyBox.classList.remove('hidden');
        return;
      }
      emptyBox.classList.add('hidden');
      grid.innerHTML = filtered.map(prod => {
        const finalPrice = getProductFinalPrice(prod);
        const hasDiscount = prod.descuento > 0;
        return `
        <article class="group border border-lidherma-border bg-white flex flex-col justify-between hover:border-lidherma-black/50 hover:shadow-md transition">
          <div>
            <div onclick="openProductModal('${prod.id}')" class="relative aspect-square bg-lidherma-surface overflow-hidden cursor-pointer">
              ${hasDiscount
                ? `<span class="absolute top-3 left-3 z-10 bg-lidherma-red text-white text-xs sm:text-[13px] font-extrabold tracking-wider uppercase px-3 py-1.5 rounded-sm shadow-lg ring-2 ring-white/90">
                     ${prod.descuento}% OFF
                   </span>`
                : `<span class="absolute top-3 left-3 z-10 bg-lidherma-black/90 text-white text-[9px] font-bold tracking-[0.16em] uppercase px-2.5 py-1">
                     ${prod.badge}
                   </span>`
              }
              <img 
                src="${getProductImg(prod)}" 
                onerror="this.src='${CONFIG.fallbackImg}'"
                alt="${prod.name}"
                class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div class="p-5 pb-3">
              <div class="flex items-center justify-between gap-2 text-[10px] font-bold tracking-[0.16em] uppercase mb-1.5">
                <span class="text-lidherma-red">${prod.line}</span>
                <span class="text-lidherma-muted">${prod.size}</span>
              </div>
              <h3 onclick="openProductModal('${prod.id}')" class="font-display font-bold text-sm text-lidherma-black leading-snug cursor-pointer group-hover:text-lidherma-red transition">
                ${prod.name}
              </h3>
              <p class="text-xs text-lidherma-muted mt-1.5 line-clamp-2 leading-relaxed">${prod.benefit}</p>
            </div>
          </div>
          <div class="p-5 pt-2 space-y-2.5">
            <div class="flex flex-wrap items-center gap-2">
              <span class="font-display font-extrabold text-xl text-lidherma-black">${formatARS(finalPrice)}</span>
              ${hasDiscount
                ? `<span class="text-xs text-lidherma-muted line-through">${formatARS(prod.precio)}</span>
                   <span class="bg-red-50 text-lidherma-red border border-red-200 text-[10px] font-extrabold px-2 py-0.5 rounded-full">-${prod.descuento}%</span>`
                : ''
              }
            </div>
            <button 
              onclick="addItemToOrder('product', '${prod.id}', true)"
              class="w-full bg-lidherma-black hover:bg-lidherma-red text-white text-[11px] font-bold tracking-[0.14em] uppercase py-3.5 px-4 transition"
            >
              AGREGAR AL PEDIDO
            </button>
          </div>
        </article>`;
      }).join('');
    }

    // RUTINAS COMPLETAS (COMBOS)
    function renderCombos() {
      document.getElementById('combosGrid').innerHTML = COMBOS.map(combo => {
        const { items, originalTotal, finalTotal } = getComboPricing(combo);
        return `
        <article class="bg-white border border-lidherma-border p-6 flex flex-col justify-between space-y-5 hover:border-lidherma-red hover:shadow-md transition">
          <div class="space-y-3">
            <div class="flex items-center justify-between gap-2">
              <span class="bg-lidherma-red text-white text-xs font-extrabold tracking-wider uppercase px-3 py-1.5 rounded-sm shadow-sm">
                ${combo.descuentoPorcentaje}% OFF
              </span>
              <span class="text-[11px] font-semibold text-lidherma-muted">${items.length} productos</span>
            </div>
            <h3 class="font-display font-extrabold text-base text-lidherma-black leading-snug">${combo.nombre}</h3>
            <p class="text-xs text-lidherma-muted leading-relaxed">${combo.descripcion}</p>
            <ul class="space-y-1.5 pt-2 border-t border-lidherma-border">
              ${items.map(p => `<li class="text-xs text-lidherma-black flex items-center gap-2"><span class="w-1.5 h-1.5 bg-lidherma-red shrink-0"></span><span>${p.name}</span></li>`).join('')}
            </ul>
          </div>
          <div class="space-y-3 pt-2">
            <div class="flex items-baseline gap-2.5">
              <span class="font-display font-extrabold text-2xl text-lidherma-black">${formatARS(finalTotal)}</span>
              <span class="text-xs text-lidherma-muted line-through">${formatARS(originalTotal)}</span>
            </div>
            <button onclick="addItemToOrder('combo', '${combo.id}', true)" class="w-full bg-lidherma-black hover:bg-lidherma-red text-white text-[11px] font-bold tracking-[0.14em] uppercase py-3.5 transition">
              AGREGAR RUTINA
            </button>
          </div>
        </article>`;
      }).join('');
    }

    // MODAL DETALLE
    function openProductModal(id) {
      const prod = PRODUCTS.find(p => p.id === id);
      if (!prod) return;
      const finalPrice = getProductFinalPrice(prod);
      document.getElementById('productModalBody').innerHTML = `
        <div class="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
          <div class="relative sm:col-span-5 bg-lidherma-surface aspect-square overflow-hidden border border-lidherma-border">
            ${prod.descuento > 0
              ? `<span class="absolute top-3 left-3 z-10 bg-lidherma-red text-white text-xs font-extrabold uppercase px-3 py-1.5 rounded-sm shadow-md">${prod.descuento}% OFF</span>`
              : ''
            }
            <img src="${getProductImg(prod)}" onerror="this.src='${CONFIG.fallbackImg}'" alt="${prod.name}" class="w-full h-full object-cover" />
          </div>
          <div class="sm:col-span-7 space-y-4">
            <div>
              <span class="text-[10px] font-bold tracking-[0.2em] uppercase text-lidherma-red">${prod.line} · ${prod.size}</span>
              <h3 class="font-display font-extrabold text-xl text-lidherma-black mt-1">${prod.name}</h3>
              <div class="flex items-center gap-2.5 mt-2">
                <span class="font-display font-extrabold text-2xl text-lidherma-black">${formatARS(finalPrice)}</span>
                ${prod.descuento > 0 ? `<span class="text-sm text-lidherma-muted line-through">${formatARS(prod.precio)}</span><span class="bg-red-50 text-lidherma-red border border-red-200 text-xs font-extrabold px-2.5 py-0.5 rounded-full">-${prod.descuento}%</span>` : ''}
              </div>
              <p class="text-xs text-lidherma-muted mt-2 leading-relaxed">${prod.benefit}</p>
            </div>
            <div class="bg-lidherma-alabaster p-4 border border-lidherma-border space-y-2">
              <p class="text-[10px] font-bold uppercase text-lidherma-black">Activos: ${prod.actives.join(', ')}</p>
              <p class="text-xs text-lidherma-muted">${prod.usage}</p>
            </div>
            <button onclick="addItemToOrder('product', '${prod.id}', true); closeProductModal();" class="w-full bg-lidherma-black hover:bg-lidherma-red text-white text-[11px] font-bold tracking-[0.14em] uppercase py-3.5 transition">
              AGREGAR AL PEDIDO
            </button>
          </div>
        </div>`;
      const modal = document.getElementById('productModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }
    function closeProductModal() {
      const modal = document.getElementById('productModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    // SKIN TEST
    let skinTestState = { step: 1, skinType: '', goal: '' };
    const SKIN_TYPES = [
      { id: 'Seca', label: 'Piel Seca o Deshidratada', desc: 'Tirantez o sequedad por el frío y viento.' },
      { id: 'Mixta', label: 'Piel Mixta', desc: 'Brillo moderado en zona T y mejillas normales.' },
      { id: 'Grasa', label: 'Piel Grasa / Oleosa', desc: 'Brillo generalizado o poros visibles.' },
      { id: 'Sensible', label: 'Piel Sensible / Reactiva', desc: 'Enrojecimiento ante cambios de temperatura.' }
    ];
    const SKIN_GOALS = [
      { id: 'Hidratación profunda', label: 'Hidratación Profunda', desc: 'Recuperar suavidad y confort.' },
      { id: 'Firmeza y Antiage', label: 'Firmeza y Antiage', desc: 'Suavizar líneas finas y mejorar elasticidad.' },
      { id: 'Luminosidad', label: 'Luminosidad', desc: 'Revitalizar pieles apagadas.' },
      { id: 'Protección diaria', label: 'Protección Diaria', desc: 'Higiene y fotoprotección toque seco.' }
    ];
    function getRecommendedRoutine() {
      if (skinTestState.skinType === 'Sensible') return { title: 'Rutina Calma Barrera', productIds: ['agua-micelar-pure', 'vita-b12-cream', 'dherma-sun-fps50'] };
      if (skinTestState.goal === 'Firmeza y Antiage') return { title: 'Rutina Dherma Science Antiage', productIds: ['hyalu-4d-serum', 'dherma-science-eye', 'dherma-science-night'] };
      if (skinTestState.goal === 'Luminosidad') return { title: 'Rutina Glow Radian C', productIds: ['radian-c-serum', 'aqua-shot-gel', 'dherma-sun-color'] };
      return { title: 'Rutina Hidratación Clima Austral', productIds: ['agua-micelar-pure', 'hyalu-4d-serum', 'vita-b12-cream'] };
    }
    function renderSkinTest() {
      const c = document.getElementById('skinTestContainer');
      document.getElementById('stTab1').className = skinTestState.step === 1 ? 'text-lidherma-red' : 'text-lidherma-black';
      document.getElementById('stTab2').className = skinTestState.step === 2 ? 'text-lidherma-red' : (skinTestState.step > 2 ? 'text-lidherma-black' : 'text-lidherma-muted');
      document.getElementById('stTab3').className = skinTestState.step === 3 ? 'text-lidherma-red' : 'text-lidherma-muted';
      if (skinTestState.step === 1) {
        c.innerHTML = `<div class="space-y-4"><h3 class="font-display font-bold text-lg">Paso 1: Seleccioná tu tipo de piel</h3><div class="grid sm:grid-cols-2 gap-3">${SKIN_TYPES.map(st => `<button onclick="skinTestState.skinType='${st.id}';skinTestState.step=2;renderSkinTest();" class="text-left p-4 border border-lidherma-border hover:border-lidherma-red bg-lidherma-alabaster/50 hover:bg-white transition"><p class="font-bold text-xs uppercase">${st.label}</p><p class="text-xs text-lidherma-muted mt-1">${st.desc}</p></button>`).join('')}</div></div>`;
      } else if (skinTestState.step === 2) {
        c.innerHTML = `<div class="space-y-4"><h3 class="font-display font-bold text-lg">Paso 2: ¿Cuál es tu objetivo?</h3><div class="grid sm:grid-cols-2 gap-3">${SKIN_GOALS.map(g => `<button onclick="skinTestState.goal='${g.id}';skinTestState.step=3;renderSkinTest();" class="text-left p-4 border border-lidherma-border hover:border-lidherma-red bg-lidherma-alabaster/50 hover:bg-white transition"><p class="font-bold text-xs uppercase">${g.label}</p><p class="text-xs text-lidherma-muted mt-1">${g.desc}</p></button>`).join('')}</div></div>`;
      } else {
        const rec = getRecommendedRoutine();
        c.innerHTML = `<div class="space-y-4"><span class="text-[10px] font-bold uppercase text-lidherma-red">Piel ${skinTestState.skinType} · ${skinTestState.goal}</span><h3 class="font-display font-extrabold text-xl">${rec.title}</h3><button onclick="addRecRoutine()" class="w-full bg-lidherma-black hover:bg-lidherma-red text-white text-xs font-bold uppercase py-3.5 transition">Agregar rutina completa al pedido</button></div>`;
      }
    }
    function resetSkinTest() { skinTestState = { step: 1, skinType: '', goal: '' }; renderSkinTest(); }
    function addRecRoutine() {
      getRecommendedRoutine().productIds.forEach(id => addItemToOrder('product', id, false));
      showToast('Rutina recomendada agregada');
      toggleOrderDrawer(true);
    }

    // CARRITO, CUPONES, BANCO Y WHATSAPP
    function initBankDetails() {
      document.getElementById('bankTitular').textContent = CONFIG.titular;
      document.getElementById('bankAlias').textContent = CONFIG.alias;
      document.getElementById('bankCbu').textContent = CONFIG.cbu;
    }
    function copyBankData(field) {
      const value = field === 'alias' ? CONFIG.alias : CONFIG.cbu;
      navigator.clipboard.writeText(value).then(() => showToast(`${field.toUpperCase()} copiado al portapapeles`));
    }
    function toggleDeliveryAddress() {
      const mode = document.querySelector('input[name="deliveryMode"]:checked').value;
      document.getElementById('deliveryAddressWrap').classList.toggle('hidden', mode !== 'ENVIO');
    }
    function togglePaymentDetails() {
      const paymentMode = document.querySelector('input[name="paymentMode"]:checked').value;
      document.getElementById('bankDetailsWrap').classList.toggle('hidden', paymentMode !== 'TRANSFERENCIA');
    }
    function addItemToOrder(type, id, notify = true) {
      const existing = orderCart.find(i => i.type === type && i.id === id);
      if (existing) existing.qty += 1;
      else orderCart.push({ type, id, qty: 1 });
      renderOrderDrawer();
      if (notify) {
        const obj = type === 'combo' ? COMBOS.find(c => c.id === id) : PRODUCTS.find(p => p.id === id);
        showToast(`Agregado: ${obj ? (obj.nombre || obj.name) : 'Ítem'}`);
      }
    }
    function changeOrderQty(type, id, delta) {
      const idx = orderCart.findIndex(i => i.type === type && i.id === id);
      if (idx === -1) return;
      orderCart[idx].qty += delta;
      if (orderCart[idx].qty <= 0) orderCart.splice(idx, 1);
      renderOrderDrawer();
    }
    function clearOrder() {
      orderCart = [];
      appliedCoupon = null;
      document.getElementById('couponInput').value = '';
      document.getElementById('couponFeedback').classList.add('hidden');
      renderOrderDrawer();
    }
    function applyCoupon() {
      const code = document.getElementById('couponInput').value.trim().toUpperCase();
      const fb = document.getElementById('couponFeedback');
      if (!code) return;
      const found = CUPONES.find(c => c.codigo.toUpperCase() === code);
      fb.classList.remove('hidden');
      if (found) {
        appliedCoupon = found;
        fb.className = 'text-[11px] font-semibold text-green-700';
        fb.textContent = `✓ Cupón aplicado: ${found.descripcion}`;
      } else {
        appliedCoupon = null;
        fb.className = 'text-[11px] font-semibold text-lidherma-red';
        fb.textContent = 'Código no válido o vencido.';
      }
      renderOrderDrawer();
    }
    function calculateTotals() {
      let subtotal = 0;
      orderCart.forEach(item => {
        if (item.type === 'product') {
          const p = PRODUCTS.find(x => x.id === item.id);
          if (p) subtotal += getProductFinalPrice(p) * item.qty;
        } else {
          const c = COMBOS.find(x => x.id === item.id);
          if (c) subtotal += getComboPricing(c).finalTotal * item.qty;
        }
      });
      let discount = 0;
      if (appliedCoupon && subtotal > 0) {
        if (appliedCoupon.tipo === 'porcentaje') discount = Math.round(subtotal * (appliedCoupon.valor / 100));
        else discount = Math.min(subtotal, appliedCoupon.valor);
      }
      return { subtotal, discount, total: Math.max(0, subtotal - discount) };
    }
    function renderOrderDrawer() {
      const count = orderCart.reduce((s, i) => s + i.qty, 0);
      document.getElementById('cartBadge').textContent = count;
      const listEl = document.getElementById('drawerItemsList');
      if (orderCart.length === 0) {
        listEl.innerHTML = `<div class="text-center py-8 px-4"><p class="font-display font-bold text-sm uppercase">Tu pedido está vacío</p><p class="text-xs text-lidherma-muted mt-1">Agregá productos o rutinas para comenzar.</p></div>`;
      } else {
        listEl.innerHTML = orderCart.map(item => {
          if (item.type === 'product') {
            const p = PRODUCTS.find(x => x.id === item.id);
            if (!p) return '';
            const price = getProductFinalPrice(p);
            return `
            <div class="flex items-center justify-between gap-2.5 border border-lidherma-border p-2.5 bg-white">
              <div class="flex items-center gap-2.5 min-w-0">
                <img src="${getProductImg(p)}" onerror="this.src='${CONFIG.fallbackImg}'" class="w-12 h-12 object-cover bg-lidherma-surface shrink-0" />
                <div class="min-w-0">
                  <p class="text-xs font-bold text-lidherma-black truncate">${p.name}</p>
                  <p class="text-[11px] font-semibold text-lidherma-red">${formatARS(price)} c/u</p>
                </div>
              </div>
              <div class="flex items-center border border-lidherma-border shrink-0">
                <button onclick="changeOrderQty('product','${p.id}',-1)" class="w-6 h-6 text-xs font-bold">−</button>
                <span class="w-6 text-center text-xs font-bold">${item.qty}</span>
                <button onclick="changeOrderQty('product','${p.id}',1)" class="w-6 h-6 text-xs font-bold">+</button>
              </div>
            </div>`;
          } else {
            const c = COMBOS.find(x => x.id === item.id);
            if (!c) return '';
            const price = getComboPricing(c).finalTotal;
            return `
            <div class="flex items-center justify-between gap-2.5 border border-lidherma-red/40 p-2.5 bg-red-50/30">
              <div class="min-w-0">
                <span class="text-[9px] font-bold uppercase text-lidherma-red">RUTINA -${c.descuentoPorcentaje}%</span>
                <p class="text-xs font-bold text-lidherma-black truncate">${c.nombre}</p>
                <p class="text-[11px] font-semibold text-lidherma-red">${formatARS(price)} c/u</p>
              </div>
              <div class="flex items-center border border-lidherma-border bg-white shrink-0">
                <button onclick="changeOrderQty('combo','${c.id}',-1)" class="w-6 h-6 text-xs font-bold">−</button>
                <span class="w-6 text-center text-xs font-bold">${item.qty}</span>
                <button onclick="changeOrderQty('combo','${c.id}',1)" class="w-6 h-6 text-xs font-bold">+</button>
              </div>
            </div>`;
          }
        }).join('');
      }
      const { subtotal, discount, total } = calculateTotals();
      document.getElementById('summarySubtotal').textContent = formatARS(subtotal);
      document.getElementById('summaryTotal').textContent = formatARS(total);
      const discRow = document.getElementById('summaryDiscountRow');
      if (discount > 0 && appliedCoupon) {
        discRow.classList.remove('hidden');
        document.getElementById('summaryDiscountLabel').textContent = `Cupón (${appliedCoupon.codigo})`;
        document.getElementById('summaryDiscountValue').textContent = `-${formatARS(discount)}`;
      } else {
        discRow.classList.add('hidden');
      }
    }
    function toggleOrderDrawer(open) {
      document.getElementById('orderDrawer').classList.toggle('hidden', !open);
    }
    function sendWhatsAppOrder() {
      const errEl = document.getElementById('formErrorMsg');
      errEl.classList.add('hidden');

      if (orderCart.length === 0) {
        errEl.textContent = 'Agregá al menos un producto o rutina antes de enviar el pedido.';
        errEl.classList.remove('hidden');
        return;
      }

      const name = document.getElementById('orderCustomerName').value.trim();
      const mode = document.querySelector('input[name="deliveryMode"]:checked').value;
      const paymentMode = document.querySelector('input[name="paymentMode"]:checked').value;
      const address = document.getElementById('orderCustomerAddress').value.trim();

      if (!name) {
        errEl.textContent = 'Por favor ingresá tu Nombre y Apellido.';
        errEl.classList.remove('hidden');
        return;
      }
      if (mode === 'ENVIO' && !address) {
        errEl.textContent = 'Por favor ingresá tu dirección y barrio en Ushuaia para el envío.';
        errEl.classList.remove('hidden');
        return;
      }

      const { subtotal, discount, total } = calculateTotals();
      const orderNum = 'USH-' + Math.floor(1000 + Math.random() * 9000);

      let msg = `*NUEVO PEDIDO ONLINE — ${orderNum}*\n`;
      msg += `━━━━━━━━━━━━━━━━━━\n`;
      msg += `👤 *Cliente:* ${name}\n`;
      if (mode === 'ENVIO') {
        msg += `🚚 *Entrega:* Envío a domicilio SIN CARGO (Ushuaia)\n`;
        msg += `📍 *Dirección:* ${address}\n`;
      } else {
        msg += `🏬 *Entrega:* Retiro en Paseo del Fuego Shopping\n`;
      }
      msg += `━━━━━━━━━━━━━━━━━━\n`;
      msg += `*DETALLE DEL PEDIDO:*\n`;

      orderCart.forEach(item => {
        if (item.type === 'product') {
          const p = PRODUCTS.find(x => x.id === item.id);
          if (p) {
            const unit = getProductFinalPrice(p);
            msg += `• ${item.qty}x ${p.name} (${p.size}) — ${formatARS(unit * item.qty)}\n`;
          }
        } else {
          const c = COMBOS.find(x => x.id === item.id);
          if (c) {
            const unit = getComboPricing(c).finalTotal;
            msg += `• ${item.qty}x [RUTINA -${c.descuentoPorcentaje}%] ${c.nombre} — ${formatARS(unit * item.qty)}\n`;
          }
        }
      });

      msg += `━━━━━━━━━━━━━━━━━━\n`;
      msg += `Subtotal: ${formatARS(subtotal)}\n`;
      if (discount > 0 && appliedCoupon) {
        msg += `Cupón/Gift Card (${appliedCoupon.codigo}): -${formatARS(discount)}\n`;
      }
      msg += `💰 *TOTAL A ABONAR: ${formatARS(total)}*\n`;
      msg += `💳 *Medio de pago:* ${paymentMode}\n`;

      if (paymentMode === 'TRANSFERENCIA') {
        msg += `━━━━━━━━━━━━━━━━━━\n`;
        msg += `🏦 *Datos para transferencia:*\n`;
        msg += `• Titular: ${CONFIG.titular}\n`;
        msg += `• Alias: *${CONFIG.alias}*\n`;
        msg += `• CBU: ${CONFIG.cbu}\n`;
        msg += `━━━━━━━━━━━━━━━━━━\n`;
        msg += `📎 *Por favor, enviá el comprobante de transferencia por este chat para confirmar tu pedido.*`;
      } else if (paymentMode === 'EFECTIVO') {
        msg += `━━━━━━━━━━━━━━━━━━\n`;
        msg += `💵 *Pago en efectivo al momento de la entrega o retiro en el local.*`;
      } else {
        msg += `━━━━━━━━━━━━━━━━━━\n`;
        msg += `💳 *Coordinamos link de pago o posnet al entregar/retirar en Paseo del Fuego Shopping.*`;
      }

      const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    }

    function showToast(message) {
      const b = document.getElementById('toastBanner');
      document.getElementById('toastText').textContent = message;
      b.style.opacity = '1';
      clearTimeout(window._t);
      window._t = setTimeout(() => { b.style.opacity = '0'; }, 2500);
    }

    document.addEventListener('DOMContentLoaded', () => {
      resumeHero();
      renderCategoryTabs();
      renderProductsGrid();
      renderCombos();
      renderSkinTest();
      renderOrderDrawer();
      initBankDetails();
    });