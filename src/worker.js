// Worker de UG Motors.
// Sirve el sitio estático (carpeta /public) y una sola ruta propia:
//   GET /api/tasar?patente=ABCD12  → marca, modelo, año y precio de mercado (vía GetAPI)
// La clave de GetAPI vive como secreto del Worker (GETAPI_KEY), nunca en la página.
// Solo se devuelven datos del vehículo: nunca datos del dueño, VIN ni número de motor.

const CACHE_DIAS = 30;

const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
});

const titulo = (s) => String(s || '').toLowerCase().replace(/(^|[\s\-/])(\p{L})/gu, (m, a, b) => a + b.toUpperCase());

async function tasar(request, env, ctx) {
  const url = new URL(request.url);
  if (url.searchParams.has('estado')) return json({ activo: !!env.GETAPI_KEY });
  if (!env.GETAPI_KEY) return json({ error: 'no_configurado' }, 503);

  const patente = (url.searchParams.get('patente') || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (!/^([A-Z]{4}\d{2}|[A-Z]{2}\d{4})$/.test(patente)) return json({ error: 'patente_invalida' }, 400);

  // Freno contra abuso: pocas consultas por minuto por visitante.
  if (env.LIMITER) {
    const ip = request.headers.get('cf-connecting-ip') || 'anon';
    const { success } = await env.LIMITER.limit({ key: ip });
    if (!success) return json({ error: 'demasiadas_consultas' }, 429);
  }

  // Caché por patente, para no gastar consultas repetidas.
  const cache = caches.default;
  const cacheKey = new Request(`https://cache.interno/tasar/${patente}`);
  const hit = await cache.match(cacheKey);
  if (hit) return json(await hit.json());

  const base = env.GETAPI_BASE || 'https://chile.getapi.cl';
  let r;
  try {
    r = await fetch(`${base}/v1/vehicles/appraisal/${patente}`, { headers: { 'X-Api-Key': env.GETAPI_KEY } });
  } catch (e) {
    return json({ error: 'servicio_no_disponible' }, 502);
  }
  if (r.status === 404) return json({ error: 'no_encontrada' }, 404);
  if (r.status === 429) return json({ error: 'demasiadas_consultas' }, 429);
  if (!r.ok) return json({ error: 'servicio_no_disponible' }, 502);

  const body = await r.json().catch(() => null);
  const d = body && body.data;
  const v = d && d.vehicle;
  const pu = d && d.precioUsado;
  if (!v || !pu || !pu.precio) return json({ error: 'sin_precio' }, 404);

  const out = {
    patente,
    marca: titulo(v.model && v.model.brand && v.model.brand.name),
    modelo: titulo(v.model && v.model.name),
    version: v.version || '',
    anio: v.year || null,
    combustible: titulo(v.fuel),
    transmision: titulo(v.transmission),
    mercado: { precio: pu.precio, min: pu.banda_min || pu.precio, max: pu.banda_max || pu.precio },
    retoma: d.precioRetoma || null
  };
  ctx.waitUntil(cache.put(cacheKey, new Response(JSON.stringify(out), {
    headers: { 'cache-control': `max-age=${CACHE_DIAS * 86400}` }
  })));
  return json(out);
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/api/tasar') {
      if (request.method !== 'GET') return json({ error: 'metodo' }, 405);
      return tasar(request, env, ctx);
    }
    if (url.pathname.startsWith('/api/')) return json({ error: 'no_existe' }, 404);
    return env.ASSETS.fetch(request);
  }
};
