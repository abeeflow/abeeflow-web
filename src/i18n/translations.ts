// Textos del sitio en español (es) y en inglés (en).
// Las cifras usan un espacio que no se corta (U+00A0) entre el número y
// su unidad o entre los miles: así "15 000" o "99,7 %" no se parten en
// dos líneas.
export const translations = {
  es: {
    nav: {
      inicio: 'Inicio',
      servicios: 'Servicios',
      soluciones: 'Soluciones',
      casos: 'Casos de éxito',
      nosotros: 'Nosotros',
      faq: 'Preguntas frecuentes',
      contacto: 'Contacto',
      cta: 'Solicita una asesoría gratuita',
      skip: 'Saltar al contenido',
      home: 'Abeeflow, ir al inicio',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      aria: 'Navegación principal',
      mobileAria: 'Navegación móvil',
      toLight: 'Activar modo claro',
      toDark: 'Activar modo oscuro'
    },
    // Hero de la versión anterior del inicio (/backup). El verbo cambia
    // cada pocos segundos: cada uno forma una frase completa con el resto.
    hero: {
      words: ['Automatizamos', 'Optimizamos', 'Simplificamos', 'Digitalizamos'],
      title: 'los procesos repetitivos de tu empresa.',
      highlight: 'Código propio, sin licencias RPA comerciales.',
      description: 'Dedica más tiempo a hacer crecer tu negocio. Nosotros automatizamos tus procesos mediante soluciones tecnológicas a medida.',
      cta: 'Solicita una asesoría gratuita',
      whatsapp: 'Contáctanos por WhatsApp',
      cells: {
        nw: 'DATOS',
        ne: 'MENSAJES',
        w: 'VENTAS',
        e: 'AGENDA',
        sw: 'ACCIÓN',
        se: 'EQUIPO',
        center: 'ABEEFLOW'
      }
    },
    metrics: {
      aria: 'Indicadores empresariales',
      items: [
        { prefix: '', value: 'USD 0', label: 'En licencias RPA comerciales', mark: '*' },
        { prefix: '', value: '12', label: 'Automatizaciones migradas a código propio', mark: '' },
        { prefix: 'Más de', value: '15 000', label: 'Horas de trabajo ahorradas al año', mark: '' },
        { prefix: 'Menos de', value: '24 horas', label: 'Tiempo de respuesta de soporte', mark: '' }
      ],
      footnote: '*Aplicable a las automatizaciones implementadas sin licencias comerciales de automatización robótica de procesos (RPA). Otros costos tecnológicos pueden variar según el proyecto.'
    },
    clients: {
      title: 'Empresas que confían en nuestra tecnología',
      subtitle: 'Desarrollamos soluciones para empresas de diferentes sectores, adaptándonos a sus necesidades operativas y tecnológicas.'
    },
    featured: {
      kicker: 'Resultados que generan valor',
      title: 'Automatización de conciliaciones bancarias',
      desc: 'Transformamos un proceso financiero manual en una solución automatizada, reduciendo los tiempos de ejecución y los costos asociados al licenciamiento.',
      before: { label: 'Tiempo del proceso manual', value: '8 horas' },
      after: { label: 'Tiempo del proceso automatizado', value: '30 minutos' },
      // 30 minutos de 8 horas es el 6,25 % del tiempo: 93,75 % menos.
      stats: [
        { value: '93,75 %', label: 'de reducción en el tiempo de ejecución' },
        { value: '99,7 %', label: 'de precisión en la detección de errores' }
      ]
    },
    services: {
      title: 'Soluciones tecnológicas para impulsar tu negocio',
      subtitle: 'Desarrollamos e implementamos soluciones que ayudan a tu empresa a optimizar sus operaciones, integrar información y afrontar nuevos desafíos tecnológicos.',
      main: {
        tag: 'Automatización e inteligencia artificial',
        title: 'Automatización inteligente de procesos',
        desc: 'Automatizamos las actividades repetitivas de tu empresa para que tu equipo dedique más tiempo a las actividades que generan valor. Combinamos la automatización robótica de procesos (RPA) con inteligencia artificial (IA) para resolver diferentes necesidades operativas.',
        benefits: [
          { title: 'Optimización de procesos repetitivos', desc: 'Automatizamos conciliaciones bancarias, reportes, registros, cargas de datos y validaciones que actualmente requieren intervención manual.' },
          { title: 'Procesamiento inteligente de documentos y consultas', desc: 'Implementamos soluciones que procesan documentos, interpretan información y responden consultas, derivando a un especialista los casos que requieren atención humana.' },
          { title: 'Modernización de automatizaciones', desc: 'Cuando resulta técnicamente viable, migramos tus automatizaciones a código propio para reducir la dependencia de plataformas comerciales y optimizar los costos de licenciamiento.' }
        ],
        cta: 'Descubre qué puedes automatizar'
      },
      alsoTitle: 'Más soluciones para el crecimiento de tu empresa',
      items: [
        {
          title: 'Desarrollo de software a medida',
          desc: 'Creamos sistemas empresariales personalizados, diseñados para adaptarse a tus procesos y acompañar el crecimiento de tu negocio.',
          features: [
            'Sistemas de gestión adaptados a diferentes sectores.',
            'Plataformas empresariales escalables.',
            'Aplicaciones web y paneles de administración.',
            'Integraciones con sistemas existentes.',
            'Plataformas que permiten gestionar múltiples empresas desde un mismo sistema.'
          ],
          note: 'Desarrollamos plataformas de software como servicio (SaaS), accesibles desde el navegador y sin necesidad de instalaciones locales.',
          cta: 'Conoce nuestras soluciones de software'
        },
        {
          title: 'Migración de datos y digitalización',
          desc: 'Transformamos tu información física y digital en datos organizados, accesibles y seguros, facilitando su gestión y aprovechamiento.',
          features: [
            'Diseño y migración de bases de datos.',
            'Digitalización y gestión documental.',
            'Centralización de información en la nube.',
            'Integración de datos entre diferentes sistemas.',
            'Organización y disponibilidad de la información.'
          ],
          note: '',
          cta: 'Digitaliza tu negocio'
        },
        {
          title: 'Consultoría y acompañamiento tecnológico',
          desc: 'Te acompañamos en la identificación e implementación de oportunidades de mejora tecnológica, alineando cada solución con los objetivos de tu empresa.',
          features: [
            'Evaluación de procesos y necesidades empresariales.',
            'Identificación de oportunidades de automatización.',
            'Definición de indicadores clave de desempeño (KPI).',
            'Planificación de mejoras tecnológicas.',
            'Paneles de seguimiento, reportes y alertas.'
          ],
          note: '',
          cta: 'Solicita una asesoría'
        },
        {
          title: 'Diseño y desarrollo de sitios web',
          desc: 'Creamos sitios web profesionales que fortalecen tu marca, mejoran tu presencia digital y facilitan la conexión con tus clientes.',
          features: [
            'Sitios web corporativos.',
            'Páginas comerciales.',
            'Diseño adaptable a diferentes dispositivos.',
            'Optimización para motores de búsqueda.',
            'Rendimiento y experiencia de usuario.'
          ],
          note: '',
          cta: 'Impulsa tu presencia digital'
        }
      ],
      portfolio: 'Conoce nuestro portafolio'
    },
    product: {
      kicker: 'Tecnología desarrollada por Abeeflow',
      title: 'VetSuite',
      subtitle: 'Gestión veterinaria desde una sola plataforma',
      desc: 'Gestiona las citas, historias clínicas, ventas e inventarios de tu clínica veterinaria desde una plataforma diseñada para simplificar tus operaciones, mejorar la gestión clínica y facilitar la atención de tus pacientes.',
      demoNote: 'Explora sus funcionalidades mediante una demostración interactiva.',
      demo: 'Prueba VetSuite',
      more: 'Conoce sus funcionalidades',
      profilesTitle: 'Perfiles del sistema',
      profiles: [
        { role: 'Administrador', desc: 'Gestiona las operaciones de tu clínica, supervisa las ventas, controla el inventario y consulta indicadores de gestión.' },
        { role: 'Veterinario', desc: 'Administra las consultas, historias clínicas, vacunas, tratamientos y recetas de tus pacientes.' },
        { role: 'Recepción', desc: 'Organiza las citas, la sala de espera, las cotizaciones y los cobros.' },
        { role: 'Almacén', desc: 'Gestiona las existencias, los lotes, el kárdex y las órdenes de compra.' }
      ]
    },
    pages: {
      back: 'Volver al inicio',
      vetsuite: {
        title: 'VetSuite',
        subtitle: 'Gestiona las citas, historias clínicas, ventas e inventarios de tu clínica veterinaria desde una plataforma diseñada para simplificar tus operaciones, mejorar la gestión clínica y facilitar la atención de tus pacientes. Explora sus funcionalidades mediante una demostración interactiva.',
        featuresTitle: 'Funcionalidades',
        features: [
          { title: 'Agenda y citas', description: 'Organiza las citas, la sala de espera y la agenda diaria de cada veterinario.' },
          { title: 'Historias clínicas', description: 'Registra consultas, vacunas, recetas y cirugías en el historial de cada paciente.' },
          { title: 'Ventas y cobros', description: 'Emite cotizaciones, registra ventas y gestiona los cobros desde recepción.' },
          { title: 'Inventarios y abastecimiento', description: 'Controla las existencias por almacén, los lotes, el kárdex y las órdenes de compra.' },
          { title: 'Administración de la clínica', description: 'Administra las operaciones de tu clínica desde un solo lugar, con reportes y configuración para el administrador.' }
        ],
        cta: 'Prueba VetSuite',
        metaTitle: 'VetSuite | Sistema de gestión para clínicas veterinarias | Abeeflow',
        metaDescription: 'Gestiona las citas, historias clínicas, ventas e inventarios de tu clínica veterinaria desde una sola plataforma. Prueba la demostración de VetSuite.'
      },
      dev: {
        title: 'Desarrollo de software a medida y sitios web',
        subtitle: 'Sistemas empresariales, plataformas de software como servicio (SaaS) y sitios web profesionales que hemos desarrollado para nuestros clientes.',
        cta: 'Solicita una asesoría gratuita',
        kicker: 'Portafolio de proyectos',
        groups: {
          software: {
            title: 'Software a medida',
            desc: 'Sistemas empresariales y plataformas desarrollados según los procesos de cada cliente.',
            productCategory: 'Producto propio',
            productDesc: 'Plataforma de gestión para clínicas veterinarias desarrollada por Abeeflow: citas, historias clínicas, ventas e inventarios.',
            productLink: 'Conoce VetSuite'
          },
          web: {
            title: 'Diseño y desarrollo de sitios web',
            desc: 'Sitios web profesionales que fortalecen la presencia digital de empresas e instituciones.'
          },
          automation: {
            title: 'Automatización e inteligencia artificial',
            desc: 'Los proyectos de automatización de procesos e inteligencia artificial se presentan en los casos de éxito del inicio.',
            link: 'Ver casos de éxito'
          }
        },
        metaTitle: 'Desarrollo de software a medida y sitios web | Abeeflow',
        metaDescription: 'Desarrollo de sistemas empresariales, plataformas de software como servicio (SaaS) y sitios web profesionales en Perú. Conoce nuestro portafolio.'
      }
    },
    projects: {
      visitSite: 'Visitar sitio',
      items: [
        { category: 'Software a medida', name: 'Sistema de gestión de flotas', description: 'Control de vehículos, rutas, mantenimientos, conductores y reportes operativos, desarrollado a medida para el cliente.' },
        { category: 'Desarrollo web', name: 'LOZARQ Estudio', description: 'Sitio web profesional para un estudio de arquitectura y diseño interior, con su portafolio de proyectos y servicios.' },
        { category: 'Desarrollo web', name: 'Guardería Jardín San José', description: 'Sitio web institucional para una guardería bilingüe, con sus programas, eventos e información para padres.' }
      ]
    },
    process: {
      kicker: 'Nuestro proceso',
      title: 'Así trabajamos contigo',
      subtitle: 'Te acompañamos desde la identificación de tus necesidades hasta la implementación y operación de la solución tecnológica.',
      steps: [
        { number: '01', title: 'Evaluación de necesidades', description: 'Conocemos los procesos de tu empresa, identificamos oportunidades de mejora y evaluamos cómo la tecnología puede optimizar tus operaciones.' },
        { number: '02', title: 'Implementación piloto', description: 'Cuando el proyecto lo permite, realizamos una implementación piloto con un alcance, plazo y costo definidos. Así puedes evaluar los resultados antes de ampliar la solución.' },
        { number: '03', title: 'Implementación y acompañamiento', description: 'Implementamos la solución en los procesos acordados y brindamos acompañamiento técnico, monitoreo y mantenimiento según las condiciones del servicio contratado.' }
      ],
      cta: 'Inicia tu transformación digital'
    },
    cases: {
      title: 'Tecnología aplicada a desafíos empresariales reales',
      subtitle: 'Descubre cómo nuestras soluciones tecnológicas permiten optimizar procesos, reducir la carga operativa y mejorar la gestión de diferentes áreas empresariales.',
      benefitsLabel: 'Beneficios',
      showAll: 'Ver los 8 casos',
      showLess: 'Ver menos',
      items: [
        {
          name: 'RecruitAI Systems',
          category: 'Gestión del talento',
          who: 'Cliente: RecruitAI Systems',
          title: 'Evaluación de candidatos asistida por inteligencia artificial',
          desc: 'Solución de videoentrevistas asistidas por inteligencia artificial que facilita el análisis de respuestas y la organización de información relevante para los procesos de selección de personal.',
          benefits: ['Optimización del tiempo dedicado a las entrevistas.', 'Estandarización de criterios de evaluación.', 'Organización de la información de los candidatos.', 'Apoyo al proceso de evaluación humana.']
        },
        {
          name: 'SocialSense Analytics',
          category: 'Marketing inteligente',
          who: 'Sector: Marketing',
          title: 'Inteligencia artificial aplicada al marketing digital',
          desc: 'Solución que analiza información de redes sociales, identifica tendencias y genera propuestas de contenido basadas en los intereses y conversaciones de la audiencia.',
          benefits: ['Identificación de tendencias y percepciones.', 'Generación de ideas y textos publicitarios.', 'Contenido orientado a los intereses de la audiencia.', 'Paneles de seguimiento y análisis de resultados.']
        },
        {
          name: 'DataHub Integrator',
          category: 'Integración de datos',
          who: 'Sector: Integración de datos',
          title: 'Integración y gestión centralizada de datos',
          desc: 'Centralizamos información procedente de diferentes sistemas empresariales, servicios web, hojas de cálculo y archivos digitales en un único entorno de gestión.',
          benefits: ['Consolidación de información empresarial.', 'Reportes con actualización automatizada.', 'Acceso organizado según usuarios y áreas.', 'Reducción de errores asociados al registro manual.']
        },
        {
          name: 'SalesFlow AI',
          category: 'Automatización comercial',
          who: 'Cliente: SFA Inversiones',
          title: 'Automatización inteligente de ventas y atención al cliente',
          desc: 'Asistente virtual que facilita la atención de consultas, identifica oportunidades comerciales y acompaña a los clientes durante su proceso de compra.',
          benefits: ['Atención automatizada de consultas.', 'Identificación y priorización de clientes potenciales.', 'Integración con sistemas de gestión comercial y WhatsApp Business.', 'Derivación de consultas que requieren atención humana.']
        },
        {
          name: 'HR SmartWriter',
          category: 'Automatización de contenidos',
          who: 'Cliente: HRS Consulting',
          title: 'Creación automatizada de publicaciones de empleo',
          desc: 'Solución que genera publicaciones de empleo a partir de los requerimientos de cada puesto, facilitando su elaboración y distribución en plataformas de reclutamiento.',
          benefits: ['Optimización del tiempo de redacción.', 'Uniformidad del tono y estilo.', 'Publicaciones adaptadas a las necesidades de contratación.', 'Automatización de la distribución de ofertas de empleo.']
        },
        {
          name: 'CustomerCare AI',
          category: 'Experiencia del cliente',
          who: '',
          title: 'Seguimiento inteligente de la satisfacción del cliente',
          desc: 'Asistente virtual que recopila opiniones después de una compra o atención, organiza los comentarios recibidos e identifica oportunidades de mejora.',
          benefits: ['Retroalimentación estructurada.', 'Identificación de necesidades de los clientes.', 'Reducción de la carga operativa del equipo de soporte.', 'Seguimiento de oportunidades de mejora.']
        },
        {
          name: 'DocuManage Solutions',
          category: 'Gestión documental',
          who: 'Sector: Gestión documental',
          title: 'Digitalización y gestión inteligente de documentos',
          desc: 'Transformamos documentos físicos en información digital organizada y accesible mediante plataformas de gestión documental en la nube.',
          benefits: ['Acceso centralizado a los documentos.', 'Clasificación y búsqueda de información.', 'Copias de seguridad automatizadas.', 'Optimización de la gestión documental.']
        },
        {
          name: 'OpenStack Solutions',
          category: 'Modernización tecnológica',
          who: 'Sector: Finanzas',
          title: 'Modernización de automatizaciones y optimización de licencias',
          desc: 'Migramos automatizaciones desarrolladas en plataformas comerciales a soluciones de código propio o abierto, evaluando las dependencias y necesidades de cada proceso.',
          benefits: ['Optimización de costos de licenciamiento.', 'Mayor control sobre las automatizaciones.', 'Ejecución programada de procesos.', 'Menor dependencia de plataformas comerciales.']
        }
      ],
      closing: {
        title: 'Identifica nuevas oportunidades de ahorro y eficiencia en tu negocio',
        desc: 'Analicemos tus procesos y descubramos qué soluciones tecnológicas pueden ayudarte a mejorar tus operaciones.',
        cta: 'Solicita una asesoría gratuita'
      }
    },
    about: {
      title: 'Tecnología que transforma negocios',
      paragraphs: [
        'Somos una empresa especializada en automatización, inteligencia artificial y desarrollo de software, comprometida con la transformación digital de los negocios.',
        'Acompañamos a empresas de diferentes tamaños y sectores, desde emprendimientos y microempresas hasta grandes organizaciones, desarrollando soluciones adaptadas a sus necesidades operativas y objetivos empresariales.',
        'Diseñamos soluciones tecnológicas seguras, escalables y mantenibles, orientadas a optimizar recursos y acompañar el crecimiento de nuestros clientes mediante buenas prácticas de ingeniería de software.'
      ],
      // Texto alternativo de cada foto. El nombre y el cargo ya se leen al lado.
      photoAlt: 'Fotografía de {name}',
      teamTitle: 'Nuestro equipo',
      teamSubtitle: 'Profesionales especializados en tecnología, innovación y desarrollo de soluciones empresariales, comprometidos con generar valor en cada proyecto.',
      team: [
        { name: 'Maria Flores', role: 'Líder de Producto y Estrategia' },
        { name: 'Christiam Mendoza', role: 'Ingeniero de Software y Automatización' },
        { name: 'Esaú Pretell', role: 'Ingeniero de Automatización' }
      ]
    },
    faq: {
      title: 'Resolvemos tus dudas',
      subtitle: 'Conoce cómo nuestras soluciones tecnológicas pueden adaptarse a las necesidades de tu empresa.',
      items: [
        { q: '¿Abeeflow desarrolla soluciones para pequeños negocios?', a: 'Sí. Desarrollamos soluciones adaptadas a las necesidades de diferentes tipos de empresas, considerando sus procesos, objetivos y recursos disponibles.' },
        { q: '¿Qué procesos de mi empresa puedo automatizar?', a: 'Puedes automatizar actividades como la generación de reportes, conciliaciones, registros, procesamiento de documentos, validaciones y atención de consultas. Evaluamos cada proceso para determinar la alternativa más adecuada.' },
        { q: '¿Puedo automatizar procesos si actualmente trabajo con Excel?', a: 'Sí. Evaluamos tus hojas de cálculo y la forma en que gestionas tu información para identificar oportunidades de automatización, integración o desarrollo de sistemas personalizados.' },
        { q: '¿Necesito reemplazar los sistemas que utiliza mi empresa?', a: 'No necesariamente. Diseñamos soluciones que pueden integrarse con tus herramientas actuales, previa evaluación de sus características técnicas.' },
        { q: '¿Necesito tener conocimientos de tecnología?', a: 'No. Te acompañamos durante la evaluación, implementación y puesta en funcionamiento de la solución, utilizando un lenguaje claro y comprensible.' },
        { q: '¿Puedo comenzar automatizando un solo proceso?', a: 'Sí. Podemos evaluar un proceso específico y definir una implementación inicial que permita validar sus beneficios antes de ampliar el alcance.' },
        { q: '¿Cuánto cuesta implementar una solución tecnológica?', a: 'El costo depende de las características, complejidad y alcance del proyecto. Realizamos una evaluación inicial para determinar la solución adecuada y elaborar una propuesta personalizada.' },
        { q: '¿Qué sucede si mi empresa ya cuenta con robots de software?', a: 'Evaluamos tus automatizaciones existentes para identificar alternativas que permitan optimizar su funcionamiento y reducir la dependencia de plataformas comerciales.' },
        { q: '¿Cuánto tiempo toma implementar una solución tecnológica?', a: 'El plazo depende de la complejidad y el alcance del proyecto. Antes de iniciar, establecemos las actividades y los tiempos correspondientes.' },
        { q: '¿Mi empresa será propietaria del código fuente?', a: 'La entrega del código fuente, la documentación y los derechos de uso se establecen según las características del proyecto y las condiciones contractuales acordadas.' },
        { q: '¿Cómo protegen la información de mi empresa?', a: 'Definimos medidas de protección de la información según las características y necesidades de cada proyecto, considerando buenas prácticas de seguridad y control de accesos.' },
        { q: '¿Qué sucede después de implementar la solución?', a: 'Podemos brindar acompañamiento técnico, soporte, monitoreo y mantenimiento según las condiciones del servicio contratado.' },
        { q: '¿Trabajan únicamente en Perú?', a: 'Brindamos soluciones tecnológicas desde Perú y podemos atender proyectos de forma remota, según las necesidades y características de cada empresa.' }
      ]
    },
    contact: {
      kicker: 'Hablemos de tu proyecto',
      title: 'Impulsemos juntos tu negocio',
      subtitle: 'Cuéntanos qué necesita tu empresa. Juntos identificaremos las soluciones tecnológicas que pueden ayudarte a optimizar tus procesos y alcanzar tus objetivos.',
      complement: 'Agenda una reunión gratuita de 30 minutos, sin compromiso.',
      featuresLabel: 'Información de la reunión',
      features: ['Duración: 30 minutos', 'Modalidad: Google Meet', 'Sin compromiso comercial'],
      bookBtn: 'Solicita una asesoría gratuita',
      whatsapp: 'Contáctanos por WhatsApp',
      newTab: '(se abre en una pestaña nueva)'
    },
    footer: {
      brandDesc: 'Soluciones tecnológicas que simplifican procesos y generan valor para tu empresa.',
      servicios: 'Servicios',
      empresa: 'Empresa',
      contacto: 'Contacto',
      serviceLinks: [
        'Automatización de procesos',
        'Inteligencia artificial',
        'Desarrollo de software',
        'Migración de datos',
        'Consultoría tecnológica',
        'Desarrollo web'
      ],
      companyLinks: [
        'Sobre nosotros',
        'Nuestro equipo',
        'Casos de éxito',
        'Metodología de trabajo',
        'Contacto'
      ],
      // {year} se reemplaza por el año actual.
      copyright: '© {year} Abeeflow. Todos los derechos reservados.',
      tagline: 'Hecho con miel y código en Lima, Perú.',
      privacy: 'Política de privacidad'
    },
    chatWidget: {
      aria: 'Conversación con Abeeflow',
      ariaButton: 'Abrir el chat de Abeeflow',
      dismiss: 'Cerrar chat',
      status: 'En línea',
      welcome: '¡Hola! Soy el asistente virtual de Abeeflow. ¿Te ayudo a identificar qué tareas repetitivas puedes automatizar en tu negocio?',
      mypeWelcome: '¡Hola! Cuéntame qué tarea te quita más tiempo hoy (WhatsApp, cotizaciones, cuentas o documentos) y veamos cómo simplificarla.',
      placeholder: 'Escribe tu mensaje...',
      send: 'Enviar mensaje',
      cta: 'Continúa por WhatsApp',
      toWhatsapp: 'Hablar con un asesor por WhatsApp',
      errorGeneric: 'No pude responder. Escríbenos por WhatsApp y te atenderemos.',
      // Formulario de contacto dentro del chat (llega por correo al equipo).
      lead: {
        title: 'Déjanos tus datos y te contactaremos en breve',
        name: 'Nombre y apellido',
        company: 'Nombre de la empresa (opcional)',
        contact: 'Correo electrónico o WhatsApp',
        need: 'Cuéntanos sobre tu proyecto (opcional)',
        privacy: 'Usaremos estos datos solo para responder tu consulta.',
        privacyLink: 'Política de privacidad',
        send: 'Enviar consulta',
        sending: 'Enviando…',
        invalidName: 'Escribe tu nombre y apellido.',
        invalidContact: 'Escribe un correo electrónico o un número de WhatsApp.',
        error: 'No se pudo enviar. Escríbenos por WhatsApp y te atenderemos.',
        thanks: 'Gracias por contactarnos, {name}. Hemos recibido tu consulta y nuestro equipo se pondrá en comunicación contigo.',
        pickTime: 'Elegir horario ahora'
      },
      quickOptions: [
        { label: 'Automatizar mi negocio', prompt: '¿Qué procesos suelen automatizar y por dónde empiezo?' },
        { label: 'Ventas y WhatsApp', prompt: 'Quiero responder más rápido por WhatsApp, enviar cotizaciones y no perder ventas.' },
        { label: 'Casos de éxito', prompt: '¿Pueden contarme un caso de éxito reciente?' },
        // Este abre el formulario al instante, sin esperar al asistente.
        { label: 'Hablar con un asesor', prompt: 'Quiero hablar con un asesor.', advisor: true }
      ],
      mypeQuickOptions: [
        { label: 'Atender WhatsApp y vender', prompt: 'Quiero responder más rápido por WhatsApp y no perder clientes.' },
        { label: 'Preparar cotizaciones más rápido', prompt: 'Pierdo mucho tiempo preparando cotizaciones de forma manual.' },
        { label: 'Ejemplos en otros negocios', prompt: 'Cuéntame ejemplos concretos de cómo ayudaron a otros negocios.' },
        { label: 'Hablar con un asesor', prompt: 'Quiero hablar con un asesor.', advisor: true }
      ],
      // Botón para pedir un asesor en cualquier momento de la conversación.
      advisor: {
        button: 'Hablar con un asesor',
        ask: 'Quiero hablar con un asesor.',
        reply: 'Perfecto. Déjanos tus datos y un especialista del equipo te contactará en breve. También puedes elegir un horario.'
      }
    },
    simpleHome: {
      // Título y descripción del inicio (el título en español es el aprobado para SEO).
      metaTitle: 'Abeeflow | Automatización de procesos, IA y software a medida en Perú',
      metaDescription: 'Optimiza tu negocio con Abeeflow. Automatización de procesos, inteligencia artificial y desarrollo de software a medida en Perú. Solicita una asesoría gratuita.',
      hero: {
        kicker: 'Tecnología diseñada para tu negocio',
        lead: 'Simplificamos tus operaciones',
        rest: 'con tecnología inteligente.',
        description: 'Optimiza tus procesos, reduce costos operativos y mejora la productividad de tu empresa con soluciones de automatización, inteligencia artificial y desarrollo de software a medida.',
        complement: 'Desarrollamos tecnología que se adapta a tus necesidades y crece junto con tu negocio.',
        cta: 'Solicita una asesoría gratuita',
        secondary: 'Descubre nuestras soluciones',
        cells: {
          nw: 'CUENTAS',
          ne: 'MENSAJES',
          w: 'VENTAS',
          e: 'AGENDA',
          sw: 'PEDIDOS',
          se: 'CLIENTES'
        }
      },
      pains: {
        title: '¿Te suena familiar?',
        subtitle: 'Descubre cómo resolvemos las tareas cotidianas que consumen el tiempo de tu equipo.',
        now: 'Hoy',
        fix: 'Con Abeeflow',
        items: [
          {
            pain: 'Respondes las mismas preguntas por WhatsApp durante todo el día.',
            fix: 'Un asistente virtual responde consultas de forma automatizada, registra los datos del cliente y te notifica cuando identifica una oportunidad de venta.'
          },
          {
            pain: 'Revisar los pagos y conciliar tus movimientos bancarios te toma horas cada día.',
            fix: 'Los movimientos se concilian automáticamente y puedes identificar diferencias y operaciones pendientes de revisión. En uno de nuestros proyectos, el proceso pasó de 8 horas a 30 minutos al día.'
          },
          {
            pain: 'Copias manualmente información de WhatsApp o del correo electrónico a tus hojas de cálculo de Excel.',
            fix: 'Los datos se registran automáticamente en las hojas de cálculo o sistemas que ya utilizas, reduciendo los errores de digitación.'
          },
          {
            pain: 'Preparar cada cotización te quita tiempo y el cliente pierde interés mientras espera.',
            fix: 'Generamos cotizaciones con tus precios y condiciones comerciales, listas para enviar por WhatsApp o correo electrónico.'
          },
          {
            pain: 'Encontrar una factura, una boleta o un contrato antiguo te toma horas.',
            fix: 'Organizamos tus documentos en la nube para que puedas localizarlos y consultarlos rápidamente desde tu celular o computadora.'
          },
          {
            pain: 'Registras citas, pedidos o inventarios en cuadernos y hojas sueltas.',
            fix: 'Desarrollamos un sistema a medida con las funcionalidades que tu negocio necesita, para que puedas gestionar tus operaciones desde tu celular o computadora.'
          }
        ],
        note: '¿Hay otra tarea que consume tu tiempo? Cuéntanos cómo la realizas hoy y te diremos si se puede automatizar.',
        noteCta: 'Cuéntanos tu caso'
      },
      backupBadge: {
        tag: 'Respaldo',
        aria: 'Respaldo: volver a la página principal',
        text: 'Ir a la versión principal'
      }
    }
  },
  en: {
    nav: {
      inicio: 'Home',
      servicios: 'Services',
      soluciones: 'Solutions',
      casos: 'Success stories',
      nosotros: 'About us',
      faq: 'FAQ',
      contacto: 'Contact',
      cta: 'Request a free consultation',
      skip: 'Skip to content',
      home: 'Abeeflow, go to the home page',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      aria: 'Main navigation',
      mobileAria: 'Mobile navigation',
      toLight: 'Switch to light mode',
      toDark: 'Switch to dark mode'
    },
    hero: {
      words: ['We automate', 'We optimize', 'We simplify', 'We digitize'],
      title: 'your company’s repetitive processes.',
      highlight: 'Your own code, no commercial RPA licenses.',
      description: 'Spend more time growing your business. We automate your processes with custom technology solutions.',
      cta: 'Request a free consultation',
      whatsapp: 'Contact us on WhatsApp',
      cells: {
        nw: 'DATA',
        ne: 'MESSAGES',
        w: 'SALES',
        e: 'CALENDAR',
        sw: 'ACTION',
        se: 'TEAM',
        center: 'ABEEFLOW'
      }
    },
    metrics: {
      aria: 'Business indicators',
      items: [
        { prefix: '', value: 'USD 0', label: 'In commercial RPA licenses', mark: '*' },
        { prefix: '', value: '12', label: 'Automations migrated to proprietary code', mark: '' },
        { prefix: 'Over', value: '15,000', label: 'Work hours saved per year', mark: '' },
        { prefix: 'Under', value: '24 hours', label: 'Support response time', mark: '' }
      ],
      footnote: '*Applies to automations implemented without commercial robotic process automation (RPA) licenses. Other technology costs may vary by project.'
    },
    clients: {
      title: 'Companies that trust our technology',
      subtitle: 'We build solutions for companies across different industries, adapting to their operational and technology needs.'
    },
    featured: {
      kicker: 'Results that create value',
      title: 'Bank reconciliation automation',
      desc: 'We turned a manual financial process into an automated solution, reducing execution time and licensing costs.',
      before: { label: 'Manual process time', value: '8 hours' },
      after: { label: 'Automated process time', value: '30 minutes' },
      stats: [
        { value: '93.75%', label: 'reduction in execution time' },
        { value: '99.7%', label: 'accuracy in error detection' }
      ]
    },
    services: {
      title: 'Technology solutions to grow your business',
      subtitle: 'We build and implement solutions that help your company optimize its operations, integrate information, and take on new technology challenges.',
      main: {
        tag: 'Automation and artificial intelligence',
        title: 'Intelligent process automation',
        desc: 'We automate your company’s repetitive tasks so your team can spend more time on work that creates value. We combine robotic process automation (RPA) with artificial intelligence (AI) to meet different operational needs.',
        benefits: [
          { title: 'Repetitive process optimization', desc: 'We automate bank reconciliations, reports, records, data uploads, and validations that currently require manual work.' },
          { title: 'Intelligent document and inquiry processing', desc: 'We implement solutions that process documents, interpret information, and answer inquiries, referring cases that need human attention to a specialist.' },
          { title: 'Automation modernization', desc: 'When technically feasible, we migrate your automations to proprietary code to reduce dependence on commercial platforms and optimize licensing costs.' }
        ],
        cta: 'Find out what you can automate'
      },
      alsoTitle: 'More solutions to help your company grow',
      items: [
        {
          title: 'Custom software development',
          desc: 'We build custom business systems designed to fit your processes and support your company’s growth.',
          features: [
            'Management systems for different industries.',
            'Scalable business platforms.',
            'Web applications and admin panels.',
            'Integrations with existing systems.',
            'Platforms that enable multiple companies to be managed within a single system.'
          ],
          note: 'We develop Software as a Service (SaaS) platforms that are accessible through a web browser, without requiring local installations.',
          cta: 'Explore our software solutions'
        },
        {
          title: 'Data migration and digitization',
          desc: 'We turn your paper and digital information into organized, accessible, and secure data that is easier to manage and use.',
          features: [
            'Database design and migration.',
            'Digitization and document management.',
            'Centralized information in the cloud.',
            'Data integration between systems.',
            'Organized, available information.'
          ],
          note: '',
          cta: 'Digitize your business'
        },
        {
          title: 'Technology consulting and support',
          desc: 'We help you identify and implement technology improvements, aligning each solution with your company’s goals.',
          features: [
            'Assessment of processes and business needs.',
            'Identification of automation opportunities.',
            'Definition of key performance indicators (KPIs).',
            'Technology improvement planning.',
            'Tracking dashboards, reports, and alerts.'
          ],
          note: '',
          cta: 'Request a consultation'
        },
        {
          title: 'Website design and development',
          desc: 'We create professional websites that strengthen your brand, improve your online presence, and help you connect with your customers.',
          features: [
            'Corporate websites.',
            'Landing pages.',
            'Responsive design for every device.',
            'Search engine optimization.',
            'Performance and user experience.'
          ],
          note: '',
          cta: 'Boost your online presence'
        }
      ],
      portfolio: 'See our portfolio'
    },
    product: {
      kicker: 'Technology built by Abeeflow',
      title: 'VetSuite',
      subtitle: 'Veterinary management from a single platform',
      desc: "Manage your veterinary clinic's appointments, medical records, sales, and inventory from a single platform designed to simplify your operations, improve clinical management, and facilitate patient care.",
      demoNote: 'Explore its features with an interactive demo.',
      demo: 'Try VetSuite',
      more: 'See its features',
      profilesTitle: 'System profiles',
      profiles: [
        { role: 'Administrator', desc: 'Manages the clinic’s operations, oversees sales, controls inventory, and reviews management indicators.' },
        { role: 'Veterinarian', desc: 'Manages consultations, medical records, vaccines, treatments, and prescriptions for your patients.' },
        { role: 'Front desk', desc: 'Organizes appointments, the waiting room, quotes, and payments.' },
        { role: 'Warehouse', desc: 'Manages stock, batches, the inventory ledger (kardex), and purchase orders.' }
      ]
    },
    pages: {
      back: 'Back to home',
      vetsuite: {
        title: 'VetSuite',
        subtitle: "Manage your veterinary clinic's appointments, medical records, sales, and inventory from a single platform designed to simplify your operations, improve clinical management, and facilitate patient care. Explore its features with an interactive demo.",
        featuresTitle: 'Features',
        features: [
          { title: 'Schedule and appointments', description: 'Organize appointments, the waiting room, and each veterinarian’s daily schedule.' },
          { title: 'Medical records', description: 'Record consultations, vaccines, prescriptions, and surgeries in each patient’s history.' },
          { title: 'Sales and payments', description: 'Issue quotes, record sales, and manage payments from the front desk.' },
          { title: 'Inventory and purchasing', description: 'Track stock by warehouse, batches, the inventory ledger (kardex), and purchase orders.' },
          { title: 'Clinic management', description: 'Run your clinic’s operations from one place, with reports and settings for the administrator.' }
        ],
        cta: 'Try VetSuite',
        metaTitle: 'VetSuite | Veterinary clinic management system | Abeeflow',
        metaDescription: 'Manage your veterinary clinic’s appointments, medical records, sales, and inventory from a single platform. Try the VetSuite demo.'
      },
      dev: {
        title: 'Custom software and website development',
        subtitle: 'Business systems, software as a service (SaaS) platforms, and professional websites we have built for our clients.',
        cta: 'Request a free consultation',
        kicker: 'Project portfolio',
        groups: {
          software: {
            title: 'Custom software',
            desc: 'Business systems and platforms built around each client’s processes.',
            productCategory: 'Own product',
            productDesc: 'A management platform for veterinary clinics built by Abeeflow: appointments, medical records, sales, and inventory.',
            productLink: 'Learn about VetSuite'
          },
          web: {
            title: 'Website design and development',
            desc: 'Professional websites that strengthen the online presence of companies and institutions.'
          },
          automation: {
            title: 'Automation and artificial intelligence',
            desc: 'Our process automation and artificial intelligence projects are featured in the success stories on the home page.',
            link: 'See success stories'
          }
        },
        metaTitle: 'Custom software and website development | Abeeflow',
        metaDescription: 'Business systems, software as a service (SaaS) platforms, and professional websites built in Peru. See our portfolio.'
      }
    },
    projects: {
      visitSite: 'Visit site',
      items: [
        { category: 'Custom software', name: 'Fleet management system', description: 'Vehicle, route, maintenance, driver, and operational report management, custom-built for the client.' },
        { category: 'Web development', name: 'LOZARQ Estudio', description: 'Professional website for an architecture and interior design studio, with its project portfolio and services.' },
        { category: 'Web development', name: 'Jardín San José Daycare', description: 'Institutional website for a bilingual daycare, with its programs, events, and information for parents.' }
      ]
    },
    process: {
      kicker: 'Our process',
      title: 'How we work with you',
      subtitle: 'We support you from identifying your needs to implementing and running the technology solution.',
      steps: [
        { number: '01', title: 'Needs assessment', description: 'We learn about your company’s processes, identify improvement opportunities, and assess how technology can optimize your operations.' },
        { number: '02', title: 'Pilot implementation', description: 'When the project allows, we carry out a pilot implementation with a defined scope, timeline, and cost. This allows you to evaluate the results before expanding the solution.' },
        { number: '03', title: 'Implementation and support', description: 'We implement the solution across the agreed processes and provide technical support, monitoring, and maintenance according to the contracted service terms.' }
      ],
      cta: 'Start your digital transformation'
    },
    cases: {
      title: 'Technology applied to real business challenges',
      subtitle: 'See how our technology solutions help optimize processes, reduce workload, and improve management across different business areas.',
      benefitsLabel: 'Benefits',
      showAll: 'See all 8 stories',
      showLess: 'Show less',
      items: [
        {
          name: 'RecruitAI Systems',
          category: 'Talent management',
          who: 'Client: RecruitAI Systems',
          title: 'AI-assisted candidate assessment',
          desc: 'An AI-assisted video interview solution that makes it easier to analyze answers and organize relevant information for hiring processes.',
          benefits: ['Less time spent on interviews.', 'Standardized evaluation criteria.', 'Organized candidate information.', 'Support for human evaluation.']
        },
        {
          name: 'SocialSense Analytics',
          category: 'Smart marketing',
          who: 'Industry: Marketing',
          title: 'Artificial intelligence for digital marketing',
          desc: 'A solution that analyzes social media information, identifies trends, and suggests content based on the audience’s interests and conversations.',
          benefits: ['Trend and perception identification.', 'Ideas and ad copy generation.', 'Content focused on the audience’s interests.', 'Tracking dashboards and results analysis.']
        },
        {
          name: 'DataHub Integrator',
          category: 'Data integration',
          who: 'Industry: Data integration',
          title: 'Integrated, centralized data management',
          desc: 'We centralize information from different business systems, web services, spreadsheets, and digital files in a single management environment.',
          benefits: ['Consolidated business information.', 'Automatically updated reports.', 'Organized access by user and department.', 'Fewer errors from manual data entry.']
        },
        {
          name: 'SalesFlow AI',
          category: 'Sales automation',
          who: 'Client: SFA Inversiones',
          title: 'Intelligent sales and customer service automation',
          desc: 'A virtual assistant that handles inquiries, identifies sales opportunities, and guides customers through their purchase.',
          benefits: ['Automated inquiry handling.', 'Prospect identification and prioritization.', 'Integration with sales management systems and WhatsApp Business.', 'Referral of inquiries that need human attention.']
        },
        {
          name: 'HR SmartWriter',
          category: 'Content automation',
          who: 'Client: HRS Consulting',
          title: 'Automated job posting creation',
          desc: 'A solution that writes job postings from each position’s requirements and makes them easier to prepare and distribute on recruiting platforms.',
          benefits: ['Less time spent writing.', 'Consistent tone and style.', 'Postings tailored to hiring needs.', 'Automated distribution of job offers.']
        },
        {
          name: 'CustomerCare AI',
          category: 'Customer experience',
          who: '',
          title: 'Intelligent customer satisfaction tracking',
          desc: 'A virtual assistant that collects feedback after a purchase or service, organizes the comments received, and identifies improvement opportunities.',
          benefits: ['Structured feedback.', 'Identification of customer needs.', 'Less workload for the support team.', 'Tracking of improvement opportunities.']
        },
        {
          name: 'DocuManage Solutions',
          category: 'Document management',
          who: 'Industry: Document management',
          title: 'Intelligent document digitization and management',
          desc: 'We turn paper documents into organized, accessible digital information with cloud document management platforms.',
          benefits: ['Centralized access to documents.', 'Information classification and search.', 'Automated backups.', 'More efficient document management.']
        },
        {
          name: 'OpenStack Solutions',
          category: 'Technology modernization',
          who: 'Industry: Finance',
          title: 'Automation modernization and license optimization',
          desc: 'We migrate automations built on commercial platforms to proprietary or open source code, assessing the dependencies and needs of each process.',
          benefits: ['Optimized licensing costs.', 'More control over your automations.', 'Scheduled process execution.', 'Less dependence on commercial platforms.']
        }
      ],
      closing: {
        title: 'Find new ways to save and work more efficiently',
        desc: 'Let’s review your processes and find out which technology solutions can help you improve your operations.',
        cta: 'Request a free consultation'
      }
    },
    about: {
      title: 'Technology that transforms businesses',
      paragraphs: [
        'We are a company specialized in automation, artificial intelligence, and software development, committed to the digital transformation of businesses.',
        'We work with companies of different sizes and industries, from startups and micro-businesses to large organizations, building solutions tailored to their operational needs and business goals.',
        "We design secure, scalable, and maintainable technology solutions focused on optimizing resources and supporting our clients' growth through software engineering best practices."
      ],
      photoAlt: 'Photo of {name}',
      teamTitle: 'Our team',
      teamSubtitle: 'Professionals specialized in technology, innovation, and business solution development, committed to creating value in every project.',
      team: [
        { name: 'Maria Flores', role: 'Product and Strategy Lead' },
        { name: 'Christiam Mendoza', role: 'Software and Automation Engineer' },
        { name: 'Esaú Pretell', role: 'Automation Engineer' }
      ]
    },
    faq: {
      title: 'We answer your questions',
      subtitle: 'Learn how our technology solutions can adapt to your company’s needs.',
      items: [
        { q: 'Does Abeeflow build solutions for small businesses?', a: 'Yes. We build solutions tailored to the needs of different types of companies, taking into account their processes, goals, and available resources.' },
        { q: 'Which of my company’s processes can I automate?', a: 'You can automate tasks such as report generation, reconciliations, records, document processing, validations, and answering inquiries. We assess each process to find the best option.' },
        { q: 'Can I automate processes if I currently work with Excel?', a: 'Yes. We review your spreadsheets and how you manage your information to identify opportunities for automation, integration, or custom systems.' },
        { q: 'Do I need to replace the systems my company uses?', a: 'Not necessarily. We design solutions that can integrate with your current tools, after assessing their technical characteristics.' },
        { q: 'Do I need technical knowledge?', a: 'No. We support you through the assessment, implementation, and launch of the solution, using clear and simple language.' },
        { q: 'Can I start by automating a single process?', a: 'Yes. We can assess a specific process and define an initial implementation to validate its benefits before expanding the scope.' },
        { q: 'How much does it cost to implement a technology solution?', a: 'The cost depends on the project’s characteristics, complexity, and scope. We carry out an initial assessment to define the right solution and prepare a tailored proposal.' },
        { q: 'What if my company already has software robots?', a: 'We assess your existing automations to identify options that optimize how they work and reduce dependence on commercial platforms.' },
        { q: 'How long does it take to implement a technology solution?', a: 'The timeline depends on the project’s complexity and scope. Before we start, we set out the activities and their timelines.' },
        { q: 'Will my company own the source code?', a: 'Delivery of the source code, documentation, and usage rights is defined according to the project’s characteristics and the agreed contract terms.' },
        { q: 'How do you protect my company’s information?', a: 'We define information protection measures according to each project’s characteristics and needs, following good security and access control practices.' },
        { q: 'What happens after the solution is implemented?', a: 'We can provide technical support, help desk, monitoring, and maintenance under the terms of the contracted service.' },
        { q: 'Do you only work in Peru?', a: 'We deliver technology solutions from Peru and can handle projects remotely, depending on each company’s needs and characteristics.' }
      ]
    },
    contact: {
      kicker: 'Let’s talk about your project',
      title: 'Let’s grow your business together',
      subtitle: 'Tell us what your business needs. Together, we will identify technology solutions that can help you optimize your processes and achieve your business goals.',
      complement: 'Book a free 30-minute meeting, with no commitment.',
      featuresLabel: 'Meeting details',
      features: ['Length: 30 minutes', 'Format: Google Meet', 'No sales commitment'],
      bookBtn: 'Request a free consultation',
      whatsapp: 'Contact us on WhatsApp',
      newTab: '(opens in a new tab)'
    },
    footer: {
      brandDesc: 'Technology solutions that simplify processes and create value for your company.',
      servicios: 'Services',
      empresa: 'Company',
      contacto: 'Contact',
      serviceLinks: [
        'Process automation',
        'Artificial intelligence',
        'Software development',
        'Data migration',
        'Technology consulting',
        'Web development'
      ],
      companyLinks: [
        'About us',
        'Our team',
        'Success stories',
        'How we work',
        'Contact'
      ],
      copyright: '© {year} Abeeflow. All rights reserved.',
      tagline: 'Made with honey and code in Lima, Peru.',
      privacy: 'Privacy policy'
    },
    chatWidget: {
      aria: 'Conversation with Abeeflow',
      ariaButton: 'Open the Abeeflow chat',
      dismiss: 'Close chat',
      status: 'Online',
      welcome: 'Hi! I’m Abeeflow’s virtual assistant. Can I help you find which repetitive tasks you could automate in your business?',
      mypeWelcome: 'Hi! Tell me what takes the most time in your business today (WhatsApp, quotes, accounts, or documents) and let’s see how to simplify it.',
      placeholder: 'Type your message...',
      send: 'Send message',
      cta: 'Continue on WhatsApp',
      toWhatsapp: 'Talk to an advisor on WhatsApp',
      errorGeneric: 'I couldn’t reply. Message us on WhatsApp and we’ll help you.',
      lead: {
        title: 'Leave your details and we’ll contact you shortly',
        name: 'Full name',
        company: 'Company name (optional)',
        contact: 'Email or WhatsApp',
        need: 'Tell us about your project (optional)',
        privacy: 'We’ll only use this information to answer your inquiry.',
        privacyLink: 'Privacy policy',
        send: 'Send inquiry',
        sending: 'Sending…',
        invalidName: 'Enter your full name.',
        invalidContact: 'Enter an email address or a WhatsApp number.',
        error: 'We couldn’t send it. Message us on WhatsApp and we’ll help you.',
        thanks: 'Thank you for contacting us, {name}. We have received your inquiry and our team will get in touch with you.',
        pickTime: 'Pick a time now'
      },
      quickOptions: [
        { label: 'Automate my business', prompt: 'What processes do you usually automate and where should I start?' },
        { label: 'Sales & WhatsApp', prompt: 'I want to reply faster on WhatsApp, send quotes, and stop losing sales.' },
        { label: 'Success stories', prompt: 'Can you share a recent success story?' },
        { label: 'Talk to an advisor', prompt: 'I want to talk to an advisor.', advisor: true }
      ],
      mypeQuickOptions: [
        { label: 'Reply on WhatsApp & sell', prompt: 'I want to reply faster on WhatsApp and not lose customers.' },
        { label: 'Build quotes faster', prompt: 'I spend too much time building quotes manually.' },
        { label: 'Examples in other businesses', prompt: 'Tell me concrete examples of how you helped other businesses.' },
        { label: 'Talk to an advisor', prompt: 'I want to talk to an advisor.', advisor: true }
      ],
      advisor: {
        button: 'Talk to an advisor',
        ask: 'I want to talk to an advisor.',
        reply: 'Great. Leave your details and a specialist from our team will contact you shortly. You can also pick a time.'
      }
    },
    simpleHome: {
      metaTitle: 'Abeeflow | Process automation, AI and custom software in Peru',
      metaDescription: 'Optimize your business with Abeeflow. Process automation, artificial intelligence, and custom software development in Peru. Request a free consultation.',
      hero: {
        kicker: 'Technology designed for your business',
        lead: 'We simplify your operations',
        rest: 'with intelligent technology.',
        description: 'Optimize your processes, reduce operating costs, and improve your company’s productivity with automation, artificial intelligence, and custom software development.',
        complement: 'We build technology that adapts to your needs and grows with your business.',
        cta: 'Request a free consultation',
        secondary: 'Explore our solutions',
        cells: {
          nw: 'ACCOUNTS',
          ne: 'MESSAGES',
          w: 'SALES',
          e: 'SCHEDULE',
          sw: 'ORDERS',
          se: 'CLIENTS'
        }
      },
      pains: {
        title: 'Sound familiar?',
        subtitle: 'See how we solve the everyday tasks that take up your team’s time.',
        now: 'Today',
        fix: 'With Abeeflow',
        items: [
          {
            pain: 'You answer the same questions on WhatsApp all day long.',
            fix: 'A virtual assistant answers inquiries automatically, records the customer’s details, and notifies you when it spots a sales opportunity.'
          },
          {
            pain: 'Checking payments and reconciling your bank transactions takes you hours every day.',
            fix: 'Transactions are reconciled automatically and you can spot differences and items pending review. In one of our projects, the process went from 8 hours to 30 minutes a day.'
          },
          {
            pain: 'You manually copy information from WhatsApp or email into your Excel spreadsheets.',
            fix: 'Data is recorded automatically in the spreadsheets or systems you already use, reducing typing errors.'
          },
          {
            pain: 'Preparing each quote takes time, and the customer loses interest while waiting.',
            fix: 'We generate quotes with your prices and terms, ready to send by WhatsApp or email.'
          },
          {
            pain: 'Finding an old invoice, receipt, or contract takes you hours.',
            fix: 'We organize your documents in the cloud so you can find and review them quickly from your phone or computer.'
          },
          {
            pain: 'You track appointments, orders, or inventory in notebooks and loose sheets.',
            fix: 'We build a custom system with the features your business needs, so you can manage your operations from your phone or computer.'
          }
        ],
        note: 'Is another task taking up your time? Tell us how you handle it today and we’ll tell you if it can be automated.',
        noteCta: 'Tell us about your case'
      },
      backupBadge: {
        tag: 'Backup',
        aria: 'Backup: go back to the main page',
        text: 'Go to main version'
      }
    }
  }
};

export type Translations = typeof translations.es;
export type Language = 'es' | 'en';
