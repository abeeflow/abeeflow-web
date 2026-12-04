// Política de privacidad (/politica-de-privacidad).
//
// BORRADOR PARA VALIDACIÓN LEGAL. Describe lo que hace hoy el sitio
// (formulario y asistente del chat, reservas, WhatsApp, alojamiento) y
// deja marcados con [Por completar] los datos que solo Abeeflow puede dar.
// Mientras sea borrador, la página se publica con noindex y con el aviso
// de borrador visible (draft: true).

export interface PrivacySection {
  title: string;
  paragraphs: string[];
  items?: string[];
}

export interface PrivacyContent {
  draft: boolean;
  draftNotice: string;
  title: string;
  updated: string;
  intro: string;
  sections: PrivacySection[];
  metaTitle: string;
  metaDescription: string;
}

const es: PrivacyContent = {
  draft: true,
  draftNotice: 'Borrador para validación legal. Los datos marcados con [Por completar] deben definirse antes de publicar esta política.',
  title: 'Política de privacidad',
  updated: 'Última actualización: [Por completar: fecha de aprobación]',
  intro: 'En Abeeflow cuidamos los datos personales que nos compartes cuando visitas www.abeeflow.com, conversas con nuestro asistente virtual, nos dejas tus datos de contacto o agendas una reunión. Esta política explica qué datos recopilamos, para qué los usamos y cómo puedes ejercer tus derechos, conforme a la Ley N.° 29733, Ley de Protección de Datos Personales, y su reglamento.',
  sections: [
    {
      title: '1. Responsable del tratamiento',
      paragraphs: [
        'El responsable de tus datos personales es [Por completar: razón social], con RUC [Por completar] y domicilio en [Por completar: dirección], Lima, Perú.',
        'Para cualquier consulta sobre privacidad puedes escribirnos a contacto@abeeflow.com.',
      ],
    },
    {
      title: '2. Datos que recopilamos',
      paragraphs: ['Solo recopilamos los datos que tú nos das o los necesarios para que el sitio funcione:'],
      items: [
        'Formulario de contacto del asistente virtual: nombre y apellido, nombre de la empresa (opcional), correo electrónico o número de WhatsApp, la descripción de tu proyecto (opcional), la conversación que tuviste con el asistente y la página desde la que escribiste.',
        'Conversación con el asistente virtual: los mensajes que escribes en el chat.',
        'Reserva de reuniones: los datos que ingresas en la página de citas de Google Calendar, como tu nombre y correo electrónico.',
        'WhatsApp y correo electrónico: los datos y mensajes que nos envíes por esos canales.',
        'Datos técnicos: la dirección IP y los datos de navegación que registra nuestro proveedor de alojamiento. Usamos la dirección IP durante 10 minutos para limitar envíos automatizados abusivos.',
        'Preferencias del sitio: el idioma y el tema (claro u oscuro) se guardan solo en tu navegador. No usamos cookies de analítica ni de publicidad.',
      ],
    },
    {
      title: '3. Para qué usamos tus datos',
      paragraphs: ['Usamos tus datos para:'],
      items: [
        'Responder tus consultas y comunicarnos contigo por el canal que elegiste.',
        'Coordinar y realizar la reunión de asesoría que agendes.',
        'Preparar una propuesta cuando nos la solicites.',
        'Proteger el sitio frente a envíos automatizados abusivos.',
      ],
    },
    {
      title: '4. Asistente virtual',
      paragraphs: [
        'El asistente virtual genera sus respuestas con un modelo de inteligencia artificial. Para hacerlo, los mensajes de la conversación se envían al servicio de inteligencia artificial de NVIDIA, que también se usa para traducir la conversación si cambias de idioma y para preparar un resumen cuando nos dejas tus datos de contacto.',
        'Las respuestas del asistente son orientativas y pueden contener errores. Te recomendamos no compartir en el chat datos sensibles, como información de salud, datos bancarios o contraseñas.',
      ],
    },
    {
      title: '5. Servicios de terceros',
      paragraphs: [
        'Para operar el sitio trabajamos con los siguientes proveedores, que tratan datos por encargo nuestro o bajo sus propias políticas de privacidad:',
      ],
      items: [
        'Vercel: alojamiento del sitio.',
        'NVIDIA: modelos de inteligencia artificial del asistente virtual.',
        'Resend: envío al equipo de Abeeflow del correo con los datos que dejas en el formulario.',
        'Google: página de citas de Google Calendar y reuniones por Google Meet.',
        'Meta: mensajería por WhatsApp.',
      ],
    },
    {
      title: '6. Transferencia internacional de datos',
      paragraphs: [
        'Algunos de estos proveedores tratan datos fuera del Perú. [Por completar: países de cada proveedor y las garantías aplicables al flujo transfronterizo, según la Ley N.° 29733 y su reglamento].',
      ],
    },
    {
      title: '7. Conservación de los datos',
      paragraphs: [
        'Conservamos tus datos de contacto y la conversación durante el tiempo necesario para atender tu consulta y, si corresponde, durante la relación comercial. [Por completar: plazo de conservación y criterio de eliminación].',
        'La conversación con el asistente no se guarda en una base de datos del sitio: llega al correo del equipo de Abeeflow solo cuando dejas tus datos de contacto.',
      ],
    },
    {
      title: '8. Tus derechos',
      paragraphs: [
        'Puedes ejercer en cualquier momento tus derechos de acceso, rectificación, cancelación y oposición, así como revocar tu consentimiento, escribiendo a contacto@abeeflow.com con el asunto «Protección de datos personales». Te responderemos dentro de los plazos que establece la normativa vigente.',
        'Si consideras que no atendimos tu solicitud, puedes presentar un reclamo ante la Autoridad Nacional de Protección de Datos Personales del Ministerio de Justicia y Derechos Humanos.',
      ],
    },
    {
      title: '9. Medidas de seguridad',
      paragraphs: ['Aplicamos medidas técnicas y organizativas para proteger tus datos, entre ellas:'],
      items: [
        'Conexión cifrada (HTTPS) en todo el sitio.',
        'Validación de los datos del formulario y límite de envíos por conexión.',
        'Acceso a los datos de contacto limitado al equipo de Abeeflow.',
        'Credenciales de los servicios de terceros guardadas solo en el entorno del proveedor de alojamiento.',
      ],
    },
    {
      title: '10. Banco de datos personales',
      paragraphs: [
        '[Por completar: nombre y número de inscripción del banco de datos personales en el Registro Nacional de Protección de Datos Personales, si corresponde].',
      ],
    },
    {
      title: '11. Menores de edad',
      paragraphs: ['Este sitio está dirigido a empresas y profesionales. No recopilamos de forma intencional datos de menores de edad.'],
    },
    {
      title: '12. Cambios en esta política',
      paragraphs: ['Podemos actualizar esta política cuando cambien nuestros servicios o la normativa. Publicaremos la versión vigente en esta página con su fecha de actualización.'],
    },
  ],
  metaTitle: 'Política de privacidad | Abeeflow',
  metaDescription: 'Qué datos personales recopila Abeeflow, para qué los usa y cómo puedes ejercer tus derechos de acceso, rectificación, cancelación y oposición.',
};

