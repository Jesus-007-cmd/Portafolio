/**
 * Public-facing portfolio inventory. Only demos intended for public sharing.
 * Featured status reflects the scope of demonstrated functionality, not employment.
 */
export const featured = [
  {
    id:'guaguau', name:'Aprende con Guaguau', category:'Educación', status:'Prueba cerrada · demo web', color:'mint', art:'guaguau',
    intro:'Aprender jugando: palabras, sílabas, colores y números.',
    use:'Diseñado para niños pequeños y familias que quieren practicar lectura inicial de forma lúdica. Imagina un juego educativo con tu marca: este formato de retos, voces y recompensas puede llevar los colores y contenidos de tu negocio o escuela.',
    features:['Dos carreras con perspectiva 3D y controles táctiles','Voz en español por sílabas, retroalimentación y velocidad ajustable','Taller interactivo de palabras y actividades educativas'],
    stack:['React','Three.js','WebGL','Netlify'],
    url:'https://aprende-con-guaguau-1.netlify.app/',
    cta:'Probar demo web', note:'Versión web de prueba. La aplicación Android está en prueba cerrada, no en Google Play de producción.'
  },
  {
    id:'troca', name:'Troca Norte 3D', category:'Juegos', status:'Demo jugable', color:'blue', art:'race',
    intro:'Un entorno de conducción interactivo que conecta juego, simulación y experiencia de usuario.',
    use:'Imagina que tu negocio tenga este juego: tu local y tus autos jugables en un mundo 3D que el cliente recorre antes de visitarte. Explorar escenarios, practicar conducción y competir; las cuatro ediciones ilustran gamificación, advergaming y recorridos virtuales.',
    features:['Garaje con vehículos y visualización 360°','Manejo libre, carrera por puntos y cámaras seleccionables','Arena multijugador como demo, entrada por QR o código'],
    stack:['React','WebGL','JavaScript','Netlify'],
    url:'https://troca-norte-telcel-muse.netlify.app/',
    cta:'Jugar versión actual',
    variants:[
      {name:'Edición Telcel · Muse',url:'https://troca-norte-telcel-muse.netlify.app/',use:'Versión actual: el mundo completo, con la presentación visual y la experiencia de conducción más recientes.'},
      {name:'Original · Troca Norte 3D',url:'https://snazzy-bienenstitch-981676.netlify.app/',use:'Versión original: manejo libre, carreras y demostración de salas multijugador.'},
      {name:'Edición Telcel',url:'https://troca-norte-edicion-telcel.netlify.app/',use:'Advergaming: recorrido con anuncios y puntos de información sobre servicios.'},
      {name:'Edición vuelo y exploración',url:'https://troca-norte-vuelo-preview.netlify.app/',use:'Prototipo de vuelo, exploración de propiedades y espacios interactivos.',extras:[{name:'Castillo interactivo',url:'https://troca-norte-vuelo-preview.netlify.app/?vista=juegos-castillo'},{name:'Mansión virtual',url:'https://troca-norte-vuelo-preview.netlify.app/?lugar=mansion'}]}
    ],
    note:'Simulaciones independientes; no usan ubicación real. Las variantes de Telcel son demostrativas, no campañas oficiales ni encargos comerciales.'
  },
  {
    id:'render', name:'Render Lab 3D', category:'Juegos', status:'Laboratorio visual', color:'violet', art:'render',
    intro:'Una misma escena automotriz para comparar alternativas de representación 3D.',
    use:'Explorar técnicas de visualización de producto y evaluar el equilibrio entre fidelidad y rendimiento.',
    features:['Modelo ligero de automóvil deportivo','Three.js y Babylon.js para WebGL','Render previo de Blender Cycles y recorrido 360°'],
    stack:['Three.js','Babylon.js','Blender','WebGL 2'],
    url:'https://render-lab-3d.netlify.app/?v=02',
    cta:'Explorar laboratorio', note:'Demostración experimental; la fluidez depende del dispositivo.'
  },
  {
    id:'elephanthia', name:'ElephanthIA', category:'Educación', status:'Piloto de investigación', color:'mint', art:'agents',
    intro:'Aprendizaje adaptativo mediante un sistema de cuatro agentes de IA.',
    use:'Investigar cómo orientar el estudio y adaptar el seguimiento a los avances de cada estudiante. También podría adaptarse a formación de equipos; es una aplicación potencial, no validada.',
    features:['Diagnóstico y tutoría','Evaluación independiente y retención','Diseño del flujo educativo y pruebas de plataforma'],
    stack:['IA aplicada','React','Diseño de agentes','Investigación'],
    note:'Proyecto doctoral en fase piloto, no un producto comercial validado.'
  },
  {
    id:'neo', name:'NeoLearnHub', category:'Educación', status:'Demo web', color:'blue', art:'learning',
    intro:'Experiencia de estudio con explicaciones y cuestionarios bilingües.',
    use:'Facilitar prácticas y repaso de temas con una interfaz estructurada.',
    features:['Cuestionarios y explicaciones paso a paso','Audio educativo','Diseño de interfaz responsiva'],
    stack:['Next.js','TypeScript','React'],url:'https://neolearnhub.netlify.app/',cta:'Abrir demo'
  },
  {
    id:'mychef', name:'MyChef', category:'Aplicaciones', status:'Demo web', color:'orange', art:'commerce',
    intro:'Experiencia de restaurante, desde el menú hasta la selección de mesas.',
    use:'Prototipar un recorrido de selección de productos y reserva en un negocio gastronómico.',
    features:['Menú interactivo y carrito','Selección de mesas','Publicación web y diseño responsivo'],
    stack:['React','Vite','Netlify'],url:'https://restaurante-react-apl.netlify.app/',cta:'Abrir demo',
    alternate:'https://jolly-croquembouche-d0e47f.netlify.app/',alternateLabel:'Otro despliegue',
    note:'Los pedidos y reservas son simulados.'
  }
];

