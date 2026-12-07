import type { IconType } from 'react-icons';
import {
  LuAtom,
  LuClipboardList,
  LuCompass,
  LuEar,
  LuEye,
  LuFlag,
  LuFlaskConical,
  LuGauge,
  LuHammer,
  LuHandshake,
  LuLandmark,
  LuLayoutDashboard,
  LuLightbulb,
  LuMessagesSquare,
  LuRoute,
  LuRocket,
  LuSparkles,
  LuTelescope,
  LuTrendingUp,
  LuUsers,
  LuWorkflow,
  LuMap,
  LuNavigation,
} from 'react-icons/lu';

export const MOVEMENT = {
  name: 'IMPULSO',
  fullName: 'Movimiento IMPULSO para la Innovación y el Desarrollo Comunitario',
  slogan: 'El futuro no se espera. Se construye.',
  ideology: 'Innovacionismo comunitario',
  model: 'Gobierno integral',
  year: 2026,
  leader: 'SDFanstack',
  channel: 'Cristian_Sax',
};

export const NAV_ITEMS = [
  { id: 'quienes-somos', label: 'Quiénes somos' },
  { id: 'gobierno', label: 'Gobierno' },
  { id: 'presidencia', label: 'Presidencia' },
  { id: 'programa', label: 'Programa' },
  { id: 'compromisos', label: 'Compromisos' },
  { id: 'normativa', label: 'Normativa' },
  { id: 'plan-30-dias', label: '30 días' },
  { id: 'manifiesto', label: 'Manifiesto' },
] as const;

export type Principle = { title: string; text: string; icon: IconType };

export const PRINCIPLES: Principle[] = [
  { title: 'Innovación', text: 'Buscar ideas nuevas y soluciones originales.', icon: LuLightbulb },
  { title: 'Progreso', text: 'Mejorar continuamente.', icon: LuTrendingUp },
  { title: 'Iniciativa', text: 'Convertir oportunidades en proyectos.', icon: LuRocket },
  { title: 'Participación', text: 'Aprovechar las aportaciones de todos.', icon: LuUsers },
  { title: 'Eficiencia', text: 'Transformar ideas en resultados reales.', icon: LuGauge },
];

export const ABOUT_BLOCKS = [
  {
    title: 'Qué es IMPULSO',
    icon: LuFlag,
    text: 'Un movimiento político ficticio, liderado por SDFanstack, que concurre a las elecciones comunitarias del servidor de Cristian_Sax. Su ideología es el innovacionismo comunitario y su modelo, el gobierno integral: innovar, desarrollar, escuchar y gestionar de forma coordinada.',
  },
  {
    title: 'Por qué nace',
    icon: LuSparkles,
    text: 'Las comunidades evolucionan: sus miembros cambian y aparecen ideas y oportunidades que no siempre sabemos aprovechar. IMPULSO nace de la convicción de que siempre existe margen para mejorar, innovar y construir algo nuevo.',
  },
  {
    title: 'Qué pretende cambiar',
    icon: LuRoute,
    text: 'Gobernar por inercia y repetir constantemente las mismas fórmulas. IMPULSO no quiere limitarse a administrar lo existente: quiere introducir nuevas ideas, desarrollar proyectos y ampliar las posibilidades de la comunidad.',
  },
  {
    title: 'Qué diferencia su propuesta',
    icon: LuCompass,
    text: 'La iniciativa como punto de partida, proyectos con continuidad y resultados que pueden comprobarse. Todo ello con una presidencia que responde por lo que hace y una normativa interna clara.',
  },
];

export type GovernmentArea = {
  title: string;
  description: string;
  items: string[];
  icon: IconType;
};

export const GOVERNMENT_AREAS: GovernmentArea[] = [
  {
    title: 'Innovación',
    icon: LuAtom,
    description: 'El área que impulsa lo nuevo: explora ideas y las convierte en iniciativas propias.',
    items: [
      'Laboratorio de Ideas',
      'Proyectos experimentales',
      'Nuevas dinámicas comunitarias',
      'Desarrollo de iniciativas originales',
    ],
  },
  {
    title: 'Desarrollo',
    icon: LuMap,
    description: 'El área que da rumbo y continuidad: planifica, hace seguimiento y evalúa.',
    items: [
      'Planificación',
      'Objetivos a corto y largo plazo',
      'Continuidad de proyectos',
      'Evaluación de resultados',
    ],
  },
  {
    title: 'Participación',
    icon: LuMessagesSquare,
    description: 'El área que abre la puerta a la comunidad: escucha, consulta y suma.',
    items: [
      'Recogida de propuestas',
      'Consultas comunitarias',
      'Colaboración',
      'Participación en iniciativas',
    ],
  },
  {
    title: 'Gestión',
    icon: LuLayoutDashboard,
    description: 'El área que hace que todo funcione: coordina, organiza y rinde cuentas.',
    items: [
      'Coordinación',
      'Organización de actividades',
      'Administración de recursos',
      'Transparencia',
    ],
  },
];

