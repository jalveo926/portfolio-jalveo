interface ProjectCopy {
  readonly category: string;
  readonly summary: string;
}

interface ProjectCaseCopy extends ProjectCopy {
  readonly problem: string;
  readonly workflow: readonly { title: string; description: string }[];
  readonly technicalDetail: { title: string; description: string; label: string };
}

export interface Project extends ProjectCopy {
  readonly name: string;
  readonly stack: readonly string[];
  readonly source: string;
  readonly path?: string;
  readonly spanish: ProjectCopy;
}

export interface ProjectCase extends Project, ProjectCaseCopy {
  readonly path: string;
  readonly technicalDetail: ProjectCaseCopy['technicalDetail'] & { readonly url: string };
  readonly spanish: ProjectCaseCopy;
}

export const walletHub: ProjectCase = {
  name: 'WalletHub',
  category: 'Personal finance',
  summary:
    'Track income and expenses, see where money goes by category, and export a PDF report for a selected period.',
  stack: ['C#', 'ASP.NET Core', 'SQL Server', 'Chart.js'],
  source: 'https://github.com/jalveo926/WalletHub',
  path: '/projects/wallethub',
  problem:
    'A list of transactions tells you what happened one entry at a time. WalletHub brings those records together so a user can see their balance, compare income and spending over a period, and keep a copy of the report.',
  workflow: [
    {
      title: 'Record transactions',
      description: 'Log income and expenses by category. The .NET backend persists the records in SQL Server through Entity Framework Core.',
    },
    {
      title: 'Review the dashboard',
      description: 'See your overall balance and recent activity. Choose a date range to update the income and spending charts.',
    },
    {
      title: 'Export a report',
      description: 'Generate a PDF that summarizes income, expenses, and net balance for the period you choose.',
    },
  ],
  technicalDetail: {
    title: 'Overall balance and period totals',
    description:
      'The dashboard keeps the overall balance visible while date filters change the chart data. That lets a user investigate a period while still seeing their current balance.',
    label: 'Explore the dashboard code',
    url: 'https://github.com/jalveo926/WalletHub/blob/main/frontend/js/dashboardJS/dashboard.js',
  },
  spanish: {
    category: 'Finanzas personales',
    summary: 'Registra ingresos y gastos, revisa cuánto gastas por categoría y exporta un informe en PDF para el período que elijas.',
    problem:
      'Una lista de transacciones muestra cada movimiento por separado. WalletHub reúne esos registros para que puedas consultar tu saldo, comparar ingresos y gastos de un período y guardar una copia del informe.',
    workflow: [
      {
        title: 'Registra tus movimientos',
        description: 'Clasifica tus ingresos y gastos por categoría. El backend en .NET guarda los registros en SQL Server mediante Entity Framework Core.',
      },
      {
        title: 'Consulta el panel',
        description: 'Revisa tu saldo total y tus últimos movimientos. Elige un intervalo de fechas para actualizar los gráficos de ingresos y gastos.',
      },
      {
        title: 'Exporta un informe',
        description: 'Genera un PDF con los ingresos, los gastos y el saldo neto del período elegido.',
      },
    ],
    technicalDetail: {
      title: 'Saldo total y resumen por período',
      description:
        'El saldo total se mantiene visible mientras los filtros de fecha actualizan los gráficos. Así puedes analizar un período y seguir viendo tu saldo actual.',
      label: 'Ver el código del panel',
    },
  },
};

export const checkIn: ProjectCase = {
  name: 'CheckIN',
  category: 'Assessment workflow',
  summary:
    'Turn a photo of a questionnaire into an assessment with explanations for each answer, a suggested grade, and an Excel export.',
  stack: ['Python', 'Flask', 'Azure Vision', 'OpenAI Responses'],
  source: 'https://github.com/jalveo926/CheckIN',
  path: '/projects/checkin',
  problem:
    'Reviewing photographed questionnaires involves reading each answer, judging it, and recording feedback. CheckIN brings those steps into a school-project prototype that produces a reviewable assessment.',
  workflow: [
    {
      title: 'Capture a page',
      description: 'Upload a JPG or PNG image or use the browser camera. The Flask app validates the image before processing it.',
    },
    {
      title: 'Extract and assess answers',
      description: 'Azure Vision reads the page. OpenAI Responses organizes the questions and answers, proposes reference answers, and explains each verdict.',
    },
    {
      title: 'Review and export',
      description: 'Review the suggested grade on a 1–5 scale and the answer-by-answer explanations. The local history links the assessment to the original image, and Excel export makes it easy to share.',
    },
  ],
  technicalDetail: {
    title: 'A demo that runs without API keys',
    description:
      'The local demo returns a fixed assessment so reviewers can try the upload, history, and export flow. Live assessment requires Azure and OpenAI credentials. Its suggested grades can be reviewed by a person.',
    label: 'Read the local demo instructions',
    url: 'https://github.com/jalveo926/CheckIN#probar-la-demostraci%C3%B3n',
  },
  spanish: {
    category: 'Evaluación de cuestionarios',
    summary: 'Convierte la foto de un cuestionario en una evaluación con explicaciones por respuesta, una nota sugerida y una opción para exportar a Excel.',
    problem:
      'Evaluar cuestionarios en fotos implica leer cada respuesta, valorarla y registrar observaciones. CheckIN reúne esos pasos en un prototipo escolar que genera una evaluación para revisar.',
    workflow: [
      {
        title: 'Captura una hoja',
        description: 'Sube una imagen JPG o PNG o usa la cámara del navegador. La aplicación Flask valida la imagen antes de procesarla.',
      },
      {
        title: 'Extrae y evalúa las respuestas',
        description: 'Azure Vision lee la hoja. OpenAI Responses organiza las preguntas y las respuestas, propone respuestas de referencia y explica cada veredicto.',
      },
      {
        title: 'Revisa y exporta',
        description: 'Consulta la nota sugerida del 1 al 5 y las explicaciones por respuesta. El historial local vincula la evaluación con la imagen original y permite exportarla a Excel.',
      },
    ],
    technicalDetail: {
      title: 'Una demostración sin claves de API',
      description:
        'La demo local devuelve una evaluación fija para probar la carga, el historial y la exportación. La evaluación real requiere credenciales de Azure y OpenAI. Las notas sugeridas pueden someterse a revisión humana.',
      label: 'Leer las instrucciones de la demo local',
    },
  },
};

