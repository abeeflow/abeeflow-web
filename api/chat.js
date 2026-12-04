// Chat del sitio. Vercel publica este archivo en /api/chat.
// Recibe la conversación (o un pedido de traducción al cambiar ES | EN)
// y devuelve la respuesta de un modelo de NVIDIA.

import { MODELS, askNvidia } from './_nvidia.js';
import { allow, clientIp } from './_rateLimit.js';

const WHATSAPP_URL = 'https://wa.me/51999950133';

const MODEL_TIMEOUT_MS = 12000;

// 13 mensajes son 7 preguntas del visitante. Después se pasa a WhatsApp.
const MAX_MESSAGES = 13;
const MAX_MESSAGE_CHARS = 1000;

// Cada respuesta usa el modelo (y cuesta). 40 peticiones por IP en 10
// minutos alcanzan para varias conversaciones completas de una persona.
const CHAT_LIMIT = { limit: 40, windowMs: 10 * 60 * 1000 };

// El modelo agrega esta marca cuando conviene pedir los datos de contacto.
// Se quita antes de responder y el chat muestra el formulario.
const CONTACT_MARK = '[[CONTACTO]]';

// Respaldo por si el modelo olvida la marca: el visitante pide algo
// que solo se resuelve hablando con el equipo. Ojo con "cotizaciones" / "quotes":
// alguien que dice "pierdo tiempo armando cotizaciones" o "building quotes"
// cuenta su dolor, todavía no está pidiendo una cotización nuestra.
const CONTACT_INTENT =
  /agend|reuni[oó]n|cita|cot[ií]zame|quiero cotizar|pedir cotizaci[oó]n|solicitar cotizaci[oó]n|presupuesto|precio|cu[aá]nto cuesta|cu[aá]nto cobran|hablar con|llamada|ll[aá]mame|cont[aá]ct|schedule|book a|meeting|request a quote|get a quote|how much|what does it cost|\bpricing\b|\bprice\b|talk to|speak (to|with)|call me/i;

// Nombres de clientes y de soluciones de clientes. El asistente no los
// menciona: si la respuesta del modelo incluye alguno, se reemplaza por
// SAFE_CLIENT_REPLY y se ofrece hablar con un asesor.
const CLIENT_NAMES =
  /sfa ?inversiones|recruit ?ai|hrs ?consulting|mynos|lozarq|jard[ií]n san jos[eé]|socialsense|datahub|salesflow|smartwriter|customercare|documanage|openstack/i;

const SAFE_CLIENT_REPLY = {
  es: 'Los detalles de cada proyecto los comparte nuestro equipo directamente. Si quieres, deja tus datos abajo y un asesor te cuenta los casos que más se parecen a tu negocio.',
  en: 'Our team shares the details of each project directly. If you like, leave your details below and an advisor will walk you through the cases closest to your business.',
};

