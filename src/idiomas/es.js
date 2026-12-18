export default {
  codigo: 'es',
  nav: {
    como: 'Cómo funciona',
    features: 'Qué hace',
    privacidad: 'Privacidad',
    terminos: 'Términos',
    descargar: 'Descargar',
    ingresar: 'Ingresar',
    panel: 'Panel',
  },
  hero: {
    pill: 'App de listas de regalos',
    titulo: ['Que te regalen lo que querés. Sin ', 'spoilers', '.'],
    lede: 'Armá tu lista pegando links de cualquier tienda. Tus amigos ven qué te gusta y marcan lo que van a comprar — y vos nunca te enterás de quién reservó qué hasta que abrís el regalo.',
    ctaPrimario: 'Descargar para iPhone',
    ctaSecundario: 'Ver cómo funciona',
    beneficios: ['Gratis', 'Solo para iPhone', 'Sin anuncios'],
  },
  capturas: [
    {
      src: '/screenshots/inicio.png',
      alt: 'Pantalla de inicio de GiftSquad',
      pie: 'Inicio',
    },
    {
      src: '/screenshots/lista.png',
      alt: 'Mi lista de deseos en GiftSquad',
      pie: 'Mi lista',
    },
    {
      src: '/screenshots/item.png',
      alt: 'Nuevo ítem completado desde el link de la tienda',
      pie: 'Nuevo ítem',
    },
  ],
  problema: {
    titulo: 'Todos regalan. Nadie se coordina.',
    parrafos: [
      '¿Cuántas veces el festejado terminó con dos veces el mismo regalo, o con algo que no iba a usar nunca, o se enteró de todo por el grupo de WhatsApp donde se estaban organizando?',
      'GiftSquad es el lugar donde se coordina el regalo sin que el que lo recibe se entere de nada.',
    ],
    situaciones: [
      'Cumpleaños con muchos invitados',
      'Navidad en familia',
      'Amigo invisible en la oficina',
      'Casamientos y baby showers',
      'Aniversarios y Día de los Enamorados',
    ],
    cards: [
      {
        icono: 'duplicado',
        tono: 'mandarina',
        titulo: 'Regalos repetidos',
        texto:
          'Dos primos compran lo mismo porque nadie sabe qué reservó el otro.',
      },
      {
        icono: 'duda',
        tono: 'oceano',
        titulo: 'No saber qué regalar',
        texto:
          'Preguntar arruina la sorpresa, y no preguntar termina en un regalo que no usa.',
      },
      {
        icono: 'spoiler',
        tono: 'durazno',
        titulo: 'La sorpresa arruinada',
        texto:
          'El grupo de WhatsApp para coordinar siempre termina con el festejado enterándose.',
      },
      {
        icono: 'ideas',
        tono: 'menta',
        titulo: 'Ideas perdidas',
        texto:
          'Los links de lo que querés quedan perdidos entre chats, capturas y favoritos de cada tienda.',
      },
    ],
  },
  como: {
    pill: 'Paso a paso',
    titulo: 'De la lista al regalo, sin que se entere',
    etiquetaPaso: 'Paso',
    pasos: [
      {
        icono: 'lista',
        tono: 'mandarina',
        titulo: 'Armás tu lista',
        texto:
          'Entrás con Google o Apple y creás tu lista. No hace falta usuario ni contraseña.',
      },
      {
        icono: 'link',
        tono: 'oceano',
        titulo: 'Pegás los links',
        texto:
          'Copiás el link del producto de cualquier tienda y la app completa sola la foto, el título y el precio.',
      },
      {
        icono: 'grupos',
        tono: 'menta',
        titulo: 'Compartís con tu grupo',
        texto:
          'Creás un grupo con tu familia, tus amigos o la oficina, y elegís qué listas ve cada grupo.',
      },
      {
        icono: 'reserva',
        tono: 'durazno',
        titulo: 'Reservan sin repetir',
        texto:
          'Cada uno marca lo que va a comprar. El resto ve que ya está tomado, así nadie duplica el regalo.',
      },
      {
        icono: 'regalo',
        tono: 'mandarina',
        titulo: 'Abrís el regalo sin spoilers',
        texto:
          'Vos nunca ves qué está reservado ni quién lo reservó. La sorpresa llega intacta.',
      },
    ],
  },
  anonimato: {
    pill: 'El detalle que cambia todo',
    titulo: 'El festejado nunca ve quién le regala qué',
    texto:
      'El anonimato no es una opción que se activa: está construido en el fondo de la app y garantizado del lado del servidor. Aunque quisiera, quien recibe el regalo no puede acceder a esa información.',
    vistaRegala: 'Lo que ve quien regala',
    vistaFestejado: 'Lo que ve el festejado',
    item: 'Auriculares inalámbricos',
    metaRegala: 'Lista de Diego · Cumple en octubre',
    metaFestejado: 'Tu lista · Cumple en octubre',
    reservadoPor: 'Reservado por',
    oculto: 'oculto',
  },
  features: {
    pill: 'Qué hace',
    titulo: 'Todo lo que necesitás para organizar un regalo',
    items: [
      {
        icono: 'link',
        tono: 'mandarina',
        titulo: 'Listas con un link',
        texto:
          'Pegás el link y se completa solo: foto, nombre, precio y si está en oferta. Funciona con las tiendas más comunes.',
      },
      {
        icono: 'anonimo',
        tono: 'menta',
        titulo: 'Reserva anónima',
        texto:
          'Marcás un regalo como tomado para que nadie lo repita. El dueño de la lista no ve que está reservado ni quién lo reservó.',
      },
      {
        icono: 'grupos',
        tono: 'oceano',
        titulo: 'Grupos separados',
        texto:
          'La lista de la familia no es la misma que la de los amigos. Cada ítem se muestra solo donde vos quieras.',
      },
      {
        icono: 'sorteo',
        tono: 'durazno',
        titulo: 'Amigo invisible',
        texto:
          'El sorteo lo hace el servidor con las exclusiones que pongas. Cada participante ve únicamente a quién le tocó.',
      },
      {
        icono: 'avisos',
        tono: 'mandarina',
        titulo: 'Avisos',
        texto:
          'Te avisamos cuando alguien agrega algo nuevo en tus grupos, cuando te suman a un amigo invisible y cuando se hace el sorteo.',
      },
      {
        icono: 'historial',
        tono: 'menta',
        titulo: 'Historial',
        texto:
          'Queda registrado qué se regaló y cuándo, así el año que viene nadie repite lo mismo sin querer.',
      },
    ],
  },
  descarga: {
    titulo: 'Bajala y armá tu primera lista',
    texto:
      'Entrás con tu cuenta de Google o de Apple. No hace falta crear usuario ni contraseña.',
    escanea: 'Escaneá y descargala',
    appStore: 'App Store',
    appStoreKicker: 'Descargar en el',
  },
  footer: {
    tagline: 'Que te regalen lo que querés, sin spoilers.',
    producto: 'Producto',
    legal: 'Legal',
    contacto: 'Contacto',
    privacidad: 'Política de privacidad',
    terminos: 'Términos y condiciones',
    derechos: 'Todos los derechos reservados.',
    hecho: 'Hecho en Argentina',
  },
  doc: {
    actualizado: 'Última actualización',
    faltaCaptura: 'Falta la captura',
  },
};