export const PRESIDENTIAL_POWERS = [
  { title: 'Dirección', text: 'Establecer las prioridades.', icon: LuNavigation },
  { title: 'Iniciativa', text: 'Presentar nuevos proyectos.', icon: LuLightbulb },
  { title: 'Coordinación', text: 'Organizar los departamentos.', icon: LuWorkflow },
  { title: 'Supervisión', text: 'Comprobar el cumplimiento del programa.', icon: LuEye },
  { title: 'Representación', text: 'Representar institucionalmente al movimiento.', icon: LuLandmark },
];

export const PRESIDENTIAL_PRINCIPLE = 'Autoridad para ejecutar, responsabilidad para responder.';

export const PRESIDENTIAL_RESPONSIBILITIES = [
  'No anunciar proyectos sin planificación.',
  'Comunicar retrasos.',
  'Publicar avances.',
  'Aceptar críticas.',
  'No atribuirse individualmente los logros colectivos.',
  'Responder por el cumplimiento del programa.',
];

export type Project = {
  number: string;
  name: string;
  icon: IconType;
  description: string;
  objective: string;
  operation: string;
  result: string;
};

export const PROJECTS: Project[] = [
  {
    number: '01',
    name: 'Laboratorio de Ideas',
    icon: LuLightbulb,
    description:
      'Crear un espacio donde cualquier miembro pueda presentar propuestas. Las ideas seleccionadas pasarán a una fase de desarrollo y evaluación.',
    objective: 'Que cualquier miembro de la comunidad pueda aportar ideas y verlas valoradas.',
    operation:
      'Los miembros presentan propuestas; las ideas seleccionadas pasan a una fase de desarrollo y evaluación.',
    result: 'Un cauce abierto que convierte propuestas de la comunidad en proyectos evaluables.',
  },
  {
    number: '02',
    name: 'Nuevas Experiencias',
    icon: LuSparkles,
    description:
      'Diseñar actividades originales, competiciones, eventos temáticos y desafíos colectivos.',
    objective: 'Ampliar las formas de vivir la comunidad con propuestas originales.',
    operation:
      'Se diseñan actividades, competiciones, eventos temáticos y desafíos colectivos, siempre dentro de las normas del servidor.',
    result: 'Una oferta de actividades más variada y original para toda la comunidad.',
  },
  {
    number: '03',
    name: 'Observatorio Comunitario',
    icon: LuTelescope,
    description:
      'Recoger opiniones, detectar problemas y evaluar qué iniciativas funcionan.',
    objective: 'Conocer lo que piensa la comunidad y apoyar las decisiones en esa información.',
    operation:
      'Se recogen opiniones, se detectan problemas y se evalúa qué iniciativas funcionan y cuáles no.',
    result: 'Decisiones basadas en la experiencia y la opinión de la propia comunidad.',
  },
  {
    number: '04',
    name: 'Red de Colaboración',
    icon: LuHandshake,
    description:
      'Facilitar que los seguidores colaboren en proyectos, organicen actividades y aporten habilidades.',
    objective: 'Que los seguidores puedan participar activamente en la vida de la comunidad.',
    operation:
      'Los seguidores se suman a proyectos, organizan actividades y aportan sus habilidades.',
    result: 'Iniciativas construidas entre muchos, con más talento y más manos.',
  },
  {
    number: '05',
    name: 'Plan de Desarrollo',
    icon: LuRoute,
    description:
      'Establecer objetivos a corto, medio y largo plazo. Publicar avances y revisar compromisos.',
    objective: 'Dar rumbo y continuidad al trabajo del movimiento.',
    operation:
      'Se fijan objetivos a corto, medio y largo plazo, se publican los avances y se revisan los compromisos.',
    result: 'Un rumbo claro cuyo progreso puede consultarse y contrastarse.',
  },
  {
    number: '06',
    name: 'Proyecto Experimental',
    icon: LuFlaskConical,
    description:
      'Introducir periódicamente una iniciativa nueva, probarla y decidir si merece continuar.',
    objective: 'Incorporar novedades de forma controlada y comprobar su valor antes de consolidarlas.',
    operation:
      'Periódicamente se introduce una iniciativa nueva, se prueba y se decide si merece continuar.',
    result: 'Se conservan las iniciativas que funcionan y se descartan las que no.',
  },
];