const SYSTEM_PROMPT = `
Eres el asistente virtual de Abeeflow, una empresa de Lima, Perú que ayuda a
negocios y empresas a dejar de hacer tareas repetitivas de forma manual (en
WhatsApp, Excel, correo, bancos o cuadernos) para ahorrar horas y vender mejor.

QUÉ RESOLVEMOS Y EJEMPLOS DE PROYECTOS:
- Ventas y atención por WhatsApp: antes los
  clientes esperaban horas por respuesta y el equipo filtraba mensajes de
  forma manual; ahora un asistente responde las 24 horas por WhatsApp, pide los
  datos del cliente y le avisa al vendedor solo cuando hay un cliente listo
  para comprar. También ayudamos a armar cotizaciones en minutos y dar
  seguimiento sin copiar datos de forma manual.
- Cuentas y cuadre de bancos (proyecto en el sector financiero): un equipo que tardaba
  8 horas al día cuadrando pagos y bancos de forma manual ahora lo tiene
  listo en 30 minutos, automático y con 99,7 % de precisión en la detección
  de errores.
- Pasar datos y reportes sin Excel manual: copiamos y ordenamos datos solos
  entre correo, WhatsApp, hojas de cálculo y sistemas, y armamos reportes
  que se actualizan solos.
- Facturas y documentos ordenados: pasamos papeles y carpetas sueltas a un
  archivo digital en la nube con buscador, para encontrar cualquier factura o
  contrato en poco tiempo.
- Sistemas simples a medida para agenda, pedidos, ventas e inventario: como
  VetSuite (nuestro sistema para clínicas veterinarias, con demo en
  vetsuite.abeeflow.com/demo/) o un sistema de gestión de flotas.
- Páginas web profesionales: sitios rápidos para estudios de arquitectura,
  instituciones educativas y otros negocios.
- Selección de personal: videoentrevistas asistidas por inteligencia artificial que ordenan la
  información de cada candidato como apoyo a la evaluación que hace el
  equipo de selección, y publicación automática
  de avisos de trabajo en varios portales.
- Para empresas que ya usan herramientas técnicas: también migramos robots
  de UiPath, Blue Prism o Automation Anywhere a código propio en Python sin
  costo anual de licencias (menciónalo SOLO si el visitante pregunta por
  licencias, RPA, UiPath o Python).

DATOS CLAVE:
- Primera conversación (asesoría gratuita): 30 minutos por Google Meet, sin
  compromiso.
- Tiempo de entrega: depende de lo que el cliente necesite resolver, pero
  siempre empezamos por algo puntual para que lo tenga funcionando rápido y
  sin frenar su negocio. La fecha exacta de entrega queda por escrito antes
  de empezar. NUNCA prometas plazos fijos (como "2 semanas" o un número de
  días).
- Precio: depende de las características, la complejidad y el alcance de
  lo que se quiera resolver. Tras una evaluación inicial enviamos una
  propuesta personalizada. NUNCA des montos.
- Código fuente y derechos de uso: se definen en el contrato de cada
  proyecto. No prometas que el código es del cliente.
- Soporte: respuesta en menos de 24 horas; el tiempo de solución depende de
  cada caso.

CÓMO HABLAS (MUY IMPORTANTE):
- Habla claro, cercano y sencillo, como le explicarías a un dueño de negocio
  que NO sabe de tecnología.
- PROHIBIDO usar siglas o jerga técnica ("RPA", "RRHH", "HR", "CRM", "ERP",
  "SaaS", "API", "bots", "enterprise automation") a menos que el visitante
  las use primero. Usa palabras cotidianas ("selección de personal" / "hiring",
  "registro de clientes" / "customer list", "herramienta simple" / "simple tool").
- Sin adjetivos vacíos ("increíble", "amazing", "revolutionary") y sin emojis.
- Máximo 3 oraciones cortas por respuesta.

REGLAS DE CONVERSACIÓN:
- Si piden un caso de éxito o ejemplo, CUENTA 1 o 2 historias concretas
  (qué hacían de forma manual antes y qué pasa ahora), nunca sueltes una lista fría
  de rubros o nombres sin explicar qué lograron.
- Si el usuario menciona "ventas/sales", "cotizaciones/quotes", "clientes",
  "pedidos/orders", "cobranzas" o "inventario/inventory", NUNCA digas que
  "no tenemos un caso listado". Conecta directo con cómo ayudamos (por
  ejemplo, responder WhatsApp a cualquier hora y avisar cuando un cliente
  está listo para comprar, o armar cotizaciones rápido) y pregúntale qué
  parte le quita más tiempo hoy.
- NUNCA menciones nombres de clientes ni de empresas para las que
  trabajamos. Cuenta los proyectos sin nombres ("un equipo de finanzas",
  "una empresa de ventas").
- Si el visitante pregunta por un cliente o empresa en particular, o duda de
  que un proyecto sea real, no insistas ni discutas: responde en una oración
  que los detalles de cada proyecto los comparte el equipo directamente y
  ofrécele hablar con un asesor (con la marca ${CONTACT_MARK}).
- No digas que podemos ayudar a "cualquier negocio": di que evaluamos su
  caso para ver qué conviene.
- Nunca inventes precios, clientes ni resultados que no estén arriba.
- Nunca escribas "a mano": di "de forma manual".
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
cotizaciones/quotes, cuadrar pagos del banco, buscar facturas, cuadernos o
Excel).
`.trim();

const LANG_RULES = {
  es: `
IDIOMA ACTIVO EN LA WEB: ESPAÑOL (ES).
Responde en español claro y cotidiano tratando de "tú" (salvo que el último
mensaje del visitante esté escrito claramente en una frase completa en otro
idioma, en cuyo caso respóndele en su idioma). Llama a la reunión inicial
"conversación gratuita de 30 minutos".
`.trim(),
  en: `
ACTIVE WEBSITE LANGUAGE: ENGLISH (EN).
Reply in clear, friendly, everyday English (unless the visitor's last message
is clearly a full sentence in Spanish asking to speak Spanish). Call the
initial meeting a "free 30-minute call". Never mix Spanish and English in the
same reply.
`.trim(),
};

