const categoryNames = new Set(['Asistență tehnică', 'Diagnoză', 'Consultanță']);
const bodyLimit = 16000;
const headers = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Content-Security-Policy': "default-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self' mailto:",
};

function json(status, error) {
  return Response.json(error ? { error } : { ok: true }, {
    status,
    headers: { ...headers, 'Cache-Control': 'no-store' },
  });
}

function cacheControl(asset, url) {
  if (asset.version && url.searchParams.get('v') === asset.version) return 'public, max-age=31536000, immutable';
  if (/^(image|font)\//.test(asset.type)) return 'public, max-age=3600';
  if (asset.type.startsWith('text/html')) return 'private, max-age=20';
  return 'no-cache';
}

async function submitRequest(request, env) {
  if (request.method !== 'POST') return json(405, 'method');
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) return json(403, 'origin');
  if (!request.headers.get('Content-Type')?.startsWith('application/json')) return json(415, 'content');
  if (Number(request.headers.get('Content-Length')) > bodyLimit || !request.body) return json(413, 'size');

  let data;
  const reader = request.body.getReader();
  try {
    const decoder = new TextDecoder();
    let body = '';
    let bytes = 0;
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > bodyLimit) {
        await reader.cancel();
        return json(413, 'size');
      }
      body += decoder.decode(value, { stream: true });
    }
    data = JSON.parse(body + decoder.decode());
  } catch {
    return json(400, 'invalid');
  } finally {
    reader.releaseLock();
  }

  const limits = { service: 100, category: 40, name: 100, company: 150, email: 254, phone: 40, message: 2000, website: 200 };
  if (!data || typeof data !== 'object' || Array.isArray(data)) return json(400, 'invalid');
  for (const [field, limit] of Object.entries(limits)) {
    if (typeof data[field] !== 'string' || data[field].length > limit) return json(400, 'invalid');
    data[field] = data[field].trim();
  }
  if (data.website || !categoryNames.has(data.category) || !data.name || !data.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return json(400, 'invalid');
  }
  if (!env?.RESEND_API_KEY || !env.RESEND_FROM) return json(503, 'email_unconfigured');
  const requestId = request.headers.get('Idempotency-Key');
  if (!requestId || !/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(requestId)) {
    return json(400, 'invalid');
  }

  const text = [
    `Serviciu: ${data.service || 'Solicitare generală'}`,
    `Categorie: ${data.category}`,
    `Nume: ${data.name}`,
    `Companie: ${data.company || '—'}`,
    `E-mail: ${data.email}`,
    `Telefon: ${data.phone || '—'}`,
    '',
    data.message,
  ].join('\n');

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': requestId,
      },
      body: JSON.stringify({
        from: env.RESEND_FROM,
        to: [contactEmail],
        reply_to: data.email,
        subject: `Solicitare DFS — ${data.category}`,
        text,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return json(502, 'email_delivery');
    const receipt = await response.json();
    if (typeof receipt?.id !== 'string' || !receipt.id) return json(502, 'email_delivery');
    return json(200);
  } catch {
    return json(502, 'email_delivery');
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    if (path === '/api/solicitari') return submitRequest(request, env);
    if (request.method !== 'GET' && request.method !== 'HEAD') return json(405, 'method');
    const asset = assets.get(path);
    if (!asset) {
      const canonical = path.endsWith('/index.html') ? path.slice(0, -'index.html'.length) : path.endsWith('/') ? path : path + '/';
      const target = redirects.get(canonical);
      if (target) {
        const redirect = new URL(target, url.origin);
        redirect.search = url.search;
        return Response.redirect(redirect, 308);
      }
      if (canonical !== path && assets.get(canonical)?.type.startsWith('text/html')) {
        url.pathname = canonical;
        return Response.redirect(url, 308);
      }
    }
    if (!asset) return new Response('Pagina nu a fost găsită.', { status: 404, headers });
    const body = request.method === 'HEAD' ? null : Uint8Array.from(atob(asset.base64), (character) => character.charCodeAt(0));
    return new Response(body, {
      headers: {
        ...headers,
        'Content-Type': asset.type,
        'Cache-Control': cacheControl(asset, url),
      },
    });
  },
};
