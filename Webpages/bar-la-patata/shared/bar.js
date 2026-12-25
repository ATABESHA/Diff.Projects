/* ==========================================================================
   BAR LA PATATA — datos y textos compartidos por los tres diseños.
   Edita aquí la carta, los precios, el horario o los textos y los tres
   diseños se actualizan a la vez.
   ========================================================================== */

window.BAR = {
  name: 'Bar La Patata',
  city: 'Cornellà de Llobregat',
  founded: 1955,
  address: 'Carrer de Ramoneda, 40, 08940 Cornellà de Llobregat, Barcelona',
  addressShort: 'C/ Ramoneda, 40 · Cornellà',
  phone: '933 75 17 01',
  phoneHref: 'tel:+34933751701',
  mapsUrl: 'https://maps.app.goo.gl/UkDPdbDfwczkrcu37',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Bar+La+Patata,+Carrer+de+Ramoneda+40,+08940+Cornell%C3%A0+de+Llobregat',
  mapEmbed:
    'https://www.google.com/maps?q=Bar+La+Patata,+Carrer+de+Ramoneda+40,+08940+Cornell%C3%A0+de+Llobregat&output=embed',
  rating: '4,5',
  reviews: '5.700',
  potatoPrice: '1,30€',

  /* Lunes → Domingo. null = cerrado. */
  hours: [
    ['19:00 – 23:00'],
    null,
    null,
    ['13:00 – 16:00', '19:00 – 23:30'],
    ['13:00 – 16:00', '19:00 – 23:30'],
    ['13:00 – 16:00', '19:00 – 23:30'],
    ['13:00 – 16:00', '19:00 – 23:00'],
  ],

  /* CARTA — [es, ca, en, ración grande, media ración] */
  tapas: [
    ['Patatas al horno (u)', 'Patates al forn (u)', 'Oven-baked potatoes (each)', '1,30€', ''],
    ['Ensaladilla rusa', 'Ensaladilla russa', 'Russian salad', '4,95€', ''],
    ['Huevo relleno (½)', 'Ou farcit (½)', 'Stuffed egg (half)', '1,00€', ''],
    ['Boquerones en vinagre', 'Seitons en vinagre', 'Anchovies in vinegar', '5,95€', ''],
    ['Calamares a la romana', 'Calamars a la romana', 'Fried squid rings', '8,00€', '6,00€'],
    ['Chocos a la andaluza', "Sípia a l'andalusa", 'Fried cuttlefish, Andalusian style', '10,00€', '8,00€'],
    ['Pulpo gallego', 'Pop a la gallega', 'Galician-style octopus', '15,00€', ''],
    ['Patitas de calamar', 'Potes de calamar', 'Fried squid legs', '9,50€', '7,50€'],
    ['Boquerón frito', 'Seitó fregit', 'Fried anchovies', '9,50€', '7,50€'],
    ['Pulpo a la plancha', 'Pop a la planxa', 'Grilled octopus', '6,00€', ''],
    ['Pulpitos a la plancha', 'Popets a la planxa', 'Grilled baby octopus', '10,00€', '8,00€'],
    ['Sepia a la plancha', 'Sípia a la planxa', 'Grilled cuttlefish', '10,00€', '8,00€'],
    ['Pescado en adobo (cazón)', 'Peix adobat (gat)', 'Marinated fried dogfish', '9,50€', '7,50€'],
    ['Gambas a la plancha', 'Gambes a la planxa', 'Grilled prawns', '12,95€', '8,95€'],
    ['Morros', 'Morro', 'Pork snout', '7,00€', '5,00€'],
    ['Chipirones a la andaluza', "Calamarsons a l'andalusa", 'Fried baby squid', '9,50€', '7,50€'],
    ['Lacón', 'Lacón', 'Lacón (cured pork shoulder)', '7,00€', '5,00€'],
    ['Champiñones', 'Xampinyons', 'Mushrooms', '7,75€', '5,75€'],
    ['Cochinillo', 'Garrí', 'Suckling pig', '10,00€', '8,00€'],
    ['Pincho moruno (u)', 'Pinxo moruno (u)', 'Spiced pork skewer (each)', '3,75€', ''],
    ['Callos', 'Cap i pota (callos)', 'Tripe stew', '7,50€', ''],
    ['Codorniz (u)', 'Guatlla (u)', 'Quail (each)', '3,75€', ''],
    ['Almejas a la plancha', 'Cloïsses a la planxa', 'Grilled clams', '14,00€', ''],
    ['Croquetas', 'Croquetes', 'Croquettes', '7,00€', '5,00€'],
    ['Caracolillos, vaso (verano)', 'Cargolins de mar, got (estiu)', 'Sea snails, cup (summer)', '4,00€', ''],
    ['Pimientos del padrón', 'Pebrots del Padró', 'Padrón peppers', '7,50€', '5,50€'],
    ['Chorizo al vino', 'Xoriço al vi', 'Chorizo in wine', '7,50€', '5,50€'],
    ['Chorizo de Soria', 'Xoriço de Sòria', 'Soria chorizo', '7,50€', '5,50€'],
    ['Queso', 'Formatge', 'Cheese', '7,50€', '5,50€'],
    ['Berberechos (conserva)', 'Escopinyes (conserva)', 'Cockles (tinned)', '7,00€', ''],
    ['Olivas rellenas', 'Olives farcides', 'Stuffed olives', '3,50€', ''],
    ['Bolsa de patatas', 'Bossa de patates', 'Bag of crisps', '1,85€', ''],
    ['Patatas fritas', 'Patates fregides', 'Chips', '5,50€', '3,50€'],
  ],
  beer: [
    ['Mediana Estrella', 'Mitjana Estrella', 'Estrella, bottle', '2,30€'],
    ['Mediana Estrella Galicia', 'Mitjana Estrella Galicia', 'Estrella Galicia, bottle', '2,30€'],
    ['Voll-Damm', 'Voll-Damm', 'Voll-Damm', '2,50€'],
    ['Mediana 1906', 'Mitjana 1906', '1906, bottle', '2,50€'],
    ['Mediana sin alcohol', 'Mitjana sense alcohol', 'Alcohol-free, bottle', '2,30€'],
    ['Copa 33cl', 'Copa 33cl', 'Draught 33cl', '2,30€'],
    ['Caña 20cl', 'Canya 20cl', 'Small draught 20cl', '1,90€'],
    ['Jarra 50cl', 'Gerra 50cl', 'Pint 50cl', '3,30€'],
    ['Jarra 1l', 'Gerra 1l', 'Jug 1l', '6,50€'],
    ['Clara 33cl', 'Clara 33cl', 'Shandy 33cl', '2,30€'],
    ['Clara, jarra 50cl', 'Clara, gerra 50cl', 'Shandy 50cl', '3,30€'],
  ],
  soft: [
    ['Refrescos', 'Refrescos', 'Soft drinks', '2,30€'],
    ['Zumos', 'Sucs', 'Juices', '2,10€'],
    ['Agua pequeña 50cl', 'Aigua petita 50cl', 'Small water 50cl', '1,25€'],
    ['Agua 1,5l', 'Aigua 1,5l', 'Water 1.5l', '2,00€'],
    ['Gaseosa', 'Gasosa', 'Gaseosa (lemonade)', '1,75€'],
    ['Vichy', 'Vichy', 'Vichy sparkling water', '2,30€'],
    ['Bitter Kas', 'Bitter Kas', 'Bitter Kas', '2,30€'],
  ],
  wine: [
    ['Vermut negro casero', 'Vermut negre casolà', 'House red vermouth', '3,00€'],
    ['Vermut blanco casero', 'Vermut blanc casolà', 'House white vermouth', '3,00€'],
    ['Tinto de verano', 'Tinto de verano', 'Tinto de verano', '3,00€'],
    ['Tinto de verano ½l', 'Tinto de verano ½l', 'Tinto de verano ½l', '4,00€'],
    ['Sangría de vino 1l', 'Sangria de vi 1l', 'Wine sangria 1l', '12,00€'],
    ['Sangría de cava 1l', 'Sangria de cava 1l', 'Cava sangria 1l', '15,00€'],
    ['Copa de Rioja', 'Copa de Rioja', 'Glass of Rioja', '3,00€'],
    ['Copa de vino blanco', 'Copa de vi blanc', 'Glass of white wine', '3,00€'],
    ['Copa Crianza / Ribera', 'Copa Criança / Ribera', 'Glass of Crianza / Ribera', '4,00€'],
  ],
};

