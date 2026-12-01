// Chat del sitio. Vercel publica este archivo en /api/chat.
// Recibe la conversación y devuelve la respuesta de un modelo de NVIDIA.

import { MODELS, askNvidia } from './_nvidia.js';

const WHATSAPP_URL = 'https://wa.me/51999950133';

const MODEL_TIMEOUT_MS = 12000;

// 13 mensajes son 7 preguntas del visitante. Después se pasa a WhatsApp.
const MAX_MESSAGES = 13;
const MAX_MESSAGE_CHARS = 1000;

// El modelo agrega esta marca cuando conviene pedir los datos de contacto.
// Se quita antes de responder y el chat muestra el formulario.
const CONTACT_MARK = '[[CONTACTO]]';

// Respaldo por si el modelo olvida la marca: el visitante pide algo
// que solo se resuelve hablando con el equipo. Ojo con "cotizaciones":
// alguien que dice "pierdo tiempo armando cotizaciones" cuenta su dolor,
// todavía no está pidiendo una cotización nuestra.
const CONTACT_INTENT =
  /agend|reuni[oó]n|cita|cot[ií]zame|quiero cotizar|pedir cotizaci[oó]n|solicitar cotizaci[oó]n|presupuesto|precio|cu[aá]nto cuesta|cu[aá]nto cobran|hablar con|llamada|ll[aá]mame|cont[aá]ct|schedule|book|meeting|request a quote|pricing|talk to/i;

const SYSTEM_PROMPT = `
Eres el asistente de abeeFlow, un equipo en Lima, Perú que ayuda a negocios
y empresas a dejar de hacer tareas repetitivas a mano (en WhatsApp, Excel,
correo, bancos o cuadernos) para ahorrar horas y vender mejor.

QUÉ RESOLVEMOS Y EJEMPLOS REALES ENTREGADOS:
- Ventas y atención por WhatsApp (caso real: SFA Inversiones): antes los
  clientes esperaban horas por respuesta y el equipo filtraba mensajes a
  mano; ahora un asistente responde las 24 horas por WhatsApp, pide los
  datos del cliente y le avisa al vendedor solo cuando hay un cliente listo
  para comprar. También ayudamos a armar cotizaciones en minutos y dar
  seguimiento sin copiar datos a mano.
- Cuentas y cuadre de bancos (caso real en finanzas): un negocio que tardaba
  8 horas al día cuadrando pagos y bancos a mano ahora lo tiene listo en
  30 minutos, automático y con 99.7% de precisión.
- Pasar datos y reportes sin Excel manual: copiamos y ordenamos datos solos
  entre correo, WhatsApp, hojas de cálculo y sistemas, y armamos reportes
  que se actualizan solos.
- Facturas y documentos ordenados: pasamos papeles y carpetas sueltas a un
  archivo digital con buscador donde cualquier factura o contrato aparece en
  menos de 30 segundos.
- Sistemas simples a medida para agenda, pedidos, ventas e inventario: como
  VetSuite (nuestro sistema para clínicas veterinarias, con demo en
  vetsuite.abeeflow.com/demo/) o un sistema de gestión de flotas.
- Páginas web profesionales: sitios rápidos para estudios y negocios, como
  LOZARQ Estudio (arquitectura) y Jardín San José (educación).
- Selección de personal (casos reales: RecruitAI Systems y HRS Consulting):
  videoentrevistas iniciales de 5 minutos en vez de 30 y publicación
  automática de avisos de trabajo en varios portales.
- Para empresas que ya usan herramientas técnicas: también migramos robots
  de UiPath, Blue Prism o Automation Anywhere a código propio en Python sin
  costo anual de licencias (menciónalo SOLO si el visitante pregunta por
  licencias, RPA, UiPath o Python).

DATOS CLAVE:
- Primera conversación / diagnóstico: 30 minutos gratis, por llamada o
  videollamada, sin compromiso.
- Tiempo de entrega: depende de lo que el cliente necesite resolver, pero
  siempre empezamos por algo puntual para que lo tenga funcionando rápido y
  sin frenar su negocio. La fecha exacta de entrega queda por escrito antes
  de empezar. NUNCA prometas plazos fijos (como "2 semanas" o un número de
  días).
- Precio: fijo y por escrito antes de empezar, sin alquileres ni licencias
  obligatorias. Se define tras la conversación gratuita según la tarea.
- Soporte: respuesta en menos de 24 horas.

CÓMO HABLAS (MUY IMPORTANTE):
- Habla en español claro, cercano y sencillo, como le explicarías a un dueño
  de negocio que NO sabe de tecnología.
- PROHIBIDO usar siglas o jerga técnica ("RPA", "RRHH", "CRM", "ERP", "SaaS",
  "API", "bots", "automatización empresarial") a menos que el visitante las
  use primero. Di "selección de personal" en vez de "RRHH", "registro de
  clientes" en vez de "CRM", "herramienta simple" en vez de "SaaS".
- Sin adjetivos vacíos ("increíble", "revolucionario") y sin emojis.
- Máximo 3 oraciones cortas por respuesta. Trata siempre de tú.

REGLAS DE CONVERSACIÓN:
- Responde en español por defecto; si escriben en otro idioma, usa el suyo.
- Si piden un caso de éxito o ejemplo, CUENTA 1 o 2 historias concretas
  (qué hacían a mano antes y qué pasa ahora), nunca sueltes una lista fría
  de rubros o nombres sin explicar qué lograron.
- Si el usuario menciona "ventas", "cotizaciones", "clientes", "pedidos",
  "cobranzas" o "inventario", NUNCA digas que "no tenemos un caso listado".
  Conecta directo con cómo ayudamos (por ejemplo, responder WhatsApp 24/7 y
  filtrar compradores como en SFA Inversiones, o armar cotizaciones rápido)
  y pregúntale qué parte le quita más tiempo hoy.
- Nunca inventes precios ni clientes que no estén arriba.
- Cierra cada respuesta con una pregunta simple y concreta sobre el día a
  día de su negocio, o proponiendo el siguiente paso.
- Cuando el visitante quiera agendar, saber cuánto le costaría, hablar con
  alguien o ya cuente un problema puntual de su negocio que quiere resolver,
  invítalo en una oración a dejar su nombre y su correo o WhatsApp en el
  formulario de aquí abajo para que el equipo le escriba en breve (o elegir
  horario), y termina con la marca ${CONTACT_MARK} (oculta al visitante).
- No pongas ${CONTACT_MARK} en consultas generales exploratorias.
- Si preguntan algo ajeno (clima, deportes, política), vuelve amablemente en
  una oración a cómo ahorrarle tiempo en su negocio.
`.trim();

