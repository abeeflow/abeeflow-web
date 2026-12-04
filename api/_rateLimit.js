// Límite de envíos por IP, en memoria de cada instancia de Vercel.
// No reemplaza un firewall: frena a quien repite envíos desde una misma
// conexión (bots simples, doble clic insistente) sin depender de otro
// servicio. Si la instancia se reinicia, el conteo vuelve a cero.

const hits = new Map();

export const clientIp = (req) =>
  String(req.headers?.['x-forwarded-for'] ?? '').split(',')[0].trim() ||
  req.socket?.remoteAddress ||
  'unknown';

// true si la IP todavía puede hacer otra petición en la ventana.
export function allow(key, { limit, windowMs }) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  // Limpieza simple para que el mapa no crezca sin fin.
  if (hits.size > 5000) {
    for (const [k, times] of hits) {
      if (times.every((time) => now - time >= windowMs)) hits.delete(k);
    }
  }
  return true;
}
