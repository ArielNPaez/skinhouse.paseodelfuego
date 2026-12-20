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
    //  CONFIGURACIÓN PRINCIPAL
    // =========================================================================
    const CONFIG = {
      whatsappNumber: '5492901464146',
      productsImgFolder: './assets/productos/',
      fallbackImg: './assets/image/hero-skinhouse.jpg',
      titular: 'Lidherma Ushuaia SKINhouse',
      alias: 'lidherma.ushuaia.mp',
      cbu: '0000003100012345678901'
    };

    // Agrupación de tus 26 carpetas exactas en 5 Secciones Madre
    const PARENT_CATEGORIES = [
      { id: 'TODOS', label: 'Todo el Catálogo', lines: [] },
      {
        id: 'FACIAL',
        label: 'Tratamiento Facial',
        lines: [
          'HYALURONIC 4D', 'AQUA SHOT', 'BIOSMOTIC', 'HYDRAPORE',
          'DHERMA SCIENCE', 'PLASMA INFUSION', 'COLLAGEN', 'RENOVAGE',
          'SILVER AGE', 'TENSE COMPLEX', 'RADIAN C', 'RETINOL A+',
          'NIACINAMIDA', 'VITA SHIEELD', 'SUPER', 'ACTIVOS CONCENTRADOS'
        ]
      },
      {
        id: 'LIMPIEZA',
        label: 'Limpieza & Equilibrio',
        lines: ['ACNEX DEPURE', 'CELLACTIVE', 'ESSENCIAL CARE', 'SKINBIOMA', 'LINEA ROJA']
      },
      {
        id: 'SOLARES',
        label: 'Solares & Bronceado',
        lines: ['DHERMA SUN', 'PROTECTOR SOLAR UVA PLUS', 'TOTAL BRONCE']
      },
      {
        id: 'CORPORAL',
        label: 'Cuidado Corporal',
        lines: ['FORMULAS CORPORALES']
      },
      {
        id: 'MAQUILLAJE',
        label: 'Maquillaje',
        lines: ['SKINCOLOR']
      }
    ];

    // CUPONES
    const CUPONES = [
      { codigo: 'BIENVENIDA10', tipo: 'porcentaje', valor: 10, descripcion: '10% OFF en tu primera compra online' },
      { codigo: 'SKINHOUSE15',  tipo: 'porcentaje', valor: 15, descripcion: '15% OFF beneficio exclusivo Instagram' },
      { codigo: 'RUTINA20',     tipo: 'porcentaje', valor: 20, descripcion: '20% OFF promoción especial' },
      { codigo: 'GIFT15000',    tipo: 'fijo',       valor: 15000, descripcion: 'Tarjeta de Regalo $15.000' },
      { codigo: 'GIFT30000',    tipo: 'fijo',       valor: 30000, descripcion: 'Tarjeta de Regalo $30.000' },
      { codigo: 'GIFT50000',    tipo: 'fijo',       valor: 50000, descripcion: 'Tarjeta de Regalo $50.000' }
    ];

    // =========================================================================
    //  CATÁLOGO COMPLETO CON TUS RUTAS EXACTAS DE IMAGEN
    // =========================================================================
    const PRODUCTS = [
      // ACNEX DEPURE
      {
        id: 'acnex-cover',
        line: 'ACNEX DEPURE',
        category: 'ACNEX DEPURE',
        badge: 'DESTACADO',
        name: 'Acnex Depure Control Cover',
        benefit: 'Corrector secativo con color que disimula imperfecciones y ayuda a controlar la oleosidad localizada.',
        size: '4 g',
        precio: 21500,
        descuento: 0,
        actives: ['Ácido Salicílico', 'Niacinamida', 'Pigmentos Correctores'],
        usage: 'Aplicá puntualmente sobre la imperfección y difuminá suavemente.',
        imagen: 'acnex_depure_control_cover_foto_producto.png'
      },
      {
        id: 'acnex-topic',
        line: 'ACNEX DEPURE',
        category: 'ACNEX DEPURE',
        badge: 'ENVÍO SIN CARGO',
        name: 'Acnex Depure Control Topic',
        benefit: 'Gel de aplicación puntual que descongestiona, purifica y acelera la resolución de imperfecciones.',
        size: '15 g',
        precio: 20900,
        descuento: 0,
        actives: ['Ácido Salicílico', 'Niacinamida', 'Azeloglicina'],
        usage: 'Colocá directamente sobre la zona a tratar 1 o 2 veces por día.',
        imagen: 'lidherma_acnex_depure_control_topic.jpg'
      },
      {
        id: 'acnex-cleanser',
        line: 'ACNEX DEPURE',
        category: 'ACNEX DEPURE',
        badge: 'DESTACADO',
        name: 'Acnex Depure Intensive Cleanser',
        benefit: 'Gel de higiene profunda que purifica poros y equilibra la oleosidad sin resecar la piel.',
        size: '100 g',
        precio: 22900,
        descuento: 0,
        actives: ['Ácido Salicílico', 'Niacinamida', 'Extracto de Sauce'],
        usage: 'Masajeá sobre el rostro húmedo mañana y noche y enjuagá con agua tibia.',
        imagen: 'lidherma_acnex_depure_intensive_cleaner.jpg'
      },

      // ACTIVOS CONCENTRADOS
      {
        id: 'ac-argireline',
        line: 'ACTIVOS CONCENTRADOS',
        category: 'ACTIVOS CONCENTRADOS',
        badge: 'CONCENTRADO',
        name: 'Argireline Amplified',
        benefit: 'Péptido concentrado de efecto tensor que atenúa líneas de expresión dinámicas.',
        size: '30 ml',
        precio: 34500,
        descuento: 0,
        actives: ['Acetil Hexapéptido-8 Amplificado'],
        usage: 'Aplicá 2 a 3 gotas en frente, entrecejo y contorno ocular mañana y noche.',
        imagen: 'lidherma_ac_argireline_amplified.png'
      },
      {
        id: 'ac-tranexamico',
        line: 'ACTIVOS CONCENTRADOS',
        category: 'ACTIVOS CONCENTRADOS',
        badge: 'NUEVO',
        name: 'Ácido Tranexámico',
        benefit: 'Sérum despigmentante que ayuda a unificar el tono y reducir manchas persistentes.',
        size: '30 ml',
        precio: 35900,
        descuento: 0,
        actives: ['Ácido Tranexámico', 'Niacinamida'],
        usage: 'Distribuí 3 gotas sobre la piel limpia antes de tu crema habitual y usá FPS de día.',
        imagen: 'lidherma_ac_tranexamico.png'
      },
      {
        id: 'ac-vitamina-c',
        line: 'ACTIVOS CONCENTRADOS',
        category: 'ACTIVOS CONCENTRADOS',
        badge: 'DESTACADO',
        name: 'Vitamina C Complex',
        benefit: 'Potente antioxidante que aporta luminosidad inmediata y protege del estrés oxidativo.',
        size: '30 ml',
        precio: 34900,
        descuento: 0,
        actives: ['Vitamina C Estabilizada', 'Antioxidantes'],
        usage: 'Aplicá por la mañana sobre rostro, cuello y escote antes del protector solar.',
        imagen: 'lidherma_ac_vitamina_c_complex.jpg'
      },

      // AQUA SHOT
      {
        id: 'aqua-shot-scrub',
        line: 'AQUA SHOT',
        category: 'AQUA SHOT',
        badge: 'NUEVO',
        name: 'Aqua Shot Gel Scrub',
        benefit: 'Exfoliante facial hidratante que renueva suavemente la superficie de la piel.',
        size: '70 g',
        precio: 24500,
        descuento: 0,
        actives: ['Microesferas Suaves', 'Agentes Hidratantes'],
        usage: 'Masajeá suavemente sobre piel húmeda 1 a 2 veces por semana y enjuagá.',
        imagen: 'aquashot_gel_scrub_nuevo_packaging.png'
      },
      {
        id: 'aqua-shot-corporal',
        line: 'AQUA SHOT',
        category: 'AQUA SHOT',
        badge: 'HIDRATACIÓN',
        name: 'Aqua Shot Crema Corporal Hidratante',
        benefit: 'Emulsión corporal de rápida absorción que retiene la humedad y deja la piel sedosa.',
        size: '250 g',
        precio: 26900,
        descuento: 0,
        actives: ['Complejo Hidratante', 'Glicerina'],
        usage: 'Aplicá en todo el cuerpo después del baño con suaves masajes.',
        imagen: 'lidherma_aqua_shot_crema_corporal_hidratante.jpg'
      },
      {
        id: 'aqua-shot-face',
        line: 'AQUA SHOT',
        category: 'AQUA SHOT',
        badge: 'DESTACADO',
        name: 'Aqua Shot Face Cream',
        benefit: 'Textura gel-crema fresca que retiene el agua intracelular durante 24 horas.',
        size: '50 g',
        precio: 27900,
        descuento: 0,
        actives: ['Aquaporinas', 'Ácido Hialurónico', 'Vitamina E'],
        usage: 'Aplicá diariamente sobre piel limpia como hidratante principal.',
        imagen: 'lidherma_aqua_shot_face_cream.jpg'
      },

      // BIOSMOTIC
      {
        id: 'biosmotic-booster',
        line: 'BIOSMOTIC',
        category: 'BIOSMOTIC',
        badge: 'DESTACADO',
        name: 'Biosmotic Water Booster',
        benefit: 'Potenciador acuoso que mejora la hidratación profunda y la elasticidad cutánea.',
        size: '30 g',
        precio: 32900,
        descuento: 0,
        actives: ['Complejo Osmoprotector', 'Ácido Hialurónico'],
        usage: 'Aplicá unas gotas antes de tu crema hidratante habitual mañana y noche.',
        imagen: 'lidherma_biosmotic_water_booster.jpg'
      },
      {
        id: 'biosmotic-drops',
        line: 'BIOSMOTIC',
        category: 'BIOSMOTIC',
        badge: 'HIDRATACIÓN',
        name: 'Biosmotic Water Drops',
        benefit: 'Emulsión ultra liviana que se transforma en gotas de agua al contacto con la piel.',
        size: '50 g',
        precio: 31500,
        descuento: 0,
        actives: ['Osmolitos Naturales', 'Ácido Hialurónico'],
        usage: 'Distribuí suavemente sobre rostro y cuello limpios.',
        imagen: 'lidherma_biosmotic_water_drops.jpg'
      },

      // CELLACTIVE
      {
        id: 'cellactive-gel',
        line: 'CELLACTIVE',
        category: 'CELLACTIVE',
        badge: 'HIGIENE',
        name: 'Cellactive Cleansing Gel',
        benefit: 'Gel de limpieza facial suave que elimina impurezas respetando la barrera protectora.',
        size: '150 g',
        precio: 23900,
        descuento: 0,
        actives: ['Tensioactivos Suaves', 'Complejo Revitalizante'],
        usage: 'Aplicá sobre rostro húmedo, masajeá y enjuagá con abundante agua.',
        imagen: 'lidherma_cellactive_cleansing_gel1_450xauto.jpg'
      },

      // COLLAGEN
      {
        id: 'collagen-glow-milk',
        line: 'COLLAGEN',
        category: 'COLLAGEN',
        badge: 'NUEVO',
        name: 'Collagen Glow Milk',
        benefit: 'Leche hidratante con colágeno que aporta firmeza, suavidad y un efecto glow luminoso.',
        size: '30 g',
        precio: 33900,
        descuento: 0,
        actives: ['Colágeno Hidrolizado', 'Péptidos'],
        usage: 'Aplicá mañana y noche sobre la piel limpia de rostro y cuello.',
        imagen: 'colllagen_glow_milk_adaptada.png'
      },

      // DHERMA SCIENCE
      {
        id: 'dherma-science-eye',
        line: 'DHERMA SCIENCE',
        category: 'DHERMA SCIENCE',
        badge: 'ENVÍO SIN CARGO',
        name: 'Dherma Science Eye Drone Technology',
        benefit: 'Tratamiento específico para el contorno de ojos que atenúa arrugas finas y ojeras.',
        size: '15 g',
        precio: 38900,
        descuento: 0,
        actives: ['Péptidos Encapsulados', 'Cafeína', 'Silicio Orgánico'],
        usage: 'Aplicá con suaves toques alrededor del contorno ocular mañana y noche.',
        imagen: 'lidherma_dherma_science_eye_drone1_680xauto.jpg'
      },
      {
        id: 'dherma-science-night',
        line: 'DHERMA SCIENCE',
        category: 'DHERMA SCIENCE',
        badge: 'DESTACADO',
        name: 'Dherma Science Night Reset Cream',
        benefit: 'Crema nocturna de reparación celular que mejora la elasticidad y firmeza.',
        size: '50 g',
        precio: 42900,
        descuento: 15,
        actives: ['Complejo Reparador Nocturno', 'Péptidos', 'Ácido Hialurónico'],
        usage: 'Aplicá cada noche sobre rostro, cuello y escote con movimientos ascendentes.',
        imagen: 'lidherma_dherma_science_night_reset_cream1_680xauto.jpg'
      },
      {
        id: 'dherma-science-proteo-c',
        line: 'DHERMA SCIENCE',
        category: 'DHERMA SCIENCE',
        badge: 'ANTIAGE',
        name: 'Dherma Science Proteo-C Solution',
        benefit: 'Ampollas faciales antioxidantes y reafirmantes que combaten el envejecimiento cutáneo.',
        size: '10 ampollas',
        precio: 41500,
        descuento: 0,
        actives: ['Proteoglicanos', 'Vitamina C', 'Ácido Hialurónico'],
        usage: 'Agitá antes de usar y aplicá sobre la piel limpia de rostro y cuello.',
        imagen: 'lidherma_dherma_science_proteo_c_solution1_680xauto.jpg'
      },

      // DHERMA SUN
      {
        id: 'dherma-sun-color',
        line: 'DHERMA SUN',
        category: 'DHERMA SUN',
        badge: 'NUEVO',
        name: 'Dherma Sun FPS 50 con Color',
        benefit: 'Protección solar alta con pigmentos minerales adaptables que unifican el tono.',
        size: '60 ml',
        precio: 33900,
        descuento: 0,
        actives: ['Filtros Amplio Espectro', 'Pigmentos Minerales'],
        usage: 'Distribuí de manera uniforme sobre el rostro cada mañana.',
        imagen: 'dherma_sun_color_nuevo_packaging_fondo_blanco1_autox301.png'
      },
      {
        id: 'dherma-sun-toque-seco',
        line: 'DHERMA SUN',
        category: 'DHERMA SUN',
        badge: 'DESTACADO',
        name: 'Dherma Sun Toque Seco FPS 50',
        benefit: 'Alta protección UVA/UVB de amplio espectro y acabado mate sedoso sin brillo.',
        size: '60 ml',
        precio: 31900,
        descuento: 10,
        actives: ['Filtros UVA/UVB Fotoestables', 'Vitamina E'],
        usage: 'Aplicá como último paso de la rutina diurna y renová cada 2 horas.',
        imagen: 'dherma_sun_toque_seco_nuevo_packaging_fondo_blanco1_autox301.png'
      },
      {
        id: 'dherma-sun-facial',
        line: 'DHERMA SUN',
        category: 'DHERMA SUN',
        badge: 'SOLAR',
        name: 'Dherma Sun Protector Facial',
        benefit: 'Fotoprotección facial diaria de textura liviana que previene el fotoenvejecimiento.',
        size: '60 g',
        precio: 30900,
        descuento: 0,
        actives: ['Filtros UVA/UVB', 'Antioxidantes'],
        usage: 'Aplicá generosamente 30 minutos antes de la exposición solar.',
        imagen: 'lid_dhermasun_1080x1080_facial1_autox301.jpg'
      },

      // ESSENCIAL CARE
      {
        id: 'essential-cleansing',
        line: 'ESSENCIAL CARE',
        category: 'ESSENCIAL CARE',
        badge: 'ESENCIAL',
        name: 'Essential Care Cleansing Gel',
        benefit: 'Gel de higiene diaria equilibrante que limpia con suavidad todo tipo de piel.',
        size: '150 g',
        precio: 21900,
        descuento: 0,
        actives: ['Tensioactivos Suaves', 'Extractos Botánicos'],
        usage: 'Masajeá sobre rostro húmedo mañana y noche y enjuagá.',
        imagen: 'cleansing_gel_essential_care_adaptada.png'
      },
      {
        id: 'essential-gel-cream',
        line: 'ESSENCIAL CARE',
        category: 'ESSENCIAL CARE',
        badge: 'ESENCIAL',
        name: 'Essential Care Gel Cream',
        benefit: 'Emulsión liviana de hidratación diaria para mantener la piel fresca y suave.',
        size: '50 g',
        precio: 24900,
        descuento: 0,
        actives: ['Agentes Hidratantes', 'Vitamina E'],
        usage: 'Aplicá sobre piel limpia por la mañana y por la noche.',
        imagen: 'gel_cream_essential_care_adaptada.png'
      },
      {
        id: 'essential-intensive',
        line: 'ESSENCIAL CARE',
        category: 'ESSENCIAL CARE',
        badge: 'NUTRICIÓN',
        name: 'Fórmula Intensive Care',
        benefit: 'Emulsión nutritiva y reparadora para pieles secas o expuestas al clima frío.',
        size: '50 g',
        precio: 26900,
        descuento: 0,
        actives: ['Lípidos Emolientes', 'Vitamina E'],
        usage: 'Distribuí suavemente sobre rostro y cuello limpios.',
        imagen: 'lidherma_formula_intensive_care1.jpg'
      },

      // FORMULAS CORPORALES
      {
        id: 'corp-drenante',
        line: 'FORMULAS CORPORALES',
        category: 'FORMULAS CORPORALES',
        badge: 'CORPORAL',
        name: 'Corporal Drenante Pro',
        benefit: 'Emulsión corporal diseñada para favorecer la microcirculación y aliviar la sensación de pesadez.',
        size: '250 g',
        precio: 29900,
        descuento: 0,
        actives: ['Activos Drenantes', 'Extractos Vegetales'],
        usage: 'Aplicá con masajes ascendentes en piernas y zonas deseadas.',
        imagen: 'corporal_drenanterpro_imagen_web1.png'
      },
      {
        id: 'corp-estrias',
        line: 'FORMULAS CORPORALES',
        category: 'FORMULAS CORPORALES',
        badge: 'CORPORAL',
        name: 'Corporal Estrías Pro',
        benefit: 'Tratamiento corporal que mejora la elasticidad y ayuda a atenuar la apariencia de estrías.',
        size: '250 g',
        precio: 29900,
        descuento: 0,
        actives: ['Centella Asiática', 'Colágeno', 'Elastina'],
        usage: 'Masajeá suavemente en la zona afectada 1 a 2 veces por día.',
        imagen: 'corporal_estras_pro_imagen_web3.png'
      },
      {
        id: 'corp-reductora',
        line: 'FORMULAS CORPORALES',
        category: 'FORMULAS CORPORALES',
        badge: 'CORPORAL',
        name: 'Corporal Reductora Pro',
        benefit: 'Emulsión modeladora de rápida absorción que mejora la firmeza y textura de la piel.',
        size: '250 g',
        precio: 30900,
        descuento: 0,
        actives: ['Cafeína', 'L-Carnitina'],
        usage: 'Aplicá diariamente con masajes circulares vigorosos.',
        imagen: 'corporal_reductora_pro_imagen_web.png'
      },

      // HYALURONIC 4D
      {
        id: 'hyalu-4d-foam',
        line: 'HYALURONIC 4D',
        category: 'HYALURONIC 4D',
        badge: 'HIGIENE',
        name: 'Hyaluronic 4D Cleansing Foam',
        benefit: 'Espuma de limpieza suave que higieniza en profundidad dejando la piel hidratada.',
        size: '150 ml',
        precio: 25900,
        descuento: 0,
        actives: ['Ácido Hialurónico 4D', 'Agentes Limpiadores Suaves'],
        usage: 'Aplicá sobre el rostro húmedo, masajeá suavemente y enjuagá.',
        imagen: 'lidherma_hyaluronic_4d_cleansing_foam.jpg'
      },
      {
        id: 'hyalu-4d-rich',
        line: 'HYALURONIC 4D',
        category: 'HYALURONIC 4D',
        badge: 'DESTACADO',
        name: 'Hyaluronic 4D Rich Cream',
        benefit: 'Crema nutritiva de hidratación multinivel ideal para pieles secas y clima frío.',
        size: '50 g',
        precio: 35900,
        descuento: 0,
        actives: ['Ácido Hialurónico 4D', 'Manteca de Karité'],
        usage: 'Aplicá mañana y noche sobre rostro, cuello y escote.',
        imagen: 'lidherma_hyaluronic_4d_rich_cream.jpg'
      },
      {
        id: 'hyalu-4d-serum',
        line: 'HYALURONIC 4D',
        category: 'HYALURONIC 4D',
        badge: 'DESTACADO',
        name: 'Hyaluronic 4D Serum',
        benefit: 'Concentrado hidratante multinivel con cuatro pesos moleculares de ácido hialurónico.',
        size: '30 ml',
        precio: 34900,
        descuento: 10,
        actives: ['Ácido Hialurónico 4D', 'Pantenol', 'Glicerina Vegetal'],
        usage: 'Aplicá 3 a 4 gotas sobre la piel limpia de rostro y cuello mañana y noche.',
        imagen: 'lidherma_hyaluronic_4d_serum.jpg'
      },

      // HYDRAPORE
      {
        id: 'hydrapore-lotion',
        line: 'HYDRAPORE',
        category: 'HYDRAPORE',
        badge: 'HIDRATACIÓN',
        name: 'Hydrapore Loción',
        benefit: 'Loción refrescante que equilibra, tonifica y prepara la piel para absorber activos.',
        size: '125 ml',
        precio: 22900,
        descuento: 0,
        actives: ['Aquaporinas', 'Extractos Calmantes'],
        usage: 'Brumizá o aplicá con algodón después de la limpieza.',
        imagen: 'hydrapore_lotion_125_ml.png'
      },
      {
        id: 'hydrapore-ojos',
        line: 'HYDRAPORE',
        category: 'HYDRAPORE',
        badge: 'CONTORNO',
        name: 'Hydrapore Contorno de Ojos',
        benefit: 'Gel crema liviano que hidrata intensamente y suaviza líneas por deshidratación.',
        size: '15 g',
        precio: 26900,
        descuento: 0,
        actives: ['Aquaporinas', 'Ácido Hialurónico'],
        usage: 'Aplicá con suaves golpecitos en el contorno ocular.',
        imagen: 'lidherma_hydrapore_contorno_de_ojos.jpg'
      },
      {
        id: 'hydrapore-gel-cream',
        line: 'HYDRAPORE',
        category: 'HYDRAPORE',
        badge: 'DESTACADO',
        name: 'Hydrapore Gel Cream',
        benefit: 'Hidratante facial que estimula los canales naturales de agua de la piel.',
        size: '50 g',
        precio: 28900,
        descuento: 0,
        actives: ['Aquaporinas', 'Ácido Hialurónico'],
        usage: 'Distribuí sobre el rostro limpio mañana y noche.',
        imagen: 'lidherma_hydrapore_gel_cream.jpg'
      },

      // LINEA ROJA
      {
        id: 'lr-despigmentante',
        line: 'LINEA ROJA',
        category: 'LINEA ROJA',
        badge: 'ESPECIALISTA',
        name: 'Fórmula Despigmentante',
        benefit: 'Emulsión aclarante orientada a atenuar manchas y unificar el tono cutáneo.',
        size: '30 g',
        precio: 32500,
        descuento: 0,
        actives: ['Activos Despigmentantes', 'Antioxidantes'],
        usage: 'Aplicá por la noche sobre la zona hiperpigmentada y usá FPS durante el día.',
        imagen: 'lidherma_formula_despigmentante.jpg'
      },
      {
        id: 'lr-jabon-liquido',
        line: 'LINEA ROJA',
        category: 'LINEA ROJA',
        badge: 'HIGIENE',
        name: 'Fórmula Jabón Líquido',
        benefit: 'Higiene facial y corporal suave de uso diario para pieles sensibles o reactivas.',
        size: '250 ml',
        precio: 21500,
        descuento: 0,
        actives: ['Tensioactivos Suaves'],
        usage: 'Aplicá sobre piel húmeda, hacé espuma suave y enjuagá.',
        imagen: 'lidherma_formula_jabon_liquido.jpg'
      },
      {
        id: 'lr-lumin-eyes',
        line: 'LINEA ROJA',
        category: 'LINEA ROJA',
        badge: 'OJOS',
        name: 'Lumin Eyes',
        benefit: 'Emulsión iluminadora para el contorno de ojos que ayuda a mejorar bolsas y ojeras.',
        size: '15 g',
        precio: 29900,
        descuento: 0,
        actives: ['Péptidos', 'Pigmentos Iluminadores'],
        usage: 'Aplicá con suaves toques en la zona periocular mañana y noche.',
        imagen: 'lumin_eyes_nuevo_packaging_foto_adaptada.png'
      },

      // NIACINAMIDA
      {
        id: 'niacinamida-cream',
        line: 'NIACINAMIDA',
        category: 'NIACINAMIDA',
        badge: 'BARRERA',
        name: 'Niacinamida Cream',
        benefit: 'Crema facial equilibrante que fortalece la barrera cutánea y suaviza la textura.',
        size: '50 g',
        precio: 29900,
        descuento: 0,
        actives: ['Niacinamida', 'Ceramidas'],
        usage: 'Aplicá mañana y noche sobre el rostro limpio.',
        imagen: 'niacinamide_cream.png'
      },
      {
        id: 'niacinamida-micelar',
        line: 'NIACINAMIDA',
        category: 'NIACINAMIDA',
        badge: 'HIGIENE',
        name: 'Niacinamida Agua Micelar',
        benefit: 'Limpieza suave sin enjuague que desmaquilla, calma y regula el sebo.',
        size: '190 ml',
        precio: 21900,
        descuento: 0,
        actives: ['Niacinamida', 'Micelas Suaves'],
        usage: 'Embebé un algodón y deslizalo suavemente por rostro y ojos.',
        imagen: 'niacinamide_micellar_water.png'
      },
      {
        id: 'niacinamida-serum',
        line: 'NIACINAMIDA',
        category: 'NIACINAMIDA',
        badge: 'DESTACADO',
        name: 'Niacinamida Serum',
        benefit: 'Concentrado multifunción que minimiza poros visibles, calma rojeces y unifica el tono.',
        size: '30 ml',
        precio: 31500,
        descuento: 0,
        actives: ['Niacinamida Pura', 'Zinc'],
        usage: 'Aplicá 3 a 4 gotas sobre piel limpia antes de tu crema.',
        imagen: 'niacinamide_serum.png'
      },

      // PLASMA INFUSION
      {
        id: 'plasma-eye',
        line: 'PLASMA INFUSION',
        category: 'PLASMA INFUSION',
        badge: 'ANTIAGE',
        name: 'Plasma Infusion Eye Contour',
        benefit: 'Contorno de ojos rejuvenecedor que mejora la firmeza y reduce signos de fatiga.',
        size: '15 g',
        precio: 36900,
        descuento: 0,
        actives: ['Factores de Crecimiento Biomiméticos', 'Péptidos'],
        usage: 'Aplicá mañana y noche alrededor del ojo con suaves toques.',
        imagen: 'lidherma_plasma_infusion_eye_contour.jpg'
      },
      {
        id: 'plasma-face',
        line: 'PLASMA INFUSION',
        category: 'PLASMA INFUSION',
        badge: 'ANTIAGE',
        name: 'Plasma Infusion Face Cream',
        benefit: 'Crema facial de rejuvenecimiento integral que devuelve volumen y vitalidad.',
        size: '50 g',
        precio: 39900,
        descuento: 0,
        actives: ['Complejo Energizante', 'Ácido Hialurónico'],
        usage: 'Distribuí sobre rostro, cuello y escote mañana y noche.',
        imagen: 'lidherma_plasma_infusion_face_cream.jpg'
      },
      {
        id: 'plasma-serum',
        line: 'PLASMA INFUSION',
        category: 'PLASMA INFUSION',
        badge: 'DESTACADO',
        name: 'Plasma Infusion Serum',
        benefit: 'Sérum revitalizante de textura sedosa que estimula la renovación celular.',
        size: '30 ml',
        precio: 38900,
        descuento: 0,
        actives: ['Factores de Crecimiento Biomiméticos', 'Silicio'],
        usage: 'Aplicá sobre piel limpia antes de la crema hidratante.',
        imagen: 'lidherma_plasma_infusion_serum.jpg'
      },

      // PROTECTOR SOLAR UVA PLUS
      {
        id: 'uva-plus-spf30',
        line: 'PROTECTOR SOLAR UVA PLUS',
        category: 'PROTECTOR SOLAR UVA PLUS',
        badge: 'SOLAR',
        name: 'Protector Solar SPF 30 Spray',
        benefit: 'Bruma solar de fácil aplicación y rápida absorción para rostro y cuerpo.',
        size: '150 ml',
        precio: 29900,
        descuento: 0,
        actives: ['Filtros UVA/UVB', 'Vitamina E'],
        usage: 'Rociá de forma uniforme 30 minutos antes de exponerte al sol y reaplicá.',
        imagen: 'lidherma_solares_spf_30_spray1_680xauto.jpg'
      },

      // RADIAN C
      {
        id: 'radian-c-body',
        line: 'RADIAN C',
        category: 'RADIAN C',
        badge: 'CORPORAL',
        name: 'Radian C Firming Body Cream',
        benefit: 'Emulsión corporal con Vitamina C que aporta luminosidad, firmeza e hidratación.',
        size: '250 g',
        precio: 29500,
        descuento: 0,
        actives: ['Vitamina C Estabilizada', 'Agentes Reafirmantes'],
        usage: 'Aplicá diariamente en todo el cuerpo con suaves masajes.',
        imagen: 'lidherma_radian_c_firming_body_cream.jpg'
      },
      {
        id: 'radian-c-hand',
        line: 'RADIAN C',
        category: 'RADIAN C',
        badge: 'MANOS',
        name: 'Radian C Hand Cream',
        benefit: 'Crema de manos antioxidante que suaviza, protege y ayuda a prevenir manchas.',
        size: '50 g',
        precio: 16900,
        descuento: 0,
        actives: ['Vitamina C', 'Manteca de Karité'],
        usage: 'Reaplicá varias veces al día, especialmente después de lavar las manos.',
        imagen: 'lidherma_radian_c_hand_cream.jpg'
      },
      {
        id: 'radian-c-face',
        line: 'RADIAN C',
        category: 'RADIAN C',
        badge: 'DESTACADO',
        name: 'Radian C Lightening Face Cream',
        benefit: 'Crema facial iluminadora con Vitamina C que revitaliza pieles apagadas.',
        size: '50 g',
        precio: 36500,
        descuento: 0,
        actives: ['Vitamina C Estabilizada', 'Vitamina E'],
        usage: 'Aplicá por la mañana y/o noche antes del protector solar.',
        imagen: 'lidherma_radian_c_lightening_face_cream.jpg'
      },

      // RENOVAGE
      {
        id: 'renovage-normal-oily',
        line: 'RENOVAGE',
        category: 'RENOVAGE',
        badge: 'ANTIAGE',
        name: 'Renovage Normal & Oily Skin',
        benefit: 'Emulsión antiage de textura liviana pensada para pieles normales a grasas.',
        size: '50 g',
        precio: 34900,
        descuento: 0,
        actives: ['Activos Renovadores', 'Niacinamida'],
        usage: 'Aplicá mañana y noche sobre rostro limpio.',
        imagen: 'renovage_normal_and_oil_skin_foto_producto_adaptada.png'
      },
      {
        id: 'renovage-sensitive',
        line: 'RENOVAGE',
        category: 'RENOVAGE',
        badge: 'SENSIBLE',
        name: 'Renovage Sensitive Skin',
        benefit: 'Tratamiento antiage calmante que fortalece la tolerancia de pieles sensibles.',
        size: '50 g',
        precio: 35900,
        descuento: 0,
        actives: ['Agentes Calmantes', 'Complejo Reparador'],
        usage: 'Distribuí suavemente sobre rostro y cuello limpios.',
        imagen: 'renovage_sensitive_skin_foto_producto_adaptada.png'
      },
      {
        id: 'renovage-ultra-dry',
        line: 'RENOVAGE',
        category: 'RENOVAGE',
        badge: 'NUTRICIÓN',
        name: 'Renovage Ultra Dry Skin',
        benefit: 'Crema rica antiage que nutre intensamente y restaura el confort en pieles muy secas.',
        size: '50 g',
        precio: 35900,
        descuento: 0,
        actives: ['Lípidos Nutritivos', 'Ácido Hialurónico'],
        usage: 'Aplicá mañana y noche en rostro, cuello y escote.',
        imagen: 'renovage_ultra_dry_skin_foto_producto_adaptada.png'
      },

      // RETINOL A+
      {
        id: 'retinol-emulsion-a',
        line: 'RETINOL A+',
        category: 'RETINOL A+',
        badge: 'RENOVACIÓN',
        name: 'Retinol A+ Emulsión',
        benefit: 'Fórmula renovadora que mejora la textura cutánea y atenúa arrugas finas.',
        size: '30 g',
        precio: 33900,
        descuento: 0,
        actives: ['Retinol', 'Vitamina E'],
        usage: 'Aplicá por la noche sobre piel limpia y usá FPS 50 al día siguiente.',
        imagen: 'emulsin_a_adaptada.png'
      },
      {
        id: 'retinol-emulsion-cream',
        line: 'RETINOL A+',
        category: 'RETINOL A+',
        badge: 'NOCHE',
        name: 'Retinol A+ Emulsion Cream',
        benefit: 'Crema nocturna antiedad que estimula la renovación celular y la firmeza.',
        size: '50 g',
        precio: 35900,
        descuento: 0,
        actives: ['Retinol Encapsulado', 'Ceramidas'],
        usage: 'Aplicá por las noches en rostro y cuello evitando el contorno ocular.',
        imagen: 'lidherma_retinol_a_emulsion_cream.jpg'
      },
      {
        id: 'retinol-daily-cream',
        line: 'RETINOL A+',
        category: 'RETINOL A+',
        badge: 'USO DIARIO',
        name: 'Retinol A+ Daily Cream',
        benefit: 'Crema diaria de renovación suave para pieles acostumbradas al retinol.',
        size: '50 g',
        precio: 34900,
        descuento: 0,
        actives: ['Vitamina A', 'Agentes Hidratantes'],
        usage: 'Aplicá diariamente acompañada de fotoprotección solar.',
        imagen: 'lidherma_retinol_a_emulsion_daily_cream.jpg'
      },

      // SILVER AGE
      {
        id: 'silver-age-day',
        line: 'SILVER AGE',
        category: 'SILVER AGE',
        badge: 'PIELES MADURAS',
        name: 'Silver Age Day Cream',
        benefit: 'Crema de día redensificante que nutre y protege las pieles maduras.',
        size: '50 g',
        precio: 36900,
        descuento: 0,
        actives: ['Péptidos Redensificantes', 'Filtros UV'],
        usage: 'Aplicá cada mañana sobre rostro, cuello y escote.',
        imagen: 'lidherma_silver_age_day_cream.jpg'
      },
      {
        id: 'silver-age-night',
        line: 'SILVER AGE',
        category: 'SILVER AGE',
        badge: 'PIELES MADURAS',
        name: 'Silver Age Night Cream',
        benefit: 'Crema nocturna nutritiva que recupera la firmeza y confort durante el descanso.',
        size: '50 g',
        precio: 37900,
        descuento: 0,
        actives: ['Complejo Nutritivo', 'Ceramidas'],
        usage: 'Aplicá cada noche sobre la piel limpia.',
        imagen: 'lidherma_silver_age_night_cream.jpg'
      },

      // SKINBIOMA
      {
        id: 'skinbioma-micelar',
        line: 'SKINBIOMA',
        category: 'SKINBIOMA',
        badge: 'MICROBIOMA',
        name: 'Skinbioma Agua Micelar',
        benefit: 'Limpieza prebiótica suave que remueve impurezas cuidando la flora cutánea.',
        size: '190 ml',
        precio: 22900,
        descuento: 0,
        actives: ['Prebióticos', 'Micelas Suaves'],
        usage: 'Deslizá con un algodón sobre rostro, ojos y labios sin enjuagar.',
        imagen: 'lidherma_skinbioma_micelar_water.jpg'
      },
      {
        id: 'skinbioma-water-gel',
        line: 'SKINBIOMA',
        category: 'SKINBIOMA',
        badge: 'MICROBIOMA',
        name: 'Skinbioma Water Gel',
        benefit: 'Gel hidratante con prebióticos que equilibra y protege la barrera natural.',
        size: '50 g',
        precio: 29900,
        descuento: 0,
        actives: ['Prebióticos', 'Ácido Hialurónico'],
        usage: 'Aplicá mañana y noche sobre piel limpia.',
        imagen: 'lidherma_skinbioma_water_gel.jpg'
      },
      {
        id: 'skinbioma-lotion',
        line: 'SKINBIOMA',
        category: 'SKINBIOMA',
        badge: 'MICROBIOMA',
        name: 'Skinbioma Loción',
        benefit: 'Bruma tonificante que restaura el equilibrio del microbioma y calma la piel.',
        size: '125 ml',
        precio: 23900,
        descuento: 0,
        actives: ['Prebióticos', 'Extractos Calmantes'],
        usage: 'Brumizá sobre el rostro limpio antes de tu sérum o crema.',
        imagen: 'lotion_skinbioma_adaptada.png'
      },

      // SKINCOLOR
      {
        id: 'skincolor-blush',
        line: 'SKINCOLOR',
        category: 'SKINCOLOR',
        badge: 'MAQUILLAJE',
        name: 'SKINcolor Creamy Blush Balm Bronze',
        benefit: 'Rubor en bálsamo cremoso de acabado natural y fácil difuminado.',
        size: '10 g',
        precio: 24900,
        descuento: 0,
        actives: ['Pigmentos Minerales', 'Agentes Emolientes'],
        usage: 'Aplicá en mejillas con dedos o brocha y difuminá suavemente.',
        imagen: 'SKINcolor-Creamy-Blush-Balm-Bronze.webp'
      },
      {
        id: 'skincolor-eyeliner',
        line: 'SKINCOLOR',
        category: 'SKINCOLOR',
        badge: 'MAQUILLAJE',
        name: 'SKINcolor Ink Eyeliner Black',
        benefit: 'Delineador líquido negro intenso de alta precisión y larga duración.',
        size: '1.2 ml',
        precio: 19900,
        descuento: 0,
        actives: ['Pigmentos Intensos'],
        usage: 'Trazá una línea precisa a ras de las pestañas superiores.',
        imagen: 'SKINcolor-Ink-Eyeliner-Black.webp'
      },
      {
        id: 'skincolor-lipliner',
        line: 'SKINCOLOR',
        category: 'SKINCOLOR',
        badge: 'MAQUILLAJE',
        name: 'SKINcolor Lip Liner Red',
        benefit: 'Delineador labial cremoso tono rojo que define y prolonga la duración del labial.',
        size: '1.2 g',
        precio: 17900,
        descuento: 0,
        actives: ['Ceras Suaves', 'Vitamina E'],
        usage: 'Perfilá el contorno de los labios antes de aplicar tu labial.',
        imagen: 'SKINcolor-Lip-Liner-Red.webp'
      },

      // SUPER
      {
        id: 'super-eyes-lash',
        line: 'SUPER',
        category: 'SUPER',
        badge: 'PESTAÑAS',
        name: 'Super Eyes & Lash',
        benefit: 'Tratamiento fortalecedor para pestañas y contorno ocular que mejora la densidad.',
        size: '15 g',
        precio: 28900,
        descuento: 0,
        actives: ['Péptidos Fortalecedores', 'Pantenol'],
        usage: 'Aplicá mañana y noche sobre la línea de pestañas y contorno limpio.',
        imagen: 'super_eyes_lash_adaptada3_680xauto.png'
      },
      {
        id: 'super-dark-spot',
        line: 'SUPER',
        category: 'SUPER',
        badge: 'MANCHAS',
        name: 'Super Serum Dark Spot Repair',
        benefit: 'Sérum concentrado corrector que ayuda a disminuir manchas y unificar el tono.',
        size: '30 ml',
        precio: 34900,
        descuento: 0,
        actives: ['Activos Despigmentantes', 'Niacinamida'],
        usage: 'Aplicá por la noche y combiná con protector solar FPS 50 durante el día.',
        imagen: 'super_serum_dark_spot_repair_adaptada3_680xauto.png'
      },
      {
        id: 'super-moisturizer',
        line: 'SUPER',
        category: 'SUPER',
        badge: 'HIDRATACIÓN',
        name: 'Super Serum Moisturizer',
        benefit: 'Sérum ultra hidratante de rápida absorción para devolver suavidad inmediata.',
        size: '30 ml',
        precio: 33900,
        descuento: 0,
        actives: ['Ácido Hialurónico', 'Complejo Humectante'],
        usage: 'Aplicá 3 gotas sobre piel limpia mañana y noche.',
        imagen: 'super_serum_moisturizer_adaptada3_680xauto.png'
      },

      // TENSE COMPLEX
      {
        id: 'tense-emulsion',
        line: 'TENSE COMPLEX',
        category: 'TENSE COMPLEX',
        badge: 'FIRMEZA',
        name: 'Tense Complex Emulsión',
        benefit: 'Emulsión reafirmante de textura liviana que mejora la elasticidad facial.',
        size: '50 g',
        precio: 35900,
        descuento: 0,
        actives: ['Complejo Tensor', 'Péptidos'],
        usage: 'Aplicá con movimientos ascendentes sobre rostro y cuello.',
        imagen: 'tense_complex_emulsion_adaptada_3_450xauto.png'
      },
      {
        id: 'tense-face-cream',
        line: 'TENSE COMPLEX',
        category: 'TENSE COMPLEX',
        badge: 'FIRMEZA',
        name: 'Tense Complex Face Cream',
        benefit: 'Crema facial de efecto tensor que redefine el óvalo facial.',
        size: '50 g',
        precio: 37900,
        descuento: 0,
        actives: ['Activos Reafirmantes', 'Ácido Hialurónico'],
        usage: 'Distribuí mañana y noche en rostro, cuello y escote.',
        imagen: 'tense_complex_face_cream1_450xauto.jpg'
      },
      {
        id: 'tense-serum',
        line: 'TENSE COMPLEX',
        category: 'TENSE COMPLEX',
        badge: 'DESTACADO',
        name: 'Tense Complex Serum',
        benefit: 'Sérum concentrado de efecto lifting inmediato y firmeza progresiva.',
        size: '30 ml',
        precio: 36900,
        descuento: 0,
        actives: ['Polímeros Tensores', 'Péptidos'],
        usage: 'Aplicá antes de tu crema habitual mañana y noche.',
        imagen: 'tense_complex_serum1_450xauto.jpg'
      },

      // TOTAL BRONCE
      {
        id: 'total-bronze',
        line: 'TOTAL BRONCE',
        category: 'TOTAL BRONCE',
        badge: 'AUTOBRONCEANTE',
        name: 'Total Bronze',
        benefit: 'Autobronceante progresivo de acabado natural y uniforme sin exposición solar.',
        size: '150 g',
        precio: 27900,
        descuento: 0,
        actives: ['DHA Vegetal', 'Agentes Hidratantes'],
        usage: 'Exfoliá previamente, aplicá de forma pareja y lavá tus manos al finalizar.',
        imagen: 'ldh_total_bronze_150g_mobile_001_680xauto.jpg'
      },

      // VITA SHIEELD
      {
        id: 'vita-shield-ageless',
        line: 'VITA SHIEELD',
        category: 'VITA SHIEELD',
        badge: 'ANTIOXIDANTE',
        name: 'Vita Shield Ageless Complex',
        benefit: 'Complejo multivitamínico antiedad que protege frente al estrés oxidativo.',
        size: '30 g',
        precio: 33900,
        descuento: 0,
        actives: ['Vitaminas A, C y E', 'Antioxidantes'],
        usage: 'Aplicá diariamente sobre rostro y cuello limpios.',
        imagen: 'lidherma_vita_shield_ageless_comple.jpg'
      },
      {
        id: 'vita-shield-hydra',
        line: 'VITA SHIEELD',
        category: 'VITA SHIEELD',
        badge: 'HIDRATACIÓN',
        name: 'Vita Shield Hydra Complex',
        benefit: 'Emulsión hidratante con vitaminas que refuerza la barrera cutánea.',
        size: '30 g',
        precio: 32900,
        descuento: 0,
        actives: ['Complejo Vitamínico', 'Ácido Hialurónico'],
        usage: 'Distribuí suavemente sobre piel limpia mañana y noche.',
        imagen: 'lidherma_vita_shield_hydra_complex.jpg'
      }
    ];

    // RUTINAS COMPLETAS (COMBOS CON DESCUENTO)
    const COMBOS = [
      {
        id: 'rutina-clima-austral',
        nombre: 'Rutina Completa Hidratación Austral',
        descripcion: 'El trío esencial para proteger tu piel del frío, el viento y la calefacción de Ushuaia.',
        descuentoPorcentaje: 15,
        productIds: ['hyalu-4d-foam', 'hyalu-4d-serum', 'hyalu-4d-rich']
      },
      {
        id: 'rutina-glow-diurno',
        nombre: 'Rutina Completa Luminosidad & Protección',
        descripcion: 'Vitamina C antioxidante + hidratación liviana + fotoprotección toque seco para el día.',
        descuentoPorcentaje: 12,
        productIds: ['radian-c-face', 'aqua-shot-face', 'dherma-sun-toque-seco']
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
        descripcion: 'Purificación suave de poros, niacinamida equilibrante y protección solar mate.',
        descuentoPorcentaje: 10,
        productIds: ['acnex-cleanser', 'niacinamida-serum', 'dherma-sun-toque-seco']
      }
    ];

    // =========================================================================
    //  FUNCIONES INTERNAS
    // =========================================================================
    let currentParent = 'TODOS';
    let currentCategory = 'TODOS';
    let currentSearch = '';
    let orderCart = [];
    let appliedCoupon = null;

    function formatARS(num) {
      return '$' + Math.round(num).toLocaleString('es-AR');
    }
    function getProductImg(prod) {
      const safeFolder = encodeURIComponent(prod.category);
      const safeFile = encodeURIComponent(prod.imagen);
      return `${CONFIG.productsImgFolder}${safeFolder}/${safeFile}`;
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
    function hasCustomItemsInCart() {
      return orderCart.some(i => i.type === 'custom');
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

    // SECCIONES MADRE Y SUB-SECCIONES
    function renderCategoryTabs() {
      const parentEl = document.getElementById('parentCategoryTabs');
      const subEl = document.getElementById('subCategoryTabs');

      parentEl.innerHTML = PARENT_CATEGORIES.map(parent => `
        <button
          onclick="selectParentCategory('${parent.id}')"
          class="text-[11px] font-bold tracking-[0.12em] uppercase px-4 py-2.5 transition rounded-full border ${
            parent.id === currentParent
              ? 'bg-lidherma-black text-white border-lidherma-black shadow-sm'
              : 'bg-white text-lidherma-black border-lidherma-border hover:border-lidherma-red hover:text-lidherma-red'
          }"
        >
          ${parent.label}
        </button>
      `).join('');

      const activeParent = PARENT_CATEGORIES.find(p => p.id === currentParent);
      if (!activeParent || activeParent.lines.length === 0) {
        subEl.classList.add('hidden');
        subEl.classList.remove('flex');
        subEl.innerHTML = '';
        return;
      }

      subEl.classList.remove('hidden');
      subEl.classList.add('flex');

      const allBtn = `
        <button
          onclick="filterProducts('TODOS')"
          class="text-[10px] font-bold tracking-[0.12em] uppercase px-3 py-1.5 transition border ${
            currentCategory === 'TODOS'
              ? 'bg-lidherma-red text-white border-lidherma-red'
              : 'bg-lidherma-alabaster text-lidherma-black border-lidherma-border hover:border-lidherma-black'
          }"
        >
          Todas en ${activeParent.label}
        </button>
      `;

      const linesHtml = activeParent.lines.map(line => `
        <button
          onclick="filterProducts('${line.replace(/'/g, "\\'")}')"
          class="text-[10px] font-bold tracking-[0.12em] uppercase px-3 py-1.5 transition border ${
            currentCategory === line
              ? 'bg-lidherma-red text-white border-lidherma-red'
              : 'bg-lidherma-alabaster text-lidherma-black border-lidherma-border hover:border-lidherma-black'
          }"
        >
          ${line}
        </button>
      `).join('');

      subEl.innerHTML = allBtn + linesHtml;
    }

    function selectParentCategory(parentId) {
      currentParent = parentId;
      currentCategory = 'TODOS';
      renderCategoryTabs();
      renderProductsGrid();
    }

    function filterProducts(cat) {
      if (cat === 'TODOS') {
        currentCategory = 'TODOS';
      } else {
        currentCategory = cat;
        const owner = PARENT_CATEGORIES.find(p => p.lines.includes(cat));
        if (owner) currentParent = owner.id;
      }
      renderCategoryTabs();
      renderProductsGrid();
    }

    // BUSCADORES SINCRONIZADOS (Header + Catálogo)
    function handleSearchInput(val) {
      currentSearch = val.trim().toLowerCase();
      const headerInput = document.getElementById('catalogSearchInput');
      const inlineInput = document.getElementById('catalogInlineSearchInput');
      const clearBtn = document.getElementById('inlineSearchClearBtn');

      if (headerInput && headerInput.value !== val) headerInput.value = val;
      if (inlineInput && inlineInput.value !== val) inlineInput.value = val;
      if (clearBtn) clearBtn.classList.toggle('hidden', !val.trim());

      renderProductsGrid();
    }
    function toggleSearchBar() {
      const bar = document.getElementById('headerSearchBar');
      bar.classList.toggle('hidden');
      if (!bar.classList.contains('hidden')) document.getElementById('catalogSearchInput').focus();
    }
    function clearSearch() {
      currentSearch = '';
      const headerInput = document.getElementById('catalogSearchInput');
      const inlineInput = document.getElementById('catalogInlineSearchInput');
      const noteInput = document.getElementById('missingProductNote');
      const clearBtn = document.getElementById('inlineSearchClearBtn');

      if (headerInput) headerInput.value = '';
      if (inlineInput) inlineInput.value = '';
      if (noteInput) noteInput.value = '';
      if (clearBtn) clearBtn.classList.add('hidden');

      renderProductsGrid();
    }
    function toggleMobileMenu() { document.getElementById('mobileNavPanel').classList.toggle('hidden'); }

    function renderProductsGrid() {
      const grid = document.getElementById('productsGrid');
      const emptyBox = document.getElementById('emptySearchBox');
      const activeParent = PARENT_CATEGORIES.find(p => p.id === currentParent);

      const filtered = PRODUCTS.filter(p => {
        let matchCat = true;
        if (currentCategory !== 'TODOS') {
          matchCat = p.category === currentCategory;
        } else if (activeParent && activeParent.lines.length > 0) {
          matchCat = activeParent.lines.includes(p.category);
        }
        const matchQuery = !currentSearch ||
          p.name.toLowerCase().includes(currentSearch) ||
          p.line.toLowerCase().includes(currentSearch) ||
          p.benefit.toLowerCase().includes(currentSearch) ||
          (p.actives && p.actives.join(' ').toLowerCase().includes(currentSearch));
        return matchCat && matchQuery;
      });
      document.getElementById('productCountLabel').textContent = `${filtered.length} producto${filtered.length === 1 ? '' : 's'}`;

      if (filtered.length === 0) {
        grid.innerHTML = '';
        const rawQuery = (document.getElementById('catalogInlineSearchInput')?.value || document.getElementById('catalogSearchInput')?.value || '').trim();
        document.getElementById('missingProductName').textContent = rawQuery || 'este producto';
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
            <div onclick="openProductModal('${prod.id}')" class="relative aspect-square bg-[#F8F8F8] p-6 overflow-hidden cursor-pointer flex items-center justify-center">
              ${hasDiscount
                ? `<span class="absolute top-3 left-3 z-10 bg-lidherma-red text-white text-[11px] font-extrabold tracking-wider uppercase px-2.5 py-1 rounded-sm shadow-sm">
                     ${prod.descuento}% OFF
                   </span>`
                : `<span class="absolute top-3 left-3 z-10 bg-lidherma-black text-white text-[9px] font-bold tracking-[0.16em] uppercase px-2 py-1">
                     ${prod.badge}
                   </span>`
              }
              <img 
                src="${getProductImg(prod)}" 
                loading="lazy"
                onerror="this.src='${CONFIG.fallbackImg}'"
                alt="${prod.name}"
                class="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-500"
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

    // AGREGAR PRODUCTO FALTANTE / A COTIZAR AL CARRITO
    function addMissingProductToCart() {
      const rawName = (document.getElementById('catalogInlineSearchInput')?.value || document.getElementById('catalogSearchInput')?.value || '').trim();
      if (!rawName) return;
      const note = (document.getElementById('missingProductNote')?.value || '').trim();

      const customId = 'custom-' + rawName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const existing = orderCart.find(i => i.type === 'custom' && i.id === customId);
      if (existing) {
        existing.qty += 1;
        if (note) existing.note = note;
      } else {
        orderCart.push({
          type: 'custom',
          id: customId,
          name: rawName,
          note: note,
          qty: 1
        });
      }

      renderOrderDrawer();
      showToast(`Agregado para cotizar: ${rawName}`);
      clearSearch();
      toggleOrderDrawer(true);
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
          <div class="relative sm:col-span-5 bg-[#F8F8F8] p-6 aspect-square overflow-hidden border border-lidherma-border flex items-center justify-center">
            ${prod.descuento > 0
              ? `<span class="absolute top-3 left-3 z-10 bg-lidherma-red text-white text-xs font-extrabold uppercase px-3 py-1.5 rounded-sm shadow-md">${prod.descuento}% OFF</span>`
              : ''
            }
            <img src="${getProductImg(prod)}" onerror="this.src='${CONFIG.fallbackImg}'" alt="${prod.name}" class="w-full h-full object-contain" />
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
      if (skinTestState.skinType === 'Sensible') return { title: 'Rutina Calma Barrera', productIds: ['skinbioma-micelar', 'renovage-sensitive', 'dherma-sun-toque-seco'] };
      if (skinTestState.goal === 'Firmeza y Antiage') return { title: 'Rutina Dherma Science Antiage', productIds: ['hyalu-4d-serum', 'dherma-science-eye', 'dherma-science-night'] };
      if (skinTestState.goal === 'Luminosidad') return { title: 'Rutina Glow Radian C', productIds: ['ac-vitamina-c', 'radian-c-face', 'dherma-sun-color'] };
      return { title: 'Rutina Hidratación Clima Austral', productIds: ['hyalu-4d-foam', 'hyalu-4d-serum', 'hyalu-4d-rich'] };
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
      const hasCustom = hasCustomItemsInCart();
      const showBank = paymentMode === 'TRANSFERENCIA' && !hasCustom;
      const showPaused = paymentMode === 'TRANSFERENCIA' && hasCustom;

      document.getElementById('bankDetailsWrap').classList.toggle('hidden', !showBank);
      document.getElementById('bankPausedWrap').classList.toggle('hidden', !showPaused);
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
        } else if (item.type === 'combo') {
          const c = COMBOS.find(x => x.id === item.id);
          if (c) subtotal += getComboPricing(c).finalTotal * item.qty;
        }
        // Los ítems 'custom' no suman precio hasta que se coticen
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
      const hasCustom = hasCustomItemsInCart();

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
                <img src="${getProductImg(p)}" onerror="this.src='${CONFIG.fallbackImg}'" class="w-12 h-12 object-contain bg-[#F8F8F8] shrink-0" />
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
          } else if (item.type === 'combo') {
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
          } else {
            return `
            <div class="flex items-center justify-between gap-2.5 border border-amber-300 p-2.5 bg-amber-50/60">
              <div class="min-w-0">
                <span class="text-[9px] font-bold uppercase tracking-wider text-amber-800 bg-amber-100 border border-amber-300 px-1.5 py-0.5 inline-block mb-0.5">
                  A COTIZAR
                </span>
                <p class="text-xs font-bold text-lidherma-black truncate">${item.name}</p>
                ${item.note ? `<p class="text-[10px] text-amber-900/80 truncate">${item.note}</p>` : ''}
                <p class="text-[10px] font-semibold text-amber-700 mt-0.5">Confirmamos stock y precio</p>
              </div>
              <div class="flex items-center border border-amber-300 bg-white shrink-0">
                <button onclick="changeOrderQty('custom','${item.id}',-1)" class="w-6 h-6 text-xs font-bold">−</button>
                <span class="w-6 text-center text-xs font-bold">${item.qty}</span>
                <button onclick="changeOrderQty('custom','${item.id}',1)" class="w-6 h-6 text-xs font-bold">+</button>
              </div>
            </div>`;
          }
        }).join('');
      }

      // Mostrar/ocultar avisos de cotización y datos bancarios
      document.getElementById('quoteWarningBanner').classList.toggle('hidden', !hasCustom);
      document.getElementById('summaryQuoteNote').classList.toggle('hidden', !hasCustom);
      document.getElementById('whatsappBtnLabel').textContent = hasCustom
        ? 'ENVIAR PEDIDO Y COTIZAR'
        : 'ENVIAR PEDIDO POR WHATSAPP';

      togglePaymentDetails();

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
      const hasCustom = hasCustomItemsInCart();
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
        } else if (item.type === 'combo') {
          const c = COMBOS.find(x => x.id === item.id);
          if (c) {
            const unit = getComboPricing(c).finalTotal;
            msg += `• ${item.qty}x [RUTINA -${c.descuentoPorcentaje}%] ${c.nombre} — ${formatARS(unit * item.qty)}\n`;
          }
        }
      });

      if (hasCustom) {
        msg += `\n*PRODUCTOS A COTIZAR / CONSULTAR:*\n`;
        orderCart.filter(i => i.type === 'custom').forEach(item => {
          msg += `• ${item.qty}x [A COTIZAR] ${item.name}${item.note ? ` (${item.note})` : ''}\n`;
        });
      }

      msg += `━━━━━━━━━━━━━━━━━━\n`;
      msg += `Subtotal catálogo: ${formatARS(subtotal)}\n`;
      if (discount > 0 && appliedCoupon) {
        msg += `Cupón/Gift Card (${appliedCoupon.codigo}): -${formatARS(discount)}\n`;
      }
      msg += `💰 *TOTAL ESTIMADO: ${formatARS(total)}${hasCustom ? ' + productos a cotizar' : ''}*\n`;
      msg += `💳 *Medio de pago:* ${paymentMode}\n`;

      if (hasCustom) {
        msg += `━━━━━━━━━━━━━━━━━━\n`;
        msg += `⚠ *Pedido con productos a cotizar. Por favor confirmame stock y total final antes de realizar el pago.*`;
      } else if (paymentMode === 'TRANSFERENCIA') {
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