/* ---------------------------------------------------------------------------
   TEXTOS (castellano · català · English)
   --------------------------------------------------------------------------- */
window.I18N = {
  es: {
    title: 'Bar La Patata | Bar de tapas en Cornellà desde 1955',
    desc: 'Un bar de tapas familiar de toda la vida en Cornellà. Tres generaciones, nuestras famosas patatas al horno con salsa especial y mucho sabor a barrio.',
    lang: 'Idioma', openMenu: 'Abrir menú', closeMenu: 'Cerrar menú', skip: 'Saltar al contenido',
    nav: { home: 'Inicio', story: 'Nuestra historia', menu: 'La carta', gallery: 'Galería', contact: 'Contacto', cta: 'Ven a visitarnos' },
    tag: 'Bar · Tapas · Desde 1955',
    hero: {
      badge: 'Desde 1955', kicker: 'Bar de barrio en Cornellà',
      t1: 'De toda la vida.', t2: 'Y para toda la vida.',
      text: 'Un bar de barrio, tres generaciones y un sabor que sigue reuniéndonos alrededor de la mesa.',
      primary: 'Descubre nuestras patatas', secondary: 'Ven a conocernos',
      scroll: 'Baja, que hay mucho que contar', note: '¡recién salidas del horno!',
    },
    stats: { years: 'Abriendo puertas', gens: 'Generaciones', rating: 'En Google', reviews: 'Más de 5.700 reseñas', patio: 'Con patio exterior' },
    sig: {
      label: 'La especialidad de la casa', t1: 'Hay patatas.', t2: 'Y luego están nuestras patatas.',
      p1: 'Las nuestras tienen algo especial. Patatas al horno, hechas como siempre, acompañadas de esa salsa que lleva años siendo parte de nuestra historia.',
      p2: 'Hay cosas que no hace falta cambiar. Y esta es una de ellas.',
      seal: 'La salsa de siempre', sealSub: 'Receta de la casa', cta: 'Ven a probarlas', unit: 'la unidad',
      secret: 'La receta no se cuenta. Se prueba.',
    },
    story: {
      label: 'Nuestra historia', t1: 'Desde 1955,', t2: 'la misma esencia.',
      p1: 'Hay lugares que forman parte del barrio. De sus conversaciones, de sus domingos, de sus celebraciones y de esos encuentros que no necesitan excusa.',
      p2: 'Desde 1955, tres generaciones de nuestra familia han estado detrás de este pequeño bar, manteniendo viva la esencia de siempre: buen trato, comida rica y las puertas abiertas.',
      p3: 'Han pasado muchos años, pero seguimos creyendo en lo mismo. En compartir, en disfrutar sin prisas y en sentirte como en casa.',
      y1: '1955', y1t: 'Todo comenzó.', y2: '2ª generación', y2t: 'La historia continúa.', y3: '3ª generación', y3t: 'Seguimos aquí, como siempre.',
      archive: 'Foto de archivo',
    },
    barrio: {
      label: 'El bar, el barrio y su gente', t1: 'Más que un bar.', t2: 'Un punto de encuentro.',
      p1: 'El vermut que se alarga, las tapas en el centro de la mesa, las familias que vienen desde hace años y los amigos que siempre acaban diciendo: una más.',
      p2: 'Nos gusta el ruido de las conversaciones, las mesas compartidas y que aquí nadie tenga prisa por irse.',
      note: '…¡y una más!',
    },
    menu: {
      label: 'Para compartir, como siempre', title: 'Sabores que no necesitan presentación.',
      text: 'Lo bueno de siempre. Hecho para compartir y disfrutar sin complicaciones.',
      tapas: 'Tapas', drinks: 'Bebidas', beer: 'Cervezas', soft: 'Refrescos y agua', wine: 'Vermut, vino y sangría',
      big: 'Ración', small: 'Media', note: '* Máximo 4 medias raciones por mesa.',
      featured: 'Patatas al horno', featuredDesc: 'Las patatas de la casa, acompañadas de nuestra salsa especial.',
      more: 'Ver la carta completa', less: 'Ver menos', allergens: 'Pregúntanos por los alérgenos.',
      specialty: 'Nuestra especialidad',
    },
    gallery: {
      label: 'Un poquito de lo nuestro', title: 'Mejor cuando se comparte.',
      g1: 'Las de la casa', g2: 'La hora del vermut', g3: 'Todo al centro', g4: 'Para picar', g5: 'Los de siempre', g6: 'Al centro de la mesa', g7: 'Barro y cerámica',
    },
    hours: {
      label: 'Horario', t1: 'Cuando quieras,', t2: 'aquí estamos.',
      days: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'],
      closed: 'Cerrado', exception: 'Excepto vísperas y festivos.', today: 'Hoy', open: 'Abierto',
      book: 'Se llena: mejor llama para reservar.',
    },
    contact: {
      label: 'Dónde estamos', t1: 'Estamos en el barrio.', t2: 'Como siempre.',
      text: 'Ven a disfrutar de unas patatas, unas tapas y un rato de los que saben bien.',
      address: 'Dirección', phone: 'Teléfono', directions: 'Cómo llegar', call: 'Llámanos', maps: 'Ver en Google Maps',
      mapTitle: 'Mapa con la ubicación de Bar La Patata',
    },
    footer: {
      since: 'Desde 1955.', s1: 'Más de 70 años compartiendo mesa.', s2: 'Y que sean muchos más.',
      rights: 'Todos los derechos reservados.', photos: 'Fotos provisionales: Unsplash.', top: 'Volver arriba',
    },
  },

  ca: {
    title: 'Bar La Patata | Bar de tapes a Cornellà des de 1955',
    desc: 'Un bar de tapes familiar de tota la vida a Cornellà. Tres generacions, les nostres famoses patates al forn amb salsa especial i molt de gust de barri.',
    lang: 'Idioma', openMenu: 'Obrir el menú', closeMenu: 'Tancar el menú', skip: 'Saltar al contingut',
    nav: { home: 'Inici', story: 'La nostra història', menu: 'La carta', gallery: 'Galeria', contact: 'Contacte', cta: 'Vine a visitar-nos' },
    tag: 'Bar · Tapes · Des de 1955',
    hero: {
      badge: 'Des de 1955', kicker: 'Bar de barri a Cornellà',
      t1: 'De tota la vida.', t2: 'I per a tota la vida.',
      text: 'Un bar de barri, tres generacions i un sabor que ens continua reunint al voltant de la taula.',
      primary: 'Descobreix les nostres patates', secondary: 'Vine a conèixer-nos',
      scroll: 'Baixa, que hi ha molt per explicar', note: 'acabades de sortir del forn!',
    },
    stats: { years: 'Obrint portes', gens: 'Generacions', rating: 'A Google', reviews: 'Més de 5.700 ressenyes', patio: 'Amb pati exterior' },
    sig: {
      label: "L'especialitat de la casa", t1: 'Hi ha patates.', t2: 'I després hi ha les nostres patates.',
      p1: "Les nostres tenen alguna cosa especial. Patates al forn, fetes com sempre, acompanyades d'aquella salsa que fa anys que forma part de la nostra història.",
      p2: "Hi ha coses que no cal canviar. I aquesta n'és una.",
      seal: 'La salsa de sempre', sealSub: 'Recepta de la casa', cta: 'Vine a tastar-les', unit: 'la unitat',
      secret: "La recepta no s'explica. Es tasta.",
    },
    story: {
      label: 'La nostra història', t1: 'Des de 1955,', t2: 'la mateixa essència.',
      p1: "Hi ha llocs que formen part del barri. De les seves converses, dels seus diumenges, de les seves celebracions i d'aquelles trobades que no necessiten excusa.",
      p2: "Des de 1955, tres generacions de la nostra família han estat darrere d'aquest petit bar, mantenint viva l'essència de sempre: bon tracte, menjar bo i les portes obertes.",
      p3: 'Han passat molts anys, però continuem creient en el mateix. En compartir, en gaudir sense presses i en fer-te sentir com a casa.',
      y1: '1955', y1t: 'Tot va començar.', y2: '2a generació', y2t: 'La història continua.', y3: '3a generació', y3t: 'Seguim aquí, com sempre.',
      archive: "Foto d'arxiu",
    },
    barrio: {
      label: 'El bar, el barri i la seva gent', t1: 'Més que un bar.', t2: 'Un punt de trobada.',
      p1: "El vermut que s'allarga, les tapes al mig de la taula, les famílies que vénen des de fa anys i els amics que sempre acaben dient: una més.",
      p2: 'Ens agrada el soroll de les converses, les taules compartides i que aquí ningú tingui pressa per marxar.',
      note: '…i una més!',
    },
    menu: {
      label: 'Per compartir, com sempre', title: 'Sabors que no necessiten presentació.',
      text: 'El bo de sempre. Fet per compartir i gaudir sense complicacions.',
      tapas: 'Tapes', drinks: 'Begudes', beer: 'Cerveses', soft: 'Refrescos i aigua', wine: 'Vermut, vi i sangria',
      big: 'Ració', small: 'Mitja', note: '* Màxim 4 mitges racions per taula.',
      featured: 'Patates al forn', featuredDesc: 'Les patates de la casa, acompanyades de la nostra salsa especial.',
      more: 'Veure la carta completa', less: 'Veure menys', allergens: "Pregunta'ns pels al·lèrgens.",
      specialty: 'La nostra especialitat',
    },
    gallery: {
      label: 'Una mica del que és nostre', title: 'Millor quan es comparteix.',
      g1: 'Les de la casa', g2: "L'hora del vermut", g3: 'Tot al mig', g4: 'Per picar', g5: 'Els de sempre', g6: 'Al mig de la taula', g7: 'Fang i ceràmica',
    },
    hours: {
      label: 'Horari', t1: 'Quan vulguis,', t2: 'aquí som.',
      days: ['Dilluns', 'Dimarts', 'Dimecres', 'Dijous', 'Divendres', 'Dissabte', 'Diumenge'],
      closed: 'Tancat', exception: 'Excepte vigílies i festius.', today: 'Avui', open: 'Obert',
      book: "S'omple: millor truca per reservar.",
    },
    contact: {
      label: 'On som', t1: 'Som al barri.', t2: 'Com sempre.',
      text: "Vine a gaudir d'unes patates, unes tapes i una estona de les que saben bé.",
      address: 'Adreça', phone: 'Telèfon', directions: 'Com arribar-hi', call: "Truca'ns", maps: 'Veure a Google Maps',
      mapTitle: 'Mapa amb la ubicació del Bar La Patata',
    },
    footer: {
      since: 'Des de 1955.', s1: 'Més de 70 anys compartint taula.', s2: 'I que en siguin molts més.',
      rights: 'Tots els drets reservats.', photos: 'Fotos provisionals: Unsplash.', top: 'Tornar a dalt',
    },
  },

  en: {
    title: 'Bar La Patata | Tapas bar in Cornellà since 1955',
    desc: 'A family tapas bar in Cornellà, the way it has always been. Three generations, our famous oven-baked potatoes with a special sauce and plenty of neighbourhood flavour.',
    lang: 'Language', openMenu: 'Open menu', closeMenu: 'Close menu', skip: 'Skip to content',
    nav: { home: 'Home', story: 'Our story', menu: 'The menu', gallery: 'Gallery', contact: 'Contact', cta: 'Come and visit us' },
    tag: 'Bar · Tapas · Since 1955',
    hero: {
      badge: 'Since 1955', kicker: 'Neighbourhood bar in Cornellà',
      t1: 'Just like always.', t2: 'And here for always.',
      text: 'A neighbourhood bar, three generations and a flavour that keeps bringing us together around the table.',
      primary: 'Discover our potatoes', secondary: 'Come and meet us',
      scroll: "Scroll down, there's a lot to tell", note: 'fresh out of the oven!',
    },
    stats: { years: 'Doors open since', gens: 'Generations', rating: 'On Google', reviews: 'Over 5,700 reviews', patio: 'With an outdoor patio' },
    sig: {
      label: 'The house speciality', t1: 'There are potatoes.', t2: 'And then there are our potatoes.',
      p1: 'Ours have something special. Oven-baked potatoes, made the way they always have been, served with that sauce that has been part of our story for years.',
      p2: "Some things don't need changing. And this is one of them.",
      seal: 'The same sauce as ever', sealSub: 'House recipe', cta: 'Come and try them', unit: 'each',
      secret: "We don't share the recipe. We share the plate.",
    },
    story: {
      label: 'Our story', t1: 'Since 1955,', t2: 'the same spirit.',
      p1: "Some places are part of the neighbourhood. Part of its conversations, its Sundays, its celebrations and those get-togethers that don't need an excuse.",
      p2: 'Since 1955, three generations of our family have been behind this little bar, keeping its spirit alive: a warm welcome, good food and an open door.',
      p3: 'Many years have gone by, but we still believe in the same things. In sharing, in taking our time and in making you feel at home.',
      y1: '1955', y1t: 'Where it all began.', y2: '2nd generation', y2t: 'The story continues.', y3: '3rd generation', y3t: 'Still here, as always.',
      archive: 'Archive photo',
    },
    barrio: {
      label: 'The bar, the neighbourhood and its people', t1: 'More than a bar.', t2: 'A meeting place.',
      p1: 'The vermouth that stretches into the afternoon, tapas in the middle of the table, families who have been coming for years and friends who always end up saying: just one more.',
      p2: 'We love the buzz of conversation, shared tables, and the fact that nobody here is in a hurry to leave.',
      note: '…just one more!',
    },
    menu: {
      label: 'For sharing, as always', title: 'Flavours that need no introduction.',
      text: 'The good stuff, as always. Made for sharing and enjoying without any fuss.',
      tapas: 'Tapas', drinks: 'Drinks', beer: 'Beer', soft: 'Soft drinks & water', wine: 'Vermouth, wine & sangria',
      big: 'Full', small: 'Half', note: '* Maximum 4 half portions per table.',
      featured: 'Oven-baked potatoes', featuredDesc: 'Our house potatoes, served with our special sauce.',
      more: 'See the full menu', less: 'Show less', allergens: 'Ask us about allergens.',
      specialty: 'Our speciality',
    },
    gallery: {
      label: 'A little taste of us', title: 'Better when shared.',
      g1: 'Our house potatoes', g2: 'Vermouth hour', g3: 'All to share', g4: 'Something to nibble', g5: 'The regulars', g6: 'In the middle of the table', g7: 'Clay and ceramics',
    },
    hours: {
      label: 'Opening hours', t1: 'Whenever you like,', t2: "we're here.",
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      closed: 'Closed', exception: 'Except on public holidays and the days before them.', today: 'Today', open: 'Open',
      book: 'It gets busy: best to call and book.',
    },
    contact: {
      label: 'Find us', t1: "We're in the neighbourhood.", t2: 'As always.',
      text: 'Come and enjoy some potatoes, a few tapas and the kind of good time that never gets old.',
      address: 'Address', phone: 'Phone', directions: 'Get directions', call: 'Call us', maps: 'View on Google Maps',
      mapTitle: 'Map showing Bar La Patata',
    },
    footer: {
      since: 'Since 1955.', s1: 'Over 70 years sharing a table.', s2: "Here's to many more.",
      rights: 'All rights reserved.', photos: 'Placeholder photos: Unsplash.', top: 'Back to top',
    },
  },
};

