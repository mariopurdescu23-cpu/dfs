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

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function requestEmailHtml(data) {
  const service = escapeHtml(data.service || 'Solicitare generală');
  const category = escapeHtml(data.category);
  const name = escapeHtml(data.name);
  const company = escapeHtml(data.company || '—');
  const email = escapeHtml(data.email);
  const phone = escapeHtml(data.phone || '—');
  const message = escapeHtml(data.message).replace(/\r?\n/g, '<br>');
  const detail = (label, value) => `<td width="50%" style="padding:13px 15px;border:1px solid #e5ebf4;vertical-align:top"><div style="margin-bottom:4px;color:#718198;font-size:12px">${label}</div><div style="color:#18283f;font-size:14px;font-weight:bold;overflow-wrap:anywhere">${value}</div></td>`;

  return `<!doctype html><html lang="ro"><body style="margin:0;padding:24px 10px;background:#eef3f9;font-family:Arial,Helvetica,sans-serif;color:#18283f">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;border:1px solid #dfe7f1;border-radius:14px;overflow:hidden;background:#ffffff">
    <tr><td height="6" style="background:#175bfb;font-size:0;line-height:0">&nbsp;</td></tr>
    <tr><td style="padding:25px 32px 24px;background-color:#0b2343;background-image:radial-gradient(ellipse at 90% 100%,#174c87 0%,#0e2f59 36%,#071b35 76%);color:#ffffff">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
        <tr><td colspan="2" style="padding-bottom:20px">
          <table role="presentation" cellspacing="0" cellpadding="0"><tr>
            <td><img src="cid:dfs-logo" width="75" alt="DFS" style="display:block;width:75px;height:auto;border:0"></td>
            <td style="padding-left:12px;color:#e9f2ff;font-size:13px;line-height:1.2">Deep Foundation<br>Services</td>
          </tr></table>
        </td></tr>
        <tr>
          <td width="66%" valign="middle" style="padding-right:10px">
            <p style="margin:0 0 7px;color:#c5ddff;font-size:11px;font-weight:bold;letter-spacing:1.5px;text-transform:uppercase">Contact DFS</p>
            <h1 style="margin:0;color:#ffffff;font-size:32px;line-height:1.08">Solicitare nouă</h1>
            <p style="margin:12px 0 0;color:#d3e2f5;font-size:14px;line-height:1.6">A fost trimisă o solicitare prin formularul DFS.</p>
          </td>
          <td width="34%" height="155" valign="bottom" align="right" style="height:155px;overflow:hidden"><img src="cid:dfs-rig" width="170" height="185" alt="" style="display:block;width:170px;max-width:100%;height:185px;object-fit:cover;object-position:center 24%;border:0;opacity:.2"></td>
        </tr>
      </table>
    </td></tr>
    <tr><td style="padding:28px 38px 32px">
      <p style="margin:0 0 13px;color:#61728b;font-size:11px;font-weight:bold;letter-spacing:1px;text-transform:uppercase">Date de contact</p>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse">
        <tr>${detail('Nume și prenume', name)}${detail('Companie', company)}</tr>
        <tr>${detail('E-mail', `<a href="mailto:${email}" style="color:#18283f;text-decoration:none">${email}</a>`)}${detail('Telefon', phone)}</tr>
        <tr>${detail('Categorie', category)}${detail('Serviciu', service)}</tr>
      </table>
      <p style="margin:23px 0 10px;color:#61728b;font-size:11px;font-weight:bold;letter-spacing:1px;text-transform:uppercase">Detalii despre solicitare</p>
      <div style="padding:16px 18px;border-left:3px solid #175bfb;border-radius:0 8px 8px 0;background:#f4f7fc;color:#33445d;font-size:14px;line-height:1.65">${message}</div>
      <p style="margin:22px 0 0"><a href="mailto:${email}" style="display:inline-block;padding:12px 18px;border-radius:8px;background:#175bfb;color:#ffffff;font-size:13px;font-weight:bold;text-decoration:none">Răspunde solicitantului&nbsp; →</a></p>
    </td></tr>
    <tr><td style="padding:16px 38px;background:#f7f9fc;color:#8290a3;font-size:11px">Mesaj trimis automat de pe site-ul Deep Foundation Services.</td></tr>
  </table></body></html>`;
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
  const logo = assets.get('/assets/email-logo-white.png');
  const rig = assets.get('/assets/utilaj-hero.webp');
  if (!logo?.base64 || !rig?.base64) return json(503, 'email_unconfigured');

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
        subject: `Solicitare nouă DFS — ${data.category}`,
        text,
        html: requestEmailHtml(data),
        attachments: [{
          filename: 'email-logo-white.png',
          content: logo.base64,
          content_type: 'image/png',
          content_id: 'dfs-logo',
        }, {
          filename: 'utilaj-hero.webp',
          content: rig.base64,
          content_type: 'image/webp',
          content_id: 'dfs-rig',
        }],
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
