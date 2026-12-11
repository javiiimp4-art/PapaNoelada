export type GalleryCategory =
  | 'Todas'
  | 'Motos'
  | 'Navidad'
  | 'Solidaridad'
  | 'Personas'
  | 'Historia';

export interface HistoryEdition {
  id: string;
  yearLabel: string;
  editionTitle: string;
  date: string;
  participants: string;
  raised: string;
  cause: string;
  image?: string;
  imageAlt?: string;
  story: string;
  isPlaceholder?: boolean;
}

export interface ImpactStat {
  id: string;
  value: string;
  label: string;
  context: string;
}

export interface RouteStop {
  id: string;
  stageLabel: string;
  name: string;
  location: string;
  approxTime: string;
  description: string;
  streets?: string[];
  image: string;
  imageAlt: string;
  mapX: number; // Percentage 0-100 on schematic route map
  mapY: number; // Percentage 0-100 on schematic route map
}

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'Todas'>;
  edition: string;
  mediaType: 'image' | 'video';
  src: string;
  videoUrl?: string;
  alt: string;
  aspect: 'portrait' | 'landscape' | 'square';
  featured?: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: 'Participante' | 'Voluntario' | 'Entidad beneficiaria' | 'Colaborador';
  quote: string;
  edition: string;
  initials: string;
}

