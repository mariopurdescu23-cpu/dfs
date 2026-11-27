import nodemailer from 'nodemailer';

const destination = 'info@dfs.com.ro';
const categories = new Set(['Asistență tehnică', 'Diagnoză', 'Consultanță']);
const limits = { service: 100, category: 40, name: 100, company: 150, email: 254, phone: 40, message: 2000, website: 200 };

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function requestEmailHtml(data, origin) {
  const service = escapeHtml(data.service || 'Solicitare generală');
  const category = escapeHtml(data.category);
  const name = escapeHtml(data.name);
  const company = escapeHtml(data.company || '—');
  const email = escapeHtml(data.email);
  const phone = escapeHtml(data.phone || '—');
  const message = escapeHtml(data.message).replace(/\r?\n/g, '<br>');
  const detail = (label, value) => `<td width="50%" style="padding:13px 15px;border:1px solid #e5ebf4;vertical-align:top"><div style="margin-bottom:4px;color:#718198;font-size:12px">${label}</div><div style="color:#18283f;font-size:14px;font-weight:bold;overflow-wrap:anywhere">${value}</div></td>`;
  const logoUrl = `${origin}/assets/email-logo-white.png`;
  const rigUrl = `${origin}/assets/utilaj-hero.webp`;

  return `<!doctype html><html lang="ro"><body style="margin:0;padding:24px 10px;background:#eef3f9;font-family:Arial,Helvetica,sans-serif;color:#18283f">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;border:1px solid #dfe7f1;border-radius:14px;overflow:hidden;background:#ffffff">
    <tr><td height="6" style="background:#175bfb;font-size:0;line-height:0">&nbsp;</td></tr>
    <tr><td style="padding:25px 32px 24px;background-color:#0b2343;background-image:radial-gradient(ellipse at 90% 100%,#174c87 0%,#0e2f59 36%,#071b35 76%);color:#ffffff">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
        <tr><td colspan="2" style="padding-bottom:20px"><table role="presentation" cellspacing="0" cellpadding="0"><tr>
          <td><img src="${logoUrl}" width="75" alt="DFS" style="display:block;width:75px;height:auto;border:0"></td>
          <td style="padding-left:12px;color:#e9f2ff;font-size:13px;line-height:1.2">Deep Foundation<br>Services</td>
        </tr></table></td></tr>
        <tr>
          <td width="66%" valign="middle" style="padding-right:10px">
            <p style="margin:0 0 7px;color:#c5ddff;font-size:11px;font-weight:bold;letter-spacing:1.5px;text-transform:uppercase">Contact DFS</p>
            <h1 style="margin:0;color:#ffffff;font-size:32px;line-height:1.08">Solicitare nouă</h1>
            <p style="margin:12px 0 0;color:#d3e2f5;font-size:14px;line-height:1.6">A fost trimisă o solicitare prin formularul DFS.</p>
          </td>
          <td width="34%" height="155" valign="bottom" align="right" style="height:155px;overflow:hidden"><img src="${rigUrl}" width="170" height="185" alt="" style="display:block;width:170px;max-width:100%;height:185px;object-fit:cover;object-position:center 24%;border:0;opacity:.2"></td>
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

export default async function handler(request, response) {
  response.setHeader('Cache-Control', 'no-store');
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  if (request.method !== 'POST') return response.status(405).json({ error: 'method' });
  if (!request.headers['content-type']?.startsWith('application/json')) return response.status(415).json({ error: 'content' });
  const originHeader = request.headers.origin;
  const origin = originHeader || `https://${request.headers.host}`;
  try {
    if (originHeader && new URL(originHeader).host !== request.headers.host) {
      return response.status(403).json({ error: 'origin' });
    }
  } catch {
    return response.status(403).json({ error: 'origin' });
  }

  let data;
  try {
    data = typeof request.body === 'string' ? JSON.parse(request.body) : request.body;
  } catch {
    return response.status(400).json({ error: 'invalid' });
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) return response.status(400).json({ error: 'invalid' });
  for (const [field, limit] of Object.entries(limits)) {
    if (typeof data[field] !== 'string' || data[field].length > limit) return response.status(400).json({ error: 'invalid' });
    data[field] = data[field].trim();
  }
  if (data.website || !categories.has(data.category) || !data.name || !data.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return response.status(400).json({ error: 'invalid' });
  }
  const smtpHost = process.env.ZOHO_SMTP_HOST;
  const smtpUser = process.env.ZOHO_SMTP_USER;
  const smtpPass = process.env.ZOHO_SMTP_PASS;
  const smtpFrom = process.env.ZOHO_FROM_EMAIL || smtpUser;
  const smtpPort = Number(process.env.ZOHO_SMTP_PORT || 465);
  if (!smtpHost || !smtpUser || !smtpPass || ![465, 587].includes(smtpPort)) {
    return response.status(503).json({ error: 'email_unconfigured' });
  }
  const requestId = request.headers['idempotency-key'];
  if (typeof requestId !== 'string' || !/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(requestId)) {
    return response.status(400).json({ error: 'invalid' });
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
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      requireTLS: smtpPort === 587,
      auth: { user: smtpUser, pass: smtpPass },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 10000,
    });
    await transporter.sendMail({
      from: { name: 'Deep Foundation Services', address: smtpFrom },
      to: destination,
      replyTo: data.email,
      subject: `Solicitare nouă DFS — ${data.category}`,
      text,
      html: requestEmailHtml(data, origin),
      headers: { 'X-Form-Request-ID': requestId },
    });
    return response.status(200).json({ ok: true });
  } catch (error) {
    console.error('Zoho SMTP delivery failed', {
      code: error?.code,
      responseCode: error?.responseCode,
      command: error?.command,
    });
    return response.status(502).json({ error: 'email_delivery' });
  }
}
