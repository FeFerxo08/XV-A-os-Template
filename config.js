/*
  ==========================================================
  XV AÑOS TEMPLATE PREMIUM - CONFIGURACIÓN CENTRAL
  ==========================================================
*/

window.XV_CONFIG = {
  branding: {
    siteTitle: "Mis XV Años - Invitación Digital",
    monogram: "V" // Inicial de la quinceañera
  },

  quinceanera: {
    name: "Valeria",
    fullName: "Valeria Martínez"
  },

  intro: {
    overline: "Estás invitado",
    message: "Hay momentos inolvidables, y compartirlos con las personas que más quiero los hace aún más especiales."
  },

  hero: {
    kicker: "Celebra conmigo una noche mágica",
    phrase: "Acompáñame a celebrar el comienzo de una nueva y hermosa etapa en mi vida."
  },

  countdown: {
    message: "La magia comienza en..."
  },

  event: {
    date: "2026-08-15T19:00:00",
    readableDate: "Sábado 15 de agosto de 2026",
    readableHeroDate: "15 • Agosto • 2026"
  },

  story: {
    kicker: "Mis XV",
    title: "Un sueño hecho realidad",
    text: "Dejo atrás mi niñez para comenzar un nuevo vuelo. Gracias por ser parte de mi historia y acompañarme en este día tan soñado."
  },

  eventIntroText: "Será un honor contar con tu presencia en esta gran noche.",

  events: [
    {
      badge: "Misa de Acción de Gracias",
      title: "Catedral Basílica",
      datetime: "Sábado 15 de agosto de 2026 · 7:00 PM",
      address: "Plaza Principal S/N, Centro, Aguascalientes",
      description: "Acompáñame a dar gracias por mis 15 primaveras.",
      mapsLink: "https://www.google.com/maps?q=Av.+Principal+123,+Centro,+Aguascalientes,+México",
      mapEmbedUrl: "https://www.google.com/maps?q=Av.+Principal+123,+Centro,+Aguascalientes,+México&output=embed",
      showMap: true,
      buttonLabel: "Ver ubicación"
    },
    {
      badge: "Recepción",
      title: "Salón Los Candiles",
      datetime: "Sábado 15 de agosto de 2026 · 9:00 PM",
      address: "Av. Universidad 789, Aguascalientes",
      description: "¡Prepárate para una noche llena de sorpresas, cena y mucho baile!",
      mapsLink: "https://www.google.com/maps?q=Blvd.+de+la+Fiesta+456,+Aguascalientes,+México",
      mapEmbedUrl: "https://www.google.com/maps?q=Blvd.+de+la+Fiesta+456,+Aguascalientes,+México&output=embed",
      showMap: false,
      buttonLabel: "Abrir Google Maps"
    }
  ],

  timeline: [
    {
      time: "7:00 PM",
      title: "Ceremonia Religiosa",
      description: "Misa de acción de gracias."
    },
    {
      time: "9:00 PM",
      title: "Recepción",
      description: "Llegada al salón y cóctel de bienvenida."
    },
    {
      time: "10:00 PM",
      title: "Vals y Brindis",
      description: "Mi presentación oficial y el tradicional vals."
    },
    {
      time: "11:00 PM",
      title: "¡A bailar!",
      description: "Apertura de la pista y baile sorpresa."
    }
  ],

  dressCode: {
    kicker: "Dress code",
    title: "Código de vestimenta",
    text: "Gala / Etiqueta",
    note: "Agradezco amablemente reservar los tonos rosa y lila para la festejada.",
    palette: ["#3a262b", "#85656f", "#b8627d", "#e3b0c2", "#222222"]
  },

  gallery: {
    introText: "Algunos de mis momentos favoritos antes de este gran día."
  },

  gifts: {
    introText: "El mejor regalo es tu presencia, pero si deseas tener un detalle conmigo:",
    items: [
      {
        badge: "Lluvia de sobres",
        title: "Buzón de los deseos",
        description: "Habrá un buzón decorado en la entrada de la recepción para sus muestras de cariño.",
        buttonLabel: "Más detalles",
        buttonUrl: "#"
      },
      {
        badge: "Transferencia",
        title: "Regalo digital",
        description: "Si prefieres hacerlo de manera digital, te comparto los datos de la cuenta bancaria.",
        buttonLabel: "Ver cuenta",
        buttonUrl: "#"
      }
    ]
  },

  family: [
    {
      role: "Mis Padres",
      name: "Laura Martínez & Roberto Sánchez",
      copy: "Gracias por darme la vida y hacer este sueño posible."
    },
    {
      role: "Mis Padrinos",
      name: "Carmen y Fernando",
      copy: "Por ser mis guías y acompañarme siempre."
    },
    {
      role: "Corte de Honor",
      name: "Mis Chambelanes y Damas",
      copy: "Gracias por las risas, los ensayos y estar a mi lado hoy."
    }
  ],

  contact: {
    whatsappNumber: "524491234567",
    whatsappMessage: "¡Hola! Confirmo mi asistencia a los XV Años de Valeria. ✨"
  },

  rsvp: {
    text: "Por favor, ayúdame a confirmar tu asistencia para asegurar tu lugar en esta noche mágica."
  },

  footer: {
    text: "Gracias por ser parte de mi historia."
  },

  media: {
    heroImage: "assets/hero.jpg",
    storyImage: "assets/story.jpg",
    dressCodeImage: "assets/dresscode.jpg",
    music: "music/song.mp3",
    gallery: [
      "img/foto1.jpg",
      "img/foto2.jpg",
      "img/foto3.jpg",
      "img/foto4.jpg"
    ]
  },

  sections: {
    showStory: true,
    showTimeline: true,
    showDressCode: true,
    showGallery: true,
    showGifts: true,
    showFamily: true,
    showRsvpPlaceholder: true
  }
};