export const aquaSenseProject = {
  name: 'AquaSense',
  category: 'IoT monitoring',
  summary:
    'Follow water-level readings from two ultrasonic sensors to a dashboard that shows recent measurements and pump status.',
  stack: ['ESP32', 'MicroPython', 'FastAPI', 'PostgreSQL', 'React'],
  source: 'https://github.com/jalveo926/Sistema_BebederosIOT',
  path: '/projects/aquasense',
  spanish: {
    category: 'Monitoreo con IoT',
    summary: 'Sigue las lecturas del nivel de agua desde dos sensores ultrasónicos hasta un panel con mediciones recientes y el estado de las bombas.',
  },
} satisfies Project;

export const portfolioProject: ProjectCase = {
  name: 'Portfolio',
  category: 'Frontend development',
  summary:
    'A bilingual Angular portfolio with a project catalog, technical case studies, and a theme preference that persists across visits.',
  stack: ['Angular', 'TypeScript', 'Tailwind CSS', 'Angular Router', 'Vitest'],
  source: 'https://github.com/jalveo926/portfolio-jalveo',
  path: '/projects/portfolio',
  problem:
    'A repository list shows where the code lives. I built this site to help visitors understand what each project does, find technical details, and open the source from the same page.',
  workflow: [
    {
      title: 'Browse the catalog',
      description: 'Scan short summaries and technology lists, then open a case study or go directly to GitHub.',
    },
    {
      title: 'Read a case study',
      description: 'See the problem, how the project works, and a technical decision backed by a source link. Continue to another project from the case page.',
    },
    {
      title: 'Choose language and theme',
      description: 'Switch between English and Spanish and choose light or dark mode. Browser storage keeps those choices for the next visit.',
    },
  ],
  technicalDetail: {
    title: 'Lazy-loaded pages and reusable case studies',
    description:
      'Angular Router loads page components on demand. A shared case-study component renders typed bilingual content, so adding a project can reuse the same layout and navigation. Vitest covers route navigation and preference changes.',
    label: 'Explore the Angular routes',
    url: 'https://github.com/jalveo926/portfolio-jalveo/blob/main/src/app/app.routes.ts',
  },
  spanish: {
    category: 'Desarrollo frontend',
    summary:
      'Portafolio bilingüe en Angular con un catálogo de proyectos, casos de estudio técnicos y una preferencia de tema que se conserva entre visitas.',
    problem:
      'Una lista de repositorios indica dónde está el código. Construí este sitio para que puedas entender qué hace cada proyecto, encontrar detalles técnicos y abrir su código desde la misma página.',
    workflow: [
      {
        title: 'Explora el catálogo',
        description: 'Consulta los resúmenes y las tecnologías, y abre un caso de estudio o visita GitHub directamente.',
      },
      {
        title: 'Lee un caso de estudio',
        description: 'Conoce el problema, cómo funciona el proyecto y una decisión técnica respaldada por un enlace al código. Desde el caso puedes pasar a otro proyecto.',
      },
      {
        title: 'Elige el idioma y el tema',
        description: 'Alterna entre inglés y español y elige el modo claro u oscuro. El navegador guarda tus preferencias para la próxima visita.',
      },
    ],
    technicalDetail: {
      title: 'Carga bajo demanda y casos de estudio reutilizables',
      description:
        'Angular Router carga los componentes cuando se abren sus páginas. Un componente común muestra contenido bilingüe tipado, así cada proyecto puede reutilizar el diseño y la navegación. Vitest verifica las rutas y los cambios de preferencias.',
      label: 'Ver las rutas de Angular',
    },
  },
};

export const featuredProjects = [walletHub, checkIn];
export const caseStudies = [...featuredProjects, aquaSenseProject, portfolioProject];

export const additionalProjects: readonly Project[] = [
  {
    name: 'Weather API',
    category: 'Backend integration',
    summary:
      'A REST API for current conditions and forecasts that fetches Visual Crossing data and caches repeated requests in Redis.',
    stack: ['Java', 'Spring Boot', 'Redis'],
    source: 'https://github.com/jalveo926/Weather-API',
    spanish: {
      category: 'Integración de servicios',
      summary: 'API REST que obtiene las condiciones actuales y los pronósticos de Visual Crossing y almacena respuestas en Redis para atender solicitudes repetidas.',
    },
  },
  {
    name: '.NET Authentication Starter',
    category: 'Backend starter',
    summary:
      'A reusable ASP.NET Core backend for registration, login, and JWT-protected endpoints.',
    stack: ['C#', 'ASP.NET Core', 'Entity Framework Core', 'MySQL'],
    source: 'https://github.com/jalveo926/dotnet-auth-starter',
    spanish: {
      category: 'Base para aplicaciones backend',
      summary: 'Backend reutilizable en ASP.NET Core para registro, inicio de sesión y endpoints protegidos con JWT.',
    },
  },
];
