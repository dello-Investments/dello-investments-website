import type { SiteDict } from "./types";

export const es: SiteDict = {
  langName: "Español",
  nav: {
    about: "Sobre Nosotros",
    howItWorks: "Cómo Funciona",
    situations: "Situaciones",
    faq: "Preguntas",
    contact: "Contacto",
    getOffer: "Obtener Mi Oferta",
    languageLabel: "Idioma",
  },
  hero: {
    titleLead: "Compramos Casas en",
    titleAccent: "Chicago",
    titleTail: "al Contado, Tal Como Están.",
    subtitle:
      "Mándenos unas fotos o llame al (312) 975-5557. Reciba una oferta en efectivo por escrito en 24 horas.",
    bullets: [
      "Sin reparaciones. Sin limpiar.",
      "Sin comisiones. Pagamos los costos de cierre, excepto su propio abogado.",
      "Cierre en 7 días, o en la fecha que usted elija.",
    ],
    trustLine: "5.0 en Google · A+ BBB · Con licencia en Illinois",
    imageAlt:
      "Acera arbolada de Chicago junto a una hilera de edificios de dos pisos de ladrillo y piedra gris",
    formTitle: "Reciba su oferta en efectivo",
    formSubtitle: "En 24 horas. Sin cita.",
  },
  stats: [
    { value: 77, suffix: "", label: "vecindarios de Chicago atendidos" },
    { value: 24, suffix: "h", label: "para recibir su oferta en efectivo" },
    { value: 7, suffix: "+", label: "días para cerrar, usted decide" },
    { value: 0, suffix: "", label: "comisiones, cargos o reparaciones" },
  ],
  certs: {
    label: "Con Licencia y Certificación",
    licenses: [
      { name: "Agente de Bienes Raíces de Illinois", number: "#475.201055" },
      { name: "Contratista General de Chicago", number: "#TGC137744" },
    ],
    items: [
      {
        img: "/images/badge-wbe.webp",
        alt: "Certificación de empresa propiedad de mujeres de la Ciudad de Chicago",
        name: "Empresa de Mujeres (WBE)",
      },
      {
        img: "/images/badge-vbe.webp",
        alt: "Certificación de empresa propiedad de veteranos de la Ciudad de Chicago",
        name: "Empresa de Veteranos (VBE)",
      },
      {
        img: "/images/badge-bepd.webp",
        alt: "Certificación de empresa propiedad de personas con discapacidad de la Ciudad de Chicago",
        name: "Empresa de Personas con Discapacidad (BEPD)",
      },
    ],
  },
  reviews: {
    title: "Lo que dicen los vendedores.",
    ratingLine: "5.0 en Google",
    allLink: "Lea todas nuestras reseñas",
    items: [
      {
        quote:
          "They actually advised me not to sell my house right now and instead gave me some solutions that truly made sense for me. That kind of integrity is rare these days.",
        name: "Osiris M.",
        source: "Google",
      },
      {
        quote:
          "Dello Investments got back to me very quickly. Alexa came out to my property and gave me an honest evaluation. The process was smooth, and I appreciated the transparency. I highly recommend them to anyone looking to sell their house hassle-free!",
        name: "Mariana A.",
        source: "Google",
      },
      {
        quote:
          "When I've had real estate questions, Karen has been helpful, clear, and quick to respond. Strong recommendation in Chicago.",
        name: "Marco S.",
        source: "BBB",
      },
    ],
    aboutLine:
      "Karen y Alexa fundaron Dello en 2021. Somos una empresa de mujeres y de veteranos, y hablamos español.",
  },
  process: {
    label: "Cómo Funciona",
    title: "Cuatro pasos sencillos.",
    steps: [
      {
        title: "Cuéntenos sobre la casa.",
        body: "Llame, envíe un texto o llene el formulario.",
      },
      {
        title: "Mándenos unas fotos.",
        body: "Desde su teléfono. Sin limpiar.",
      },
      {
        title: "Reciba su oferta en 24 horas.",
        body: "Por escrito y sin compromiso.",
      },
      {
        title: "Cierre en su fecha.",
        body: "En tan solo 7 días.",
      },
    ],
  },
  situations: {
    label: "Situaciones Que Resolvemos",
    title: "Situaciones en las que compramos.",
    items: [
      {
        title: "Herencias y Sucesiones",
        body: "Trabajamos con herederos y abogados de sucesión. Deje lo que no quiera llevarse.",
      },
      {
        title: "Ejecución Hipotecaria y Pagos Atrasados",
        body: "Vender antes de la subasta puede proteger su crédito y su plusvalía.",
      },
      {
        title: "Casas Vacías o Dañadas",
        body: "Fuego, agua, cimientos o años vacía. La compramos tal como está.",
      },
      {
        title: "Propietarios Cansados y Multifamiliares",
        body: "Inquilinos problemáticos o unidades vacías. Compramos edificios de 2 a 4 unidades y portafolios de renta.",
      },
      {
        title: "Violaciones de Código y Gravámenes",
        body: "Corte de edificios, cuentas de agua, impuestos atrasados. Se paga de la venta en el cierre.",
      },
      {
        title: "Divorcio y Cambios de Vida",
        body: "Una venta rápida y justa, con un número que todos pueden verificar.",
      },
    ],
    moreLabel: "Más información:",
    links: [
      {
        label: "ayuda con ejecuciones hipotecarias en Chicago",
        href: "/foreclosure-service-chicago/",
      },
      {
        label: "propiedades heredadas y en sucesión",
        href: "/inherited-property-sales-chicago/",
      },
      {
        label: "empresa de inversión inmobiliaria de Chicago",
        href: "/property-investment-company-chicago/",
      },
      {
        label: "Vea todas las situaciones que manejamos →",
        href: "/situations/",
      },
    ],
  },
  neighborhoods: {
    label: "Dónde Compramos",
    title: "Compramos Casas en Todo Chicago y el Condado de Cook",
    body: "Trabajamos en los lados oeste y suroeste de Chicago: La Villita, North Lawndale, Humboldt Park, Pilsen, Garfield Park, Austin, además de Cicero, Berwyn y los suburbios cercanos del condado de Cook.",
    body2:
      "Compramos en los 77 vecindarios de Chicago. ¿No sabe si cubrimos su cuadra? Llame al (312) 975-5557.",
    areas: [
      "La Villita",
      "Pilsen",
      "Humboldt Park",
      "Logan Square",
      "Belmont Cragin",
      "Austin",
      "Englewood",
      "Chatham",
      "South Shore",
      "Beverly",
      "Portage Park",
      "Cicero y Berwyn",
      "Calumet City",
      "Oak Lawn",
      "+ todo el condado de Cook",
    ],
    imageAlt:
      "Vista aérea de vecindarios de Chicago y un parque, con los rascacielos del centro a lo lejos",
  },
  faq: {
    label: "Preguntas Frecuentes",
    title: "Lo que más nos preguntan los propietarios.",
    items: [
      {
        q: "¿Su oferta es realmente sin compromiso?",
        a: "Totalmente, la oferta por escrito es gratis y retirarse no cuesta nada, y muchos propietarios se toman semanas para decidir, lo cual es normal y bienvenido.",
      },
      {
        q: "¿Cómo pueden cerrar en tan solo 7 días?",
        a: "Compramos con efectivo: no hay banco, no hay avalúo condicionado ni aprobación de préstamo. El único reloj es el trabajo de título, y lo iniciamos de inmediato.",
      },
      {
        q: "¿Tengo que limpiar o reparar algo?",
        a: "No hace falta limpiar ni reparar nada: llévese lo que quiera y deje el resto, incluidos muebles o cosas acumuladas, porque tal como está significa exactamente eso.",
      },
      {
        q: "¿Y si la casa tiene violaciones de código o gravámenes?",
        a: "Compramos propiedades en corte de edificios, con gravámenes de agua, impuestos atrasados y reclamos de HOA con regularidad. Todo se paga de la venta en el cierre.",
      },
      {
        q: "¿En qué se diferencia Dello de otras empresas que 'compran casas'?",
        a: "Karen es agente de bienes raíces con licencia de Illinois y Dello Investments tiene licencia de contratista general de Chicago, nuestras ofertas se basan en números reales de reparación que le mostramos abiertamente, no en una fórmula para ofrecer de menos.",
      },
      {
        q: "¿Pueden ayudarme si enfrento una ejecución hipotecaria?",
        a: "Muchas veces sí, en Illinois el proceso toma de 12 a 18 meses, así que suele haber tiempo para vender, proteger su crédito y conservar su plusvalía. Si su meta es quedarse con la casa, le indicaremos asesoría aprobada por HUD. Cada caso es distinto: hablemos pronto.",
      },
    ],
  },
  bottomForm: {
    title: "¿Quiere Vender Su Casa en Chicago al Contado?",
    intro: "Tres formas de empezar:",
    call: {
      label: "Llame:",
      body: "Hable con una persona real, los 7 días de la semana.",
    },
    offer: {
      label: "Reciba Su Oferta:",
      body: "Llene el formulario y reciba una oferta en efectivo por escrito en 24 horas.",
    },
    email: { label: "Correo:", body: "Mándenos la dirección y su situación." },
  },
  cta: {
    title: "Obtenga hoy su oferta justa en efectivo.",
    body: "Empezar toma cinco minutos y escuchar el número no cuesta nada, y cuando llame, envíe un texto o llene el formulario, el equipo de Karen le responderá cualquier día de la semana.",
    call: "Llame o Envíe Texto al (312) 975-5557",
    form: "Solicitar Mi Oferta en Línea",
  },
  contactPage: {
    label: "Contacto",
    title: "Cuéntenos sobre su propiedad.",
    subtitle:
      "Solo se necesitan unos datos, y le responderemos dentro de 24 horas, normalmente mucho antes.",
    firstName: "Nombre",
    lastName: "Apellido",
    phone: "Teléfono",
    email: "Correo electrónico",
    addressField: "Dirección de la propiedad",
    message: "Cuéntenos su situación (opcional)",
    messagePlaceholder:
      "Condición, plazos, inquilinos, lo que quiera que sepamos…",
    submit: "Obtener Mi Oferta",
    submitting: "Enviando…",
    successTitle: "Gracias, lo recibimos.",
    successBody:
      "Le llamaremos o le enviaremos un texto pronto, dentro de 24 horas como máximo.",
    offerTitle: "Reciba una oferta en efectivo en 24 horas. Sin cita.",
    offerSubtitle:
      "Solo mándenos unas fotos. Podemos darle un número sin ir a su casa.",
    errorGeneric: "Algo salió mal. Intente de nuevo o llámenos directamente.",
    required: "Este campo es obligatorio.",
    invalidEmail: "Ingrese un correo electrónico válido.",
    directLabel: "¿Prefiere hablarlo en persona?",
    orCall: "Llámenos o envíe un texto cualquier día, de 9 AM a 5 PM.",
  },
  step2: {
    inviteTitle: "¿Quiere su oferta sin una cita?",
    inviteBody:
      "Mándenos unas fotos y conteste unas preguntas rápidas. Le enviaremos una oferta en efectivo por escrito dentro de 24 horas. Recibe su oferta sin que nadie vaya a su casa.",
    inviteYes: "Agregar fotos y datos",
    inviteNo: "No, gracias, solo llámenme",
    notThere: "¿No está en la casa ahora?",
    sendLink: "Envíenme un enlace para agregar fotos después",
    linkSent:
      "Listo. Revise su correo para ver el enlace. Funciona por 7 días.",
    linkFailed:
      "No pudimos enviar el correo. Puede mandar las fotos por texto al (312) 975-5557.",
    noThanksBody:
      "Con gusto. Le llamaremos o le enviaremos un texto pronto, dentro de 24 horas como máximo.",
    progress: "Paso 2 de 2",
    title: "Unas preguntas rápidas",
    qType: "¿Qué tipo de propiedad es?",
    types: [
      "Casa",
      "2 unidades",
      "3 unidades",
      "4 unidades",
      "5 o más unidades",
      "Otro",
    ],
    qBedsBaths: "Recámaras y baños",
    beds: "Recámaras",
    baths: "Baños",
    qCondition: "¿En qué condición está?",
    conditions: [
      "Lista para vivir",
      "Necesita algo de trabajo",
      "Necesita mucho trabajo",
      "No se puede vivir ahí",
    ],
    qOccupancy: "¿Alguien vive ahí?",
    occupancies: [
      "Usted",
      "Inquilinos",
      "Familia",
      "Nadie (vacía)",
      "Otra persona o desconocido",
    ],
    qListed: "¿Está a la venta con un agente de bienes raíces ahora?",
    qWholesaler: "¿Es usted wholesaler (mayorista de bienes raíces)?",
    yesNo: ["Sí", "No"],
    qBasement: "¿Sótano?",
    basements: ["Terminado", "Sin terminar", "No tiene"],
    qTimeline: "¿Qué tan pronto quiere vender?",
    timelines: [
      "Lo antes posible",
      "30 días",
      "60 a 90 días",
      "Solo estoy viendo opciones",
    ],
    qBestTime: "¿Mejor hora para llamarle?",
    bestTimes: ["Mañana", "Tarde", "Noche", "Cualquier hora"],
    qNotes: "¿Algo que debamos saber?",
    notesPlaceholder:
      "Una reparación grande, impuestos atrasados, un inquilino, una herencia, lo que sea",
    photosTitle: "Fotos (opcional, hasta 15)",
    dontClean:
      "No limpie ni arregle nada. Muéstrenos la casa como está, con daños incluidos. Así le podemos dar un número más exacto.",
    helpfulLabel: "Las fotos que más nos ayudan:",
    helpful:
      "Frente de la casa · Parte de atrás · Cocina · Cada baño · Sótano · Calefacción o caldera · Calentador de agua · Panel eléctrico · Cualquier daño (goteras, manchas de agua, grietas)",
    phoneFine:
      "Solo tome algunas fotos con su teléfono y trate de que no salgan personas. Solo nuestro equipo las verá.",
    upload: "Subir fotos",
    uploading: "Subiendo…",
    photoCount: "{n} de 15 fotos agregadas",
    tooMany: "Son más de 15 fotos. Agregamos las primeras.",
    badFile:
      "Un archivo no era una foto o pesaba más de 10 MB, así que lo saltamos.",
    uploadFailed: "Una foto no se subió. Por favor, inténtelo de nuevo.",
    textLabel: "¿Es más fácil por texto?",
    textBody: "Mande las fotos al (312) 975-5557.",
    videoCall:
      "Prefiero una videollamada de 10 minutos. Le muestro la casa con mi teléfono.",
    noPhotosOk: "Sin fotos también está bien. Haremos una visita rápida.",
    submit: "Enviar",
    submitting: "Enviando…",
    sendFailed:
      "No se envió. Inténtelo de nuevo, o llámenos o envíe un texto al (312) 975-5557.",
    doneTitle: "Recibido. Gracias.",
    doneBody1:
      "Tendremos su oferta por escrito lista dentro de 24 horas. Le llamaremos para explicarle los números y luego se la enviaremos por escrito.",
    doneBody2:
      "La oferta se basa en sus fotos. Antes de firmar nada, hacemos una visita corta para confirmar que la casa es como en las fotos. Sin presión, y la oferta no vence de un día para otro.",
    laterTitle: "Agregue fotos de su casa",
    laterBody:
      "Agregue sus fotos aquí. Van directo al equipo que prepara su oferta.",
    laterExpired:
      "Este enlace ya venció o no funciona. Puede mandar las fotos por texto al (312) 975-5557, o llamarnos al mismo número.",
    laterDoneTitle: "Recibimos sus fotos. Gracias.",
    laterDoneBody:
      "Ya las tiene nuestro equipo. Le llamaremos para revisar su oferta.",
  },
  footer: {
    tagline:
      "Compradores de casas de Chicago, empresa de mujeres y veteranos, con ofertas justas, cuentas claras y su calendario.",
    quickLinks: "Explorar",
    contactLabel: "Contacto",
    hours: "Abierto los 7 días · 9 AM - 5 PM",
    certsLine:
      "Certificada por la Ciudad de Chicago: WBE · VBE · BEPD. Agente de bienes raíces con licencia de Illinois #475.201055. Contratista general con licencia de la Ciudad de Chicago #TGC137744.",
    rights: "Todos los derechos reservados.",
  },
};