/* ---------------------------------------------------------------------------
   MOTOR: idioma, carta, horario, menú móvil y animaciones
   --------------------------------------------------------------------------- */
(function () {
  var LANGS = [
    { code: 'es', label: 'Español', short: 'ES' },
    { code: 'ca', label: 'Català', short: 'CA' },
    { code: 'en', label: 'English', short: 'EN' },
  ];
  var IDX = { es: 0, ca: 1, en: 2 };
  var KEY = 'bar-la-patata-lang';

  var FLAGS = {
    es: '<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/></svg>',
    ca: '<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#FCDD09"/><rect y="2.22" width="30" height="2.22" fill="#DA121A"/><rect y="6.67" width="30" height="2.22" fill="#DA121A"/><rect y="11.11" width="30" height="2.22" fill="#DA121A"/><rect y="15.56" width="30" height="2.22" fill="#DA121A"/></svg>',
    en: '<svg viewBox="0 0 60 30" preserveAspectRatio="none" aria-hidden="true"><clipPath id="ukt"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z"/></clipPath><path d="M0,0 v30 h60 v-30 z" fill="#012169"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 L60,30 M60,0 L0,30" clip-path="url(#ukt)" stroke="#C8102E" stroke-width="4"/><path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10"/><path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/></svg>',
  };

  function get(obj, path) {
    return path.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, obj);
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }

  var lang = 'es'; // Spanish is always the default
  try {
    var saved = localStorage.getItem(KEY);
    if (saved && I18N[saved]) lang = saved;
  } catch (e) {}

  function t(path) { return get(I18N[lang], path); }

  /* --- Menu --------------------------------------------------------------- */
  function renderMenus() {
    document.querySelectorAll('[data-menu]').forEach(function (ul) {
      var list = BAR[ul.getAttribute('data-menu')] || [];
      var limit = parseInt(ul.getAttribute('data-limit') || '0', 10);
      var expanded = ul.classList.contains('is-expanded');
      var twoCols = list.length && list[0].length === 5;
      ul.innerHTML = list
        .map(function (row, i) {
          var hidden = limit && !expanded && i >= limit ? ' hidden' : '';
          var star = i === 0 && ul.getAttribute('data-menu') === 'tapas' ? ' is-star' : '';
          var p = '<span class="mi-p">' + esc(row[3]) + '</span>';
          if (twoCols) p += '<span class="mi-p2">' + (row[4] ? esc(row[4]) : '–') + '</span>';
          return '<li class="mi' + star + '"' + hidden + '><span class="mi-n">' + esc(row[IDX[lang]]) +
            '</span><span class="mi-d" aria-hidden="true"></span>' + p + '</li>';
        })
        .join('');
    });
    document.querySelectorAll('[data-menu-more]').forEach(function (btn) {
      var target = document.getElementById(btn.getAttribute('data-menu-more'));
      var open = target && target.classList.contains('is-expanded');
      btn.querySelector('[data-more-label]').textContent = open ? t('menu.less') : t('menu.more');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  /* --- Hours -------------------------------------------------------------- */
  function renderHours() {
    var today = (new Date().getDay() + 6) % 7;
    document.querySelectorAll('[data-hours]').forEach(function (ul) {
      ul.innerHTML = BAR.hours
        .map(function (h, i) {
          var cls = 'hr' + (h ? '' : ' is-closed') + (i === today ? ' is-today' : '');
          var time = h ? h.map(function (x) { return '<span>' + x + '</span>'; }).join('') : '<span>' + esc(t('hours.closed')) + '</span>';
          var badge = i === today ? '<em class="hr-today">' + esc(t('hours.today')) + '</em>' : '';
          return '<li class="' + cls + '"><span class="hr-d">' + esc(t('hours.days')[i]) + badge +
            '</span><span class="hr-dots" aria-hidden="true"></span><span class="hr-t">' + time + '</span></li>';
        })
        .join('');
    });
  }

  /* --- Language dropdown -------------------------------------------------- */
  function buildSelectors() {
    document.querySelectorAll('[data-lang-select]').forEach(function (root, n) {
      var id = 'langlist-' + n;
      root.classList.add('lang');
      root.innerHTML =
        '<button type="button" class="lang-btn" aria-haspopup="listbox" aria-expanded="false" aria-controls="' + id + '">' +
        '<span class="flag" data-cur-flag></span><span data-cur-short></span>' +
        '<svg class="lang-chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>' +
        '<ul class="lang-list" role="listbox" id="' + id + '" tabindex="-1">' +
        LANGS.map(function (l) {
          return '<li role="option" class="lang-opt" data-lang="' + l.code + '" lang="' + l.code + '" tabindex="-1">' +
            '<span class="flag">' + FLAGS[l.code] + '</span><span>' + l.label + '</span>' +
            '<svg class="lang-check" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></li>';
        }).join('') +
        '</ul>';
      var btn = root.querySelector('.lang-btn');
      var opts = root.querySelectorAll('.lang-opt');
      function open(v) {
        root.classList.toggle('is-open', v);
        btn.setAttribute('aria-expanded', v ? 'true' : 'false');
        if (v) (root.querySelector('.lang-opt[aria-selected="true"]') || opts[0]).focus();
      }
      btn.addEventListener('click', function () { open(!root.classList.contains('is-open')); });
      opts.forEach(function (o, i) {
        o.addEventListener('click', function () { setLang(o.getAttribute('data-lang')); open(false); btn.focus(); });
        o.addEventListener('keydown', function (e) {
          if (e.key === 'ArrowDown') { e.preventDefault(); opts[(i + 1) % opts.length].focus(); }
          else if (e.key === 'ArrowUp') { e.preventDefault(); opts[(i - 1 + opts.length) % opts.length].focus(); }
          else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); o.click(); }
          else if (e.key === 'Escape' || e.key === 'Tab') { open(false); btn.focus(); }
        });
      });
      document.addEventListener('pointerdown', function (e) { if (!root.contains(e.target)) open(false); });
    });
  }

  /* --- Apply language ----------------------------------------------------- */
  function apply() {
    document.documentElement.lang = lang;
    document.title = t('title');
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', t('desc'));
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n'));
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var p = pair.split(':');
        var v = t(p[1]);
        if (v != null) el.setAttribute(p[0], v);
      });
    });
    var cur = LANGS[IDX[lang]];
    document.querySelectorAll('[data-cur-flag]').forEach(function (el) { el.innerHTML = FLAGS[lang]; });
    document.querySelectorAll('[data-cur-short]').forEach(function (el) { el.textContent = cur.short; });
    document.querySelectorAll('.lang-btn').forEach(function (b) { b.setAttribute('aria-label', t('lang') + ': ' + cur.label); });
    document.querySelectorAll('.lang-opt').forEach(function (o) {
      o.setAttribute('aria-selected', o.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    document.querySelectorAll('[data-lang-btn]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang-btn') === lang ? 'true' : 'false');
    });
    renderMenus();
    renderHours();
  }

  function setLang(code) {
    if (!I18N[code]) return;
    lang = code;
    try { localStorage.setItem(KEY, code); } catch (e) {}
    apply();
  }

  /* --- Mobile menu, sticky nav, reveal ------------------------------------ */
  function setupNav() {
    var toggle = document.querySelector('[data-nav-toggle]');
    function setOpen(v) {
      document.body.classList.toggle('nav-open', v);
      if (toggle) {
        toggle.setAttribute('aria-expanded', v ? 'true' : 'false');
        toggle.setAttribute('aria-label', t(v ? 'closeMenu' : 'openMenu'));
      }
    }
    if (toggle) toggle.addEventListener('click', function () { setOpen(!document.body.classList.contains('nav-open')); });
    document.querySelectorAll('[data-nav-close]').forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });

    document.querySelectorAll('[data-lang-btn]').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-lang-btn')); });
    });

    var onScroll = function () { document.body.classList.toggle('is-scrolled', window.scrollY > 30); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    document.querySelectorAll('[data-menu-more]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = document.getElementById(btn.getAttribute('data-menu-more'));
        if (!target) return;
        target.classList.toggle('is-expanded');
        renderMenus();
      });
    });

    var reveal = document.querySelectorAll('[data-reveal]');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
      reveal.forEach(function (el) { io.observe(el); });
    } else {
      reveal.forEach(function (el) { el.classList.add('in'); });
    }

    var px = document.querySelectorAll('[data-parallax]');
    if (px.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var ticking = false;
      var run = function () {
        ticking = false;
        if (window.innerWidth < 768) { px.forEach(function (el) { el.style.transform = ''; }); return; }
        px.forEach(function (el) {
          var k = parseFloat(el.getAttribute('data-parallax')) || 0.1;
          el.style.transform = 'translate3d(0,' + Math.min(window.scrollY, 1000) * k + 'px,0)';
        });
      };
      window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true });
      run();
    }
  }

  /* Fill static data (address, phone, links) */
  function fillData() {
    document.querySelectorAll('[data-bar]').forEach(function (el) { el.textContent = BAR[el.getAttribute('data-bar')]; });
    document.querySelectorAll('[data-href]').forEach(function (el) { el.setAttribute('href', BAR[el.getAttribute('data-href')]); });
    document.querySelectorAll('[data-map]').forEach(function (el) { el.setAttribute('src', BAR.mapEmbed); });
    document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    fillData();
    buildSelectors();
    setupNav();
    apply();
  });

  window.setBarLang = setLang;
})();