const SIMPLE_HOME_EXTRA = `
CONTEXTO DE PÁGINA (inicio principal):
El visitante está en la página principal pensada para dueños de negocio.
Asume cero conocimiento técnico: usa solo ejemplos cotidianos (WhatsApp,
armar cotizaciones, cuadrar pagos del banco, buscar facturas, cuadernos o
Excel) y llama a la reunión inicial "conversación gratuita de 30 minutos".
`.trim();

// Pide una respuesta a un modelo. Lanza un error si no hay texto útil.
async function askModel(model, messages) {
  const reply = (await askNvidia(model, messages, { timeoutMs: MODEL_TIMEOUT_MS }))
    // Si el modelo cambia un dígito del número, se restaura el enlace oficial.
    .replace(/https?:\/\/wa\.me\/\d+/g, WHATSAPP_URL);
  const askContact = reply.includes(CONTACT_MARK);
  const text = reply.split(CONTACT_MARK).join('').trim();
  if (!text) throw new Error('respuesta vacía');
  return { text, askContact };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  if (!process.env.NVIDIA_API_KEY) {
    console.error('Chat error: falta NVIDIA_API_KEY');
    return res.status(500).json({ error: 'API key not configured', suggestWhatsapp: true });
  }

  const messages = req.body?.messages;
  const page = typeof req.body?.page === 'string' ? req.body.page : '';
  const isSimpleHome = page === '' || page === '/' || /^\/vdraft(\/|$)/i.test(page);

  const valid =
    Array.isArray(messages) &&
    messages.length > 0 &&
    messages.every((m) => typeof m?.content === 'string');
  if (!valid) {
    return res.status(400).json({ error: 'No messages provided' });
  }
  if (messages.length > MAX_MESSAGES) {
    return res.status(429).json({ error: 'Too many messages', suggestWhatsapp: true });
  }

  const systemContent = isSimpleHome ? `${SYSTEM_PROMPT}\n\n${SIMPLE_HOME_EXTRA}` : SYSTEM_PROMPT;

  const conversation = [
    { role: 'system', content: systemContent },
    ...messages.map((m) => ({
      role: m.role === 'user' ? 'user' : 'assistant',
      content: m.content.slice(0, MAX_MESSAGE_CHARS),
    })),
  ];

  for (const model of MODELS) {
    try {
      const { text, askContact } = await askModel(model, conversation);
      const lastUser = [...messages].reverse().find((m) => m.role === 'user')?.content ?? '';
      // Si el formulario sale solo por la palabra clave ("contacto") y el
      // modelo no lo mencionó, se agrega una línea para que la respuesta
      // y el formulario digan lo mismo.
      const byKeyword = !askContact && CONTACT_INTENT.test(lastUser);
      const english = /\b(schedule|book|meeting|quote|pricing|talk to|contact)\b/i.test(lastUser) && !/[áéíóúñ¿]/i.test(lastUser);
      const formLine = english
        ? 'If you prefer, leave your details below and an advisor will get back to you shortly.'
        : 'Si prefieres, deja tus datos abajo y alguien del equipo te escribe en breve.';
      return res.status(200).json({
        reply: byKeyword ? `${text}\n\n${formLine}` : text,
        askContact: askContact || byKeyword,
        suggestWhatsapp: messages.length >= MAX_MESSAGES,
      });
    } catch (err) {
      console.error(`Chat error (${model}): ${err.message}`);
    }
  }
  return res.status(500).json({ error: 'AI unavailable', suggestWhatsapp: true });
}