export const additional = [
  {id:'odes',name:'OdeS',category:'Aplicaciones',status:'Sistema de gestión · documentado',intro:'Proyecto de 2025 para gestión de información, con roles de usuario, integración de API REST y carga de archivos.',stack:['React','TypeScript','REST','Roles'],note:'Proyecto documentado; sin demo pública verificada.'},
  {id:'asistencia',name:'Control de asistencia',category:'Aplicaciones',status:'Sistema de gestión · documentado',intro:'Proyecto móvil de 2025 para el registro de asistencia, con autenticación, cámara y almacenamiento local.',stack:['React Native','Expo','SQLite','Autenticación'],note:'Proyecto documentado; sin demo pública verificada.'},
  {id:'energia',name:'Mi Energía MX',category:'Sitios',status:'Sitio web',intro:'Sitio informativo de energía.',stack:['Astro','Netlify'],url:'https://my-energy.netlify.app/',cta:'Abrir sitio'},
  {id:'condimentos',name:'Condimentos del Río',category:'Sitios',status:'Proyecto · código público',intro:'Proyecto de catálogo digital para negocio de condimentos; el despliegue público está pendiente de restaurarse.',stack:['Catálogo','Comercio'],source:'https://github.com/Jesus-007-cmd/condimentos-e',note:'El despliegue actual no está disponible.'},
  {id:'taekwondo',name:'Pulso Taekwondo',category:'Sitios',status:'Sitio web con recorrido 3D',intro:'Sitio de una academia de taekwondo con recorrido 3D del dojang: el visitante conoce las instalaciones antes de agendar su clase.',stack:['React','Three.js','Netlify'],url:'https://pulso-taekwondo-demo.netlify.app/',cta:'Abrir sitio'},
  {id:'muebles360',name:'Muebles 360',category:'Sitios',status:'Demo interactiva',intro:'Visor 360° de muebles: el cliente gira cada pieza y la observa por todos lados antes de comprar, como si estuviera en la sala de exhibición.',stack:['3D','Netlify'],url:'https://enlazentia-muebles-360.netlify.app/',cta:'Abrir demo'}
];