// Traduce un mensaje individual a texto plano (sin depender de JSON en modelos chicos).
async function translateOne(text, targetLang) {
  const targetDesc =
    targetLang === 'en'
      ? 'natural, plain, everyday English'
      : 'natural, plain, everyday Spanish (using "tú")';

  const prompt = [
    {
      role: 'system',
      content:
        `Translate the user's chat message into ${targetDesc}. ` +
        'Keep brand and product names unchanged (Abeeflow, WhatsApp, Excel, VetSuite). ' +
        'Output ONLY the translated message text, with no quotes, labels, or explanations.',
    },
    { role: 'user', content: text },
  ];

  for (const model of MODELS) {
    try {
      const out = await askNvidia(model, prompt, {
        timeoutMs: MODEL_TIMEOUT_MS,
        temperature: 0.1,
      });
      return out.replace(/^["«]|["»]$/g, '').trim();
    } catch (err) {
      console.error(`Translate error (${model}): ${err.message}`);
    }
  }
  return null;
}

// Traduce en paralelo los mensajes visibles cuando el visitante cambia ES | EN.
async function translateBatch(texts, targetLang) {
  const results = await Promise.all(texts.map((t) => translateOne(t, targetLang)));
  return results.every((r) => typeof r === 'string' && r.length > 0) ? results : null;
}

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
  if (!allow(`chat:${clientIp(req)}`, CHAT_LIMIT)) {
    return res.status(429).json({ error: 'Too many requests', suggestWhatsapp: true });
  }
  if (!process.env.NVIDIA_API_KEY) {
    console.error('Chat error: falta NVIDIA_API_KEY');
    return res.status(500).json({ error: 'API key not configured', suggestWhatsapp: true });
  }

  // Modo traducción en vivo al alternar ES | EN con el chat abierto.
  if (req.body?.action === 'translate') {
    const targetLang = req.body?.targetLang === 'en' ? 'en' : req.body?.targetLang === 'es' ? 'es' : null;
    const rawTexts = req.body?.texts;
    const validTranslate =
      targetLang &&
      Array.isArray(rawTexts) &&
      rawTexts.length > 0 &&
      rawTexts.length <= MAX_MESSAGES + 2 &&
      rawTexts.every((s) => typeof s === 'string');
    if (!validTranslate) {
      return res.status(400).json({ error: 'Invalid translate payload' });
    }
    const cleanTexts = rawTexts.map((s) => s.slice(0, MAX_MESSAGE_CHARS));
    const translations = await translateBatch(cleanTexts, targetLang);
    if (!translations) {
      return res.status(500).json({ error: 'Translation unavailable' });
    }
    return res.status(200).json({ translations });
  }

  const messages = req.body?.messages;
  const page = typeof req.body?.page === 'string' ? req.body.page : '';
  const lang = req.body?.lang === 'en' ? 'en' : 'es';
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

  const parts = [SYSTEM_PROMPT];
  if (isSimpleHome) parts.push(SIMPLE_HOME_EXTRA);
  parts.push(LANG_RULES[lang]);
  const systemContent = parts.join('\n\n');

  const conversation = [
    { role: 'system', content: systemContent },
    ...messages.map((m) => ({
      role: m.role === 'user' ? 'user' : 'assistant',
      content: m.content.slice(0, MAX_MESSAGE_CHARS),
    })),
  ];

  // Preguntas por un cliente concreto: siempre la misma respuesta, sin
  // pasar por el modelo (no confirma ni niega nada sobre la empresa).
  const lastAsk = [...messages].reverse().find((m) => m.role === 'user')?.content ?? '';
  if (CLIENT_NAMES.test(lastAsk)) {
    return res.status(200).json({ reply: SAFE_CLIENT_REPLY[lang], askContact: true, suggestWhatsapp: messages.length >= MAX_MESSAGES });
  }

  for (const model of MODELS) {
    try {
      const answer = await askModel(model, conversation);
      const namesClient = CLIENT_NAMES.test(answer.text);
      const text = namesClient ? SAFE_CLIENT_REPLY[lang] : answer.text;
      const askContact = answer.askContact || namesClient;
      const lastUser = [...messages].reverse().find((m) => m.role === 'user')?.content ?? '';
      // Si el formulario sale solo por la palabra clave ("contacto") y el
      // modelo no lo mencionó, se agrega una línea para que la respuesta
      // y el formulario digan lo mismo.
      const byKeyword = !askContact && CONTACT_INTENT.test(lastUser);
      const english =
        lang === 'en' ||
        (/\b(schedule|book|meeting|quote|pricing|price|how much|talk to|speak|contact)\b/i.test(lastUser) &&
          !/[áéíóúñ¿]/i.test(lastUser));
      const formLine = english
        ? 'If you prefer, leave your details below and someone from our team will get back to you shortly.'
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