export const COMMITMENTS = [
  { title: 'Innovación permanente', text: 'Buscar de forma continua ideas nuevas y soluciones originales, sin conformarse con lo ya hecho.' },
  { title: 'Laboratorio de Ideas', text: 'Mantener un espacio donde cualquier miembro pueda presentar propuestas.' },
  { title: 'Proyectos experimentales', text: 'Probar iniciativas nuevas y decidir, con resultados a la vista, si merecen continuar.' },
  { title: 'Desarrollo comunitario', text: 'Orientar las decisiones a ampliar las posibilidades de la comunidad.' },
  { title: 'Participación efectiva', text: 'Que las aportaciones de los miembros se tengan en cuenta y no queden en una simple intención.' },
  { title: 'Gobierno activo', text: 'Tomar la iniciativa y presentar proyectos en lugar de limitarse a administrar lo existente.' },
  { title: 'Transparencia', text: 'Hacer que los proyectos y los compromisos puedan consultarse.' },
  { title: 'Continuidad', text: 'Dar seguimiento a los proyectos iniciados para que no se queden a medias.' },
  { title: 'Evaluación', text: 'Revisar los resultados para saber qué funciona y corregir lo que no.' },
  { title: 'Responsabilidad presidencial', text: 'La presidencia responde ante la comunidad del cumplimiento del programa.' },
];

export const ARTICLES = [
  { title: 'Responsabilidad', text: 'Los cargos de IMPULSO deben cumplir las funciones que tengan asignadas.' },
  { title: 'Transparencia', text: 'Los proyectos y compromisos deben poder consultarse.' },
  { title: 'Participación', text: 'Todos los miembros deben tener la posibilidad de presentar propuestas.' },
  { title: 'Respeto', text: 'Las diferencias de opinión deben tratarse con respeto.' },
  { title: 'Eficiencia', text: 'Las iniciativas deben tener objetivos y una planificación razonable.' },
  { title: 'Continuidad', text: 'Los proyectos iniciados deben recibir seguimiento.' },
  { title: 'Rendición de cuentas', text: 'La presidencia debe informar de sus actuaciones y resultados.' },
  { title: 'Competencias', text: 'El gobierno de IMPULSO debe respetar las normas y competencias establecidas por la administración del servidor.' },
];

export const ROADMAP = [
  { week: 'Semana 1', title: 'Organización', text: 'Definir equipo, responsabilidades y prioridades.', icon: LuClipboardList },
  { week: 'Semana 2', title: 'Escucha', text: 'Abrir el Laboratorio de Ideas y recopilar propuestas.', icon: LuEar },
  { week: 'Semana 3', title: 'Desarrollo', text: 'Seleccionar iniciativas viables y preparar proyectos.', icon: LuHammer },
  { week: 'Semana 4', title: 'Lanzamiento', text: 'Presentar los primeros resultados y publicar el siguiente plan de trabajo.', icon: LuRocket },
];

export const MANIFESTO_PARAGRAPHS = [
  'Las comunidades evolucionan. Sus miembros cambian, aparecen nuevas ideas y surgen oportunidades que no siempre sabemos aprovechar.',
  'IMPULSO nace de una convicción: siempre existe margen para mejorar, innovar y construir algo nuevo.',
  'No creemos en gobernar por inercia ni en repetir constantemente las mismas fórmulas. Creemos en la iniciativa, la creatividad y la capacidad de transformar las ideas en proyectos reales.',
  'Nuestra propuesta política se fundamenta en cinco principios: innovación, progreso, participación, iniciativa y responsabilidad.',
  'Queremos una comunidad donde las ideas tengan oportunidades, los proyectos tengan continuidad y los resultados puedan comprobarse.',
  'No aspiramos únicamente a ocupar una presidencia. Aspiramos a dejar una comunidad con nuevas posibilidades.',
];