export const archive = [
  {id:'troca4',name:'Troca V4',category:'Juegos',status:'Prototipo anterior',intro:'Primera exploración de conducción: misión de búsqueda, controles táctiles y récord local. Radar simulado.',stack:['React','Canvas 2D','Netlify'],url:'https://famous-narwhal-dd7580.netlify.app/',alternate:'https://rainbow-halva-4291d4.netlify.app/',alternateLabel:'Prototipo inicial'},
  {id:'sigue',name:'Sigue tu auto',category:'Juegos',status:'Minijuego',intro:'Reto de observación y memoria: seguir un auto y tocar el lugar donde apareció.',stack:['JavaScript','Netlify'],url:'https://zippy-mochi-300fa6.netlify.app/'},
  {id:'preguntas',name:'Aprende con preguntas',category:'Educación',status:'Proyecto anterior',intro:'Práctica anterior de aprendizaje con preguntas, separada de NeoLearnHub.',stack:['React','Netlify'],url:'https://aprendepreguntass.netlify.app/'},
  {id:'crud',name:'CRUD Brigadas',category:'Retos',status:'Ejercicio público',intro:'Ejercicio de altas, consultas, modificaciones y bajas de registros de ejemplo.',stack:['JavaScript','CRUD'],url:'https://jesus-007-cmd.github.io/8CRUD_BRIGADAS/',source:'https://github.com/Jesus-007-cmd/8CRUD_BRIGADAS'},
  {id:'local',name:'Persistencia local',category:'Retos',status:'Ejercicio público',intro:'Manejo de datos en el navegador con almacenamiento local.',stack:['JavaScript','localStorage'],url:'https://jesus-007-cmd.github.io/Eliminacion-de-LocalStorage/',source:'https://github.com/Jesus-007-cmd/Eliminacion-de-LocalStorage'},
  {id:'crypto',name:'Dashboard de criptomonedas',category:'Retos',status:'Reto colaborativo',intro:'Práctica colaborativa de precios y gráficas. No es una herramienta de inversión.',stack:['JavaScript','Visualización'],url:'https://jesus-007-cmd.github.io/Dashboard-de-Cryptos/'},
  {id:'fetch',name:'Consumo de API con Fetch',category:'Retos',status:'Reto colaborativo',intro:'Práctica en equipo para consultar una API y presentar su respuesta en una tabla.',stack:['JavaScript','Fetch'],source:'https://github.com/RoRo2023/Uso-de-fetch-en-sus-equipos'},
  {id:'landing',name:'Landing de práctica',category:'Retos',status:'Ejercicio público',intro:'Uno de mis primeros ejercicios de interfaces web con HTML y CSS.',stack:['HTML','CSS'],url:'https://jesus-007-cmd.github.io/tarea6/',source:'https://github.com/Jesus-007-cmd/tarea6'},
  {id:'musical',name:'Interfaz musical',category:'Retos',status:'Ejercicio público',intro:'Reto inicial de maquetación; no es un servicio de streaming.',stack:['HTML','CSS','Netlify'],url:'https://neon-faun-a92a60.netlify.app/'},
  {id:'baruch',name:'Aventura Baruch 3D',category:'Juegos',status:'Demo jugable',intro:'Imagina que tu negocio tenga este juego: un plataformas donde el jugador corre, junta monedas y al llegar a la meta gana un cupón de descuento de tu negocio.',stack:['JavaScript','3D','Netlify'],url:'https://baruch-descuentos-juego.netlify.app/'},
  {id:'play3d',name:'EnlazentIA Play 3D · Grade ERP',category:'Juegos',status:'Demo jugable',intro:'Imagina tu empresa en 3D: un recorrido jugable por tu negocio donde el visitante descubre tus servicios jugando y pide una demostración.',stack:['3D','Netlify'],url:'https://enlazentia-play3d-grade.netlify.app/?v=9'}
];