const en: PrivacyContent = {
  draft: true,
  draftNotice: 'Draft for legal review. Items marked [To be completed] must be defined before this policy is published.',
  title: 'Privacy policy',
  updated: 'Last updated: [To be completed: approval date]',
  intro: 'At Abeeflow, we protect the personal data you share with us when you visit www.abeeflow.com, chat with our virtual assistant, leave your contact details, or book a meeting. This policy explains what data we collect, why we use it, and how you can exercise your rights, in accordance with Peru’s Personal Data Protection Law (Law No. 29733) and its regulations.',
  sections: [
    {
      title: '1. Data controller',
      paragraphs: [
        'The controller of your personal data is [To be completed: legal name], tax ID (RUC) [To be completed], with registered address at [To be completed: address], Lima, Peru.',
        'For any privacy question, email us at contacto@abeeflow.com.',
      ],
    },
    {
      title: '2. Data we collect',
      paragraphs: ['We only collect the data you give us or the data needed for the site to work:'],
      items: [
        'Virtual assistant contact form: full name, company name (optional), email address or WhatsApp number, a description of your project (optional), your conversation with the assistant, and the page you wrote from.',
        'Conversation with the virtual assistant: the messages you type in the chat.',
        'Meeting booking: the details you enter on the Google Calendar booking page, such as your name and email address.',
        'WhatsApp and email: the data and messages you send us through those channels.',
        'Technical data: the IP address and browsing data logged by our hosting provider. We use the IP address for 10 minutes to limit abusive automated submissions.',
        'Site preferences: your language and theme (light or dark) are stored only in your browser. We do not use analytics or advertising cookies.',
      ],
    },
    {
      title: '3. How we use your data',
      paragraphs: ['We use your data to:'],
      items: [
        'Answer your inquiries and contact you through the channel you chose.',
        'Arrange and hold the consultation you book.',
        'Prepare a proposal when you request one.',
        'Protect the site against abusive automated submissions.',
      ],
    },
    {
      title: '4. Virtual assistant',
      paragraphs: [
        'The virtual assistant generates its replies with an artificial intelligence model. To do so, the conversation is sent to NVIDIA’s artificial intelligence service, which is also used to translate the conversation if you switch languages and to prepare a summary when you leave your contact details.',
        'The assistant’s replies are for guidance only and may contain errors. Please do not share sensitive data in the chat, such as health information, bank details, or passwords.',
      ],
    },
    {
      title: '5. Third-party services',
      paragraphs: ['To run the site we work with the following providers, which process data on our behalf or under their own privacy policies:'],
      items: [
        'Vercel: website hosting.',
        'NVIDIA: artificial intelligence models for the virtual assistant.',
        'Resend: delivery to the Abeeflow team of the email with the details you leave in the form.',
        'Google: Google Calendar booking page and Google Meet meetings.',
        'Meta: WhatsApp messaging.',
      ],
    },
    {
      title: '6. International data transfers',
      paragraphs: [
        'Some of these providers process data outside Peru. [To be completed: each provider’s countries and the safeguards that apply to cross-border transfers under Law No. 29733 and its regulations].',
      ],
    },
    {
      title: '7. Data retention',
      paragraphs: [
        'We keep your contact details and conversation for as long as needed to handle your inquiry and, where applicable, for the duration of our business relationship. [To be completed: retention period and deletion criteria].',
        'Conversations with the assistant are not stored in a database on the site: they reach the Abeeflow team’s email only when you leave your contact details.',
      ],
    },
    {
      title: '8. Your rights',
      paragraphs: [
        'You can exercise your rights of access, rectification, cancellation, and objection, and withdraw your consent, at any time by emailing contacto@abeeflow.com with the subject “Personal data protection”. We will reply within the time limits set by current regulations.',
        'If you believe we did not address your request, you can file a complaint with Peru’s National Authority for Personal Data Protection, part of the Ministry of Justice and Human Rights.',
      ],
    },
    {
      title: '9. Security measures',
      paragraphs: ['We apply technical and organizational measures to protect your data, including:'],
      items: [
        'Encrypted connection (HTTPS) across the site.',
        'Form data validation and a limit on submissions per connection.',
        'Access to contact details limited to the Abeeflow team.',
        'Third-party service credentials stored only in the hosting provider’s environment.',
      ],
    },
    {
      title: '10. Personal data bank',
      paragraphs: ['[To be completed: name and registration number of the personal data bank in Peru’s National Registry for Personal Data Protection, if applicable].'],
    },
    {
      title: '11. Minors',
      paragraphs: ['This site is intended for companies and professionals. We do not knowingly collect data from minors.'],
    },
    {
      title: '12. Changes to this policy',
      paragraphs: ['We may update this policy when our services or the regulations change. We will publish the current version on this page with its update date.'],
    },
  ],
  metaTitle: 'Privacy policy | Abeeflow',
  metaDescription: 'What personal data Abeeflow collects, why it is used, and how you can exercise your rights of access, rectification, cancellation, and objection.',
};

export const privacy = { es, en };
