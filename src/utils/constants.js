// Constantes de la aplicación

// Mensajes del sistema
export const LOADING_MESSAGES = [
  'INITIALIZING SYSTEM',
  'LOADING CORE MODULES',
  'CALIBRATING INTERFACE',
  'ESTABLISHING CONNECTION',
  'SYSTEM READY'
];

// Configuración de carga
export const LOADING_CONFIG = {
  messageInterval: 600,
  progressInterval: 50,
  progressStep: 2,
  delayAfterComplete: 500,
};

// Configuración de Matrix
export const MATRIX_CONFIG = {
  columns: 60,
  charactersPerColumn: 25,
  characters: '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン',
  fadeOutDelay: 3000,
  duration: 4500,
  flashDuration: 150,
};

// Configuración del chat
export const CHAT_CONFIG = {
  typingSpeed: 40, // milisegundos por carácter
  avatarChangeInterval: 3, // cambiar avatar cada N caracteres
  initialMessageDelay: 500,
  responseDelay: 800,
};

// Respuestas del chat
export const CHAT_RESPONSES = [
  'Soy un desarrollador apasionado por la tecnología y la innovación.',
  'Me especializo en desarrollo web con React y tecnologías modernas.',
  'Puedo ayudarte con información sobre mis proyectos y experiencia.',
  'Estoy disponible para nuevos desafíos profesionales.',
];

// Mensajes iniciales
export const CHAT_INITIAL_MESSAGE = 'Hola buenas soy Oscar, pregúntame lo que quieras sobre mí';

// Directorios del sistema
export const DIRECTORIES = ['CHAT', 'PROYECTOS', 'CV', 'JUEGOS'];

// Comandos disponibles
export const COMMANDS = {
  DIR: 'dir',
  CD: 'cd',
  CD_UP: 'cd..',
  CLS: 'cls',
  CLEAR: 'clear',
  HELP: 'help',
};

// Información del sistema
export const SYSTEM_INFO = {
  volume: 'OUM_SYSTEM',
  serialNumber: '1986-RETRO',
  memory: '640K OK',
  processor: 'INTEL 8086 COMPATIBLE',
  interface: 'MONOCROMATICO VERDE',
  status: 'OPERATIVO',
};

// Paths del sistema
export const PATHS = {
  root: 'C:\\OUM',
  system: 'C:\\OUM\\SYSTEM',
};

// Textos del sistema
export const SYSTEM_TEXTS = {
  title: '* * * SISTEMA OPERATIVO OUM v1.0 * * *',
  name: 'OSCAR URRUTIA MACIEL',
  buttonText: '▶ INICIAR SISTEMA',
  readyForCommands: 'LISTO PARA COMANDOS',
  helpText: 'Escribe HELP para ver comandos disponibles',
};

// Datos del CV
export const CV_DATA = {
  personalInfo: {
    name: 'Oscar Urrutia Maciel',
    title: 'Software Developer',
    email: 'oscarurrutia940@gmail.com',
    phone: '677209906',
    location: 'Vigo (Spain)',
    github: 'Oscar Urrutia',
    linkedin: 'Wolfdog940',
  },
  skills: {
    frontend: ['React', 'React Native', 'Flutter', 'JavaScript ES6+', 'HTML5', 'CSS3', 'Redux Toolkit', 'React Query'],
    backend: ['Python', 'Django', 'Django REST Framework', 'Node.js', 'Express'],
    databases: ['SQL', 'PostgreSQL', 'MySQL'],
    others: ['Git', 'APIs REST', 'Automatización con scripts', 'Testing básico'],
  },
  experience: [
    {
      position: 'Fullstack Developer',
      company: 'Sandav',
      period: '01/2025 – Presente',
      responsibilities: [
        'Desarrollo de backend con Django + DRF y frontend con React',
        'Diseño e integración de APIs REST',
        'Gestión y optimización de bases de datos SQL',
      ],
    },
    {
      position: 'React / React Native Developer',
      company: 'Fresh and Dasch',
      period: '',
      responsibilities: [
        'Desarrollo web/móvil con React y React Native',
        'Gestión de estado con Redux',
        'Integración de APIs externas y optimización de rendimiento',
      ],
    },
    {
      position: 'Salesforce Developer',
      company: 'Stratesys',
      period: '',
      responsibilities: [
        'Administración y configuración funcional de Salesforce',
        'Automatizaciones y flujos declarativos',
      ],
    },
    {
      position: 'Front-end Developer',
      company: 'AMV Soluciones',
      period: '06/2023',
      location: 'Vigo',
      responsibilities: [
        'Desarrollo con React.js',
        'Maquetación, UX/UI y consumo de APIs',
      ],
    },
    {
      position: 'Manager en Telecomunicaciones',
      company: 'BOSCH',
      period: '11/2014 – 04/2022',
      location: 'Vigo, España',
      responsibilities: [
        'Gestión de redes y soporte técnico',
        'Automatización mediante scripts',
        'Configuración de equipos de telecomunicaciones',
      ],
    },
  ],
  education: [
    'Full Stack Software Development PT, 4Geeks Academy',
    'SQL para el desarrollo web, Coursera',
    'Crash course on python, Google (Coursera)',
    'JavaScript avanzado, Open Webinars',
    'PHP, Open Webinars',
  ],
  certificates: [
    { name: 'Crash Course on Python', issuer: 'Google (Coursera)', year: '2022' },
    { name: 'Django', issuer: 'Platzi', year: '2024' },
    { name: 'Django Rest Framework', issuer: 'Platzi', year: '01/2024' },
    { name: 'JavaScript avanzado', issuer: 'Open Webinars', year: '2022' },
  ],
  languages: ['Spanish', 'Portuguese', 'English'],
};

// Lista de juegos disponibles
export const GAMES_LIST = [
  { name: 'DINOSAURIO_SALTADOR.EXE', displayName: 'Dinosaurio Saltador', id: 'dino' },
  { name: 'SPACE_INVADERS.EXE', displayName: 'Space Invaders', id: 'space-invaders' },
  { name: 'PONG.EXE', displayName: 'Pong', id: 'pong' },
  { name: 'DOOM.EXE', displayName: 'DOOM (1993)', id: 'doom' },
];

// Configuración del juego del dinosaurio
export const DINO_GAME_CONFIG = {
  gravity: 1.2,
  jumpPower: 20,
  obstacleSpeed: 5,
  obstacleInterval: 2000, // milisegundos
  groundHeight: 50,
  dinoWidth: 40,
  dinoHeight: 40,
  obstacleWidth: 20,
  obstacleHeight: 40,
};