export interface SponsorItem {
  id: string;
  name: string;
  tier: 'Patrocinador principal' | 'Empresa colaboradora' | 'Comercio local' | 'Asociación';
  note: string;
  logo?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface EventConfig {
  hero: {
    kicker: string;
    titleLine1: string;
    titleLine2: string;
    titleLine3: string;
    subtitle: string;
    mission: string;
    image: string;
    nextDate: string;
    nextLocation: string;
    nextParticipation: string;
  };
  about: {
    title: string;
    lead: string;
    details: string;
    image: string;
    indicators: {
      title: string;
      description: string;
    }[];
  };
  steps30s: {
    number: string;
    title: string;
    description: string;
  }[];
  historyQuote: string;
  editions: HistoryEdition[];
  impactStats: ImpactStat[];
  impactStory: {
    title: string;
    description: string;
    image: string;
  };
  cause: {
    headline: string;
    beneficiaryName: string;
    description: string;
    concreteNeed: string;
    campaignGoal: string;
    fundsUsage: string;
    officialLinks: { label: string; url: string }[];
    transparency: {
      raised: string;
      goal: string;
      delivered: string;
      pending: string;
    };
  };
  nextEdition: {
    date: string;
    isoDateForCalendar: string; // YYYY-MM-DD (empty if not yet confirmed)
    time: string;
    meetingPoint: string;
    routeSummary: string;
    causeSummary: string;
    registrationInfo: string;
    mapsUrl: string;
    coordinatesLabel: string;
  };
  participateChecklist: {
    step: string;
    label: string;
    value: string;
  }[];
  routeStops: RouteStop[];
  gallery: GalleryItem[];
  testimonials: TestimonialItem[];
  donation: {
    title: string;
    subtitle: string;
    platformName: string;
    platformUrl: string;
    integrationNote: string;
  };
  sponsors: SponsorItem[];
  faqs: FaqItem[];
  contact: {
    email: string;
    phone: string;
    city: string;
    instagram: string;
    facebook: string;
    tiktok: string;
  };
}

export const DEFAULT_EVENT_DATA: EventConfig = {
  hero: {
    kicker: 'A.P.M. Family Riders · Motor, Navidad y Solidaridad',
    titleLine1: 'PAPA NOELADA',
    titleLine2: 'MOTERA',
    titleLine3: 'SOLIDARIA',
    subtitle: '2º año llevando kilómetros de ilusión.',
    mission:
      'Una caravana de motoristas unidos por una misma misión: llevar la Navidad, la ilusión y la solidaridad por las calles de Madrid.',
    image: '/assets/hero-movistar-arena.jpg',
    nextDate: 'Domingo 21 de diciembre · Concentración 10:00 h',
    nextLocation: 'Movistar Arena (C/ Lombia con Avda. Felipe II, Madrid)',
    nextParticipation: '[EDITAR DATOS: Inscripción / Dorsal solidario]',
  },
  about: {
    title: 'Mucho más que una ruta en moto.',
    lead: 'La Papanoelada Motera Solidaria reúne cada Navidad a motoristas de todo tipo en una marcha festiva y organizada por las calles de nuestra ciudad.',
    details:
      'Quienes participan acuden vestidos de Papá Noel —con su moto decorada para la ocasión— para llenar los barrios de música, sonrisas y visibilidad. Pero el rugido de los motores es solo el altavoz: el verdadero propósito es recaudar apoyo económico, alimentos o juguetes destinados íntegramente a [EDITAR DATOS: entidad o colectivo beneficiario].',
    image: '/assets/caravana-wizink.jpg',
    indicators: [
      {
        title: 'Motos',
        description: 'Cualquier cilindrada y estilo unidos en una caravana segura, ordenada y abierta a pilotos y acompañantes.',
      },
      {
        title: 'Navidad',
        description: 'Trajes de Papá Noel, luces y espíritu festivo compartidos con familias y vecinos a pie de acera.',
      },
      {
        title: 'Solidaridad',
        description: 'Cada inscripción, dorsal y donación se traduce en ayuda directa y verificable para la causa elegida.',
      },
    ],
  },
  steps30s: [
    {
      number: '01',
      title: 'Nos reunimos',
      description: 'Los participantes llegan al punto de encuentro, acreditan su dorsal y comparten el ambiente previo.',
    },
    {
      number: '02',
      title: 'Nos vestimos de Navidad',
      description: 'Motos y participantes se transforman en una enorme caravana navideña respetando siempre el casco y la seguridad.',
    },
    {
      number: '03',
      title: 'Recorremos la ciudad',
      description: 'La Papanoelada recorre las calles principales llevando alegría, color y visibilidad al proyecto solidario.',
    },
    {
      number: '04',
      title: 'Ayudamos',
      description: 'La participación y las colaboraciones se convierten en ayuda real entregada a la entidad beneficiaria.',
    },
  ],
  historyQuote: '2º año. Miles de kilómetros. Una misma razón.',
  editions: [
    {
      id: 'ano-1',
      yearLabel: 'AÑO 1',
      editionTitle: 'Primera Edición · El arranque',
      date: '[EDITAR DATOS: Fecha Año 1]',
      participants: '[EDITAR: +XXX participantes]',
      raised: '[EDITAR: XXX € / kg / juguetes]',
      cause: '[EDITAR DATOS: Causa apoyada Año 1]',
      image: '/src/assets/images/about_riders_gathering_1796982778331.jpg',
      imageAlt: 'Participantes reunidos antes de iniciar la caravana motera navideña',
      story:
        '[EDITAR DATOS: Añade aquí la anécdota de cómo nació la primera Papanoelada, cuántas motos os juntasteis por primera vez y qué momento marcó aquel primer recorrido.]',
    },
    {
      id: 'ano-2',
      yearLabel: '2º AÑO · ACTUAL',
      editionTitle: 'Segunda Edición · 2º año rodando',
      date: 'Domingo 21 de diciembre · 10:00 h',
      participants: '[EDITAR: Plazas de esta edición]',
      raised: '[Campaña solidaria activa]',
      cause: '[EDITAR DATOS: Causa apoyada 2º Año]',
      story:
        'Segundo año recorriendo las calles de Madrid desde el Movistar Arena hasta el Mirador de Cuatro Vientos para seguir multiplicando la solidaridad sobre dos ruedas.',
    },
    {
      id: 'futura-edicion',
      yearLabel: 'PRÓXIMA',
      editionTitle: 'Tercera Edición · Espacio preparado',
      date: '[EDITAR DATOS: Próxima fecha]',
      participants: '[Objetivo abierto]',
      raised: '[Campaña en preparación]',
      cause: '[EDITAR DATOS: Nueva causa solidaria]',
      image: '/src/assets/images/gallery_moto_detail_1796982777964.jpg',
      imageAlt: 'Detalle de manillar y gorro de Papá Noel preparado para la salida',
      story:
        'Bloque listo para añadir la tercera edición y las siguientes. Solo actualiza los datos cuando confirméis fecha, ruta y entidad beneficiaria.',
      isPlaceholder: true,
    },
  ],
  impactStats: [
    {
      id: 'participants',
      value: '+XXX',
      label: 'Participantes',
      context: '[EDITAR DATOS: Suma acumulada 2 años]',
    },
    {
      id: 'motorcycles',
      value: '+XXX',
      label: 'Motos',
      context: '[EDITAR DATOS: Motos en caravana]',
    },
    {
      id: 'raised',
      value: 'XXX €',
      label: 'Recaudados',
      context: '[EDITAR DATOS: Total económico / material]',
    },
    {
      id: 'beneficiaries',
      value: '+XXX',
      label: 'Personas beneficiadas',
      context: '[EDITAR DATOS: Impacto directo estimado]',
    },
  ],
  impactStory: {
    title: 'Historias reales detrás de cada kilómetro',
    description:
      '[EDITAR DATOS: Espacio reservado para destacar una entrega real, fotografía del momento de la donación o testimonio breve de cómo el material o la recaudación ayudaron directamente a las familias.]',
    image: '/src/assets/images/solidarity_gift_delivery_1796982777794.jpg',
  },
  cause: {
    headline: 'Este es el motivo por el que arrancamos.',
    beneficiaryName: '[EDITAR DATOS: Nombre de la asociación o entidad beneficiaria]',
    description:
      '[EDITAR DATOS: Explica brevemente a qué se dedica la entidad beneficiaria, en qué ciudad o comarca actúa y por qué se ha elegido para esta edición.]',
    concreteNeed:
      '[EDITAR DATOS: Detalla la necesidad concreta de esta campaña — por ejemplo: compra de equipamiento, becas, juguetes nuevos, alimentos o apoyo terapéutico.]',
    campaignGoal: '[EDITAR DATOS: Objetivo económico o de recogida]',
    fundsUsage:
      '[EDITAR DATOS: Explica con claridad qué porcentaje o partida concreta se destina a cada necesidad y cómo se entregará tras el evento.]',
    officialLinks: [
      { label: 'Web oficial de la entidad [EDITAR URL]', url: '#que-es' },
      { label: 'Memoria o dossier de transparencia [EDITAR URL]', url: '#que-es' },
    ],
    transparency: {
      raised: '[EDITAR: XXX €]',
      goal: '[EDITAR: XXX €]',
      delivered: '[EDITAR: XXX €]',
      pending: '[EDITAR: XXX €]',
    },
  },
  nextEdition: {
    date: 'Domingo 21 de diciembre',
    isoDateForCalendar: '',
    time: 'Concentración 10:00–11:15 h · Salida 11:30 h · Llegada ~13:00 h',
    meetingPoint: 'Puerta principal Movistar Arena (C/ Lombia con Avda. Felipe II, Madrid)',
    routeSummary: '21 km aprox. (1h 15min) · Movistar Arena → Pintor Rosales → General Ricardos → Mirador de Cuatro Vientos',
    causeSummary: '[EDITAR DATOS: Entidad beneficiaria de esta edición]',
    registrationInfo: '[EDITAR DATOS: Dorsal solidario / Aportación / Requisitos]',
    mapsUrl:
      'https://www.google.com/maps/dir/Movistar+Arena,+Madrid/Calle+de+Raimundo+Fern%C3%A1ndez+Villaverde,+Madrid/Paseo+del+Pintor+Rosales,+Madrid/Calle+del+General+Ricardos,+106,+Madrid/Mirador+de+Cuatro+Vientos,+Madrid',
    coordinatesLabel: 'Madrid · Movistar Arena → Mirador de Cuatro Vientos · ~21 km (1h 15min aprox.)',
  },
  participateChecklist: [
    {
      step: '01',
      label: 'Fecha',
      value: 'Domingo 21 de diciembre [EDITAR año si procede]',
    },
    {
      step: '02',
      label: 'Punto de encuentro',
      value: 'Puerta principal Movistar Arena (C/ Lombia con Avda. Felipe II, Madrid)',
    },
    {
      step: '03',
      label: 'Hora',
      value: 'Concentración de 10:00 a 11:15 h · Salida oficial a las 11:30 h · Llegada ~13:00 h',
    },
    {
      step: '04',
      label: 'Requisitos',
      value: 'Moto con documentación, seguro e ITV en vigor y casco homologado obligatorio.',
    },
    {
      step: '05',
      label: 'Inscripción',
      value: '[EDITAR DATOS: Cómo inscribirse, dorsal o aportación solidaria]',
    },
    {
      step: '06',
      label: 'Recomendaciones',
      value: 'Traje de Papá Noel por encima de la ropa de abrigo, guantes y sujeción segura de adornos.',
    },
    {
      step: '07',
      label: 'Normas',
      value: 'Respeto absoluto a la circulación, indicaciones de organización (A.P.M. Family Riders) y cero maniobras peligrosas.',
    },
  ],
  routeStops: [
    {
      id: 'salida',
      stageLabel: 'CONCENTRACIÓN Y SALIDA',
      name: 'Puerta principal Movistar Arena',
      location: 'C/ Lombia con Avda. Felipe II (Madrid)',
      approxTime: '10:00 – 11:15 h',
      description:
        'Recepción oficial de motoristas frente a la puerta principal del Movistar Arena, organización de la caravana y briefing previo antes del arranque a las 11:30 h.',
      streets: [
        'Concentración: Puerta principal Movistar Arena (C/ Lombia con Avda. Felipe II)',
        '11:30 h · Salida por C/ Lombia (tramo autorizado) hacia C/ Jorge Juan',
      ],
      image: '/assets/caravana-wizink.jpg',
      imageAlt: 'Motoristas vestidos de Papá Noel reunidos frente al recinto antes de iniciar la ruta',
      mapX: 79.6,
      mapY: 40.4,
    },
    {
      id: 'tramo-norte',
      stageLabel: 'TRAMO 1 · ESTE Y NORTE',
      name: 'Doctor Esquerdo y Raimundo Fernández Villaverde',
      location: 'Salamanca · Nuevos Ministerios · Cuatro Caminos',
      approxTime: '11:30 h',
      description:
        'Ascenso en caravana por los grandes bulevares del este y giro hacia el eje norte junto a Nuevos Ministerios para cruzar el túnel de Cuatro Caminos.',
      streets: [
        'C/ Jorge Juan → giro izda. a C/ Doctor Esquerdo y C/ Francisco Silvela',
        'C/ Joaquín Costa → C/ Raimundo Fernández Villaverde',
        'Túnel Gta. Cuatro Caminos → Avda. Reina Victoria',
      ],
      image: '/assets/hero-movistar-arena.jpg',
      imageAlt: 'Motoristas vestidos de Papá Noel delante de Movistar Arena listos para la salida',
      mapX: 67.5,
      mapY: 19.3,
    },
    {
      id: 'tramo-oeste',
      stageLabel: 'TRAMO 2 · MONCLOA Y CENTRO',
      name: 'Cardenal Cisneros, Princesa y Pintor Rosales',
      location: 'Cristo Rey · Avda. de la Memoria · Pso. Pintor Rosales · Plaza España',
      approxTime: '11:50 h',
      description:
        'Bucle hacia Moncloa con cambio de sentido en Cardenal Cisneros para bajar por Princesa y el Paseo del Pintor Rosales rumbo al centro histórico.',
      streets: [
        'Giro izda. C/ General Ibáñez Íbero → giro dcha. Pso. San Francisco de Sales',
        'Pza. Cristo Rey → Avda. Reyes Católicos → carril dcho. Avda. de la Memoria',
        'Cambio de sentido en Pza. Cardenal Cisneros → Avda. de la Memoria → C/ Princesa',
        'Giro dcha. C/ Marqués de Urquijo → giro izda. Pso. Pintor Rosales → C/ Ferraz',
        'Túnel Plaza España → C/ Bailén',
      ],
      image: '/src/assets/images/history_retro_convoy_1796982783040.jpg',
      imageAlt: 'Caravana de Papá Noel motorizada circulando por avenidas céntricas',
      mapX: 48.9,
      mapY: 37.1,
    },
    {
      id: 'tramo-sur',
      stageLabel: 'TRAMO 3 · MADRID RÍO Y CARABANCHEL',
      name: 'Puerta de Toledo, Marqués de Vadillo y General Ricardos',
      location: 'Gran Vía San Francisco · Pirámides · Carabanchel',
      approxTime: '12:15 h',
      description:
        'Paso por el entorno de San Francisco el Grande y Puerta de Toledo, cruce sobre Madrid Río hacia Marqués de Vadillo y recorrido por General Ricardos y Eugenia de Montijo.',
      streets: [
        'Pza. San Francisco → C/ Gran Vía de San Francisco hasta Pta. de Toledo',
        'Giro dcha. C/ Toledo → Gta. de las Pirámides → paso superior sobre Madrid Río',
        'Gta. Marqués de Vadillo → giro dcha. C/ General Ricardos',
        'C/ Eugenia de Montijo → cruce Pza. Parterre / Avda. Poblados → C/ Eugenia de Montijo',
        'Bifurcación dcha. C/ Joaquín Turina → giro izda. en gta. a Ctra. Barrio de la Fortuna',
      ],
      image: '/src/assets/images/gallery_night_lights_1796982779150.jpg',
      imageAlt: 'Formación de motos en caravana durante el tramo urbano',
      mapX: 42.9,
      mapY: 72.9,
    },
    {
      id: 'llegada',
      stageLabel: 'LLEGADA · META OFICIAL',
      name: 'Mirador de Cuatro Vientos',
      location: 'Ctra. Barrio de la Fortuna · Cuatro Vientos (21 km · 1h 15min aprox.)',
      approxTime: '13:00 h aprox.',
      description:
        'Entrada conjunta de toda la caravana al Mirador de Cuatro Vientos tras completar los 21 km del recorrido solidario por Madrid.',
      streets: [
        'Llegada a Mirador de Cuatro Vientos (~13:00 h aprox.)',
        'Recorrido total estimado: 21 km · Tiempo invertido: 1h 15min aprox.',
      ],
      image: '/src/assets/images/solidarity_gift_delivery_1796982777794.jpg',
      imageAlt: 'Encuentro solidario al llegar al punto final del recorrido',
      mapX: 19.0,
      mapY: 79.5,
    },
  ],
  gallery: [
    {
      id: 'gal-1',
      title: 'Concentración en Movistar Arena',
      category: 'Navidad',
      edition: 'Madrid',
      mediaType: 'image',
      src: '/assets/caravana-wizink.jpg',
      alt: 'Motoristas vestidos de Papá Noel concentrados frente al recinto de Felipe II en Madrid',
      aspect: 'landscape',
      featured: true,
    },
    {
      id: 'gal-2',
      title: 'Motos listas en puerta principal',
      category: 'Motos',
      edition: 'Madrid',
      mediaType: 'image',
      src: '/assets/hero-movistar-arena.jpg',
      alt: 'Motoristas y motocicletas frente a la entrada de Movistar Arena antes de la salida',
      aspect: 'portrait',
    },
    {
      id: 'gal-3',
      title: 'Entrega directa a voluntarios',
      category: 'Solidaridad',
      edition: '[EDITAR: Edición / Año]',
      mediaType: 'image',
      src: '/src/assets/images/solidarity_gift_delivery_1796982777794.jpg',
      alt: 'Motoristas entregando cajas solidarias a voluntarios locales',
      aspect: 'landscape',
    },
    {
      id: 'gal-4',
      title: 'Luces al caer la noche',
      category: 'Motos',
      edition: '[EDITAR: Edición / Año]',
      mediaType: 'image',
      src: '/src/assets/images/gallery_night_lights_1796982779150.jpg',
      alt: 'Formación de motos pasando bajo luces doradas de Navidad',
      aspect: 'portrait',
    },
    {
      id: 'gal-5',
      title: 'Antes de arrancar motores',
      category: 'Personas',
      edition: '[EDITAR: Edición / Año]',
      mediaType: 'image',
      src: '/src/assets/images/about_riders_gathering_1796982778331.jpg',
      alt: 'Grupo de participantes sonriendo junto a sus motos antes de la salida',
      aspect: 'landscape',
    },
    {
      id: 'gal-6',
      title: '2º año haciendo plaza',
      category: 'Historia',
      edition: '[EDITAR: Edición / Año]',
      mediaType: 'image',
      src: '/src/assets/images/history_retro_convoy_1796982783040.jpg',
      alt: 'Público y niños saludando el paso de las motos en plaza navideña',
      aspect: 'landscape',
    },
    {
      id: 'gal-7',
      title: 'Vídeo resumen ediciones anteriores [EDITAR URL]',
      category: 'Historia',
      edition: '[EDITAR: Vídeo oficial]',
      mediaType: 'video',
      src: '/src/assets/images/hero_santa_caravan_1796982777969.jpg',
      videoUrl: '',
      alt: 'Miniatura del vídeo resumen de la Papanoelada Motera Solidaria',
      aspect: 'square',
    },
  ],
  testimonials: [
    {
      id: 'test-1',
      name: '[EDITAR: Nombre y Apellido]',
      role: 'Participante',
      edition: '[EDITAR: Participante desde Año X]',
      quote:
        '[EDITAR DATOS: Añade aquí el testimonio real de un motorista que haya participado en varias ediciones y qué siente al ver a los niños en la calle.]',
      initials: 'PA',
    },
    {
      id: 'test-2',
      name: '[EDITAR: Nombre y Apellido]',
      role: 'Voluntario',
      edition: '[EDITAR: Equipo de organización]',
      quote:
        '[EDITAR DATOS: Añade la voz de alguien del equipo voluntario que coordina cruces, recogida de donaciones o logística del evento.]',
      initials: 'VO',
    },
    {
      id: 'test-3',
      name: '[EDITAR: Entidad / Representante]',
      role: 'Entidad beneficiaria',
      edition: '[EDITAR: Edición beneficiada]',
      quote:
        '[EDITAR DATOS: Incluye las palabras reales de la asociación que recibió la ayuda y en qué se tradujo para las personas atendidas.]',
      initials: 'EB',
    },
    {
      id: 'test-4',
      name: '[EDITAR: Comercio / Colaborador]',
      role: 'Colaborador',
      edition: '[EDITAR: Colaborador oficial]',
      quote:
        '[EDITAR DATOS: Testimonio de una empresa o comercio local explicando por qué decidió apoyar esta iniciativa motera solidaria.]',
      initials: 'CO',
    },
  ],
  donation: {
    title: 'Hay muchas formas de ayudar.',
    subtitle: '¿No puedes venir? También puedes formar parte.',
    platformName: '[EDITAR DATOS: Plataforma oficial de donación / Bizum / Cuenta de la entidad]',
    platformUrl: '',
    integrationNote:
      'La web está preparada para enlazar directamente con la pasarela o plataforma oficial elegida por la organización, sin intermediarios ni recogida de datos bancarios en esta página.',
  },
  sponsors: [
    {
      id: 'sp-1',
      name: 'Mirador de Cuatrovientos',
      tier: 'Patrocinador principal',
      note: 'Fincas · Carpas · Eventos',
      logo: '/assets/sponsors/sp_mirador.png',
    },
    {
      id: 'sp-2',
      name: 'Movistar Prosegur Alarmas',
      tier: 'Patrocinador principal',
      note: 'Empresa colaboradora',
      logo: '/assets/sponsors/sp_movistar_prosegur.png',
    },
    {
      id: 'sp-3',
      name: 'Fundación Prosegur',
      tier: 'Asociación',
      note: 'Compromiso social',
      logo: '/assets/sponsors/sp_fundacion_prosegur.png',
    },
    {
      id: 'sp-4',
      name: 'Madrid',
      tier: 'Asociación',
      note: 'Apoyo institucional',
      logo: '/assets/sponsors/sp_madrid.png',
    },
    {
      id: 'sp-5',
      name: 'Calleja Zona Motera',
      tier: 'Empresa colaboradora',
      note: 'calleja.es',
      logo: '/assets/sponsors/sp_calleja.png',
    },
    {
      id: 'sp-6',
      name: 'EKIPOL Defense Group',
      tier: 'Empresa colaboradora',
      note: 'Armería 213.638',
      logo: '/assets/sponsors/sp_ekipol.png',
    },
    {
      id: 'sp-7',
      name: 'Complejo La Cigüeña',
      tier: 'Empresa colaboradora',
      note: 'Complejo y eventos',
      logo: '/assets/sponsors/sp_ciguena.png',
    },
    {
      id: 'sp-8',
      name: 'AOR-XXI GEO',
      tier: 'Asociación',
      note: 'Ex-Operativos del GEO',
      logo: '/assets/sponsors/sp_aorxxi.png',
    },
    {
      id: 'sp-9',
      name: 'COCENTRO',
      tier: 'Comercio local',
      note: 'Colaborador oficial',
      logo: '/assets/sponsors/sp_cocentro.png',
    },
    {
      id: 'sp-10',
      name: 'ENCM',
      tier: 'Comercio local',
      note: 'Colaborador oficial',
      logo: '/assets/sponsors/sp_encm.png',
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      question: '¿TENGO QUE IR VESTIDO DE PAPÁ NOEL?',
      answer:
        'Sí, es el uniforme del evento. Traje de Papá Noel por encima de la ropa de moto, casco homologado y calzado adecuado para conducir.',
    },
    {
      id: 'faq-2',
      question: '¿NECESITO PERTENECER A UN MOTOCLUB?',
      answer:
        'No. Puede participar cualquier motorista con moto en regla, carné en vigor y ganas de sumarse a la caravana.',
    },
    {
      id: 'faq-3',
      question: '¿PUEDO IR CON ACOMPAÑANTE?',
      answer:
        'Sí. Indica en la inscripción que llevas pasajero para que contemos a dos personas en la organización del recorrido.',
    },
    {
      id: 'faq-4',
      question: '¿HAY QUE PAGAR PARA PARTICIPAR?',
      answer:
        'La inscripción incluye una donación solidaria que se destina íntegramente a la causa del evento. El importe exacto de la edición actual se indica en la página de participación.',
    },
  ],
  contact: {
    email: '[EDITAR: correo@papanoeladamotera.org]',
    phone: '[EDITAR: +34 XXX XXX XXX]',
    city: 'Madrid · A.P.M. Family Riders',
    instagram: '@papanoeladamotera [EDITAR]',
    facebook: 'Papa Noelada Motera [EDITAR]',
    tiktok: '@papanoeladamotera [EDITAR]',
  },
};
