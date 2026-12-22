const querystring = require('querystring');

function clean(val) {
  return String(val || '')
    .replace(/<[^>]*>/g, '')
    .replace(/[\r\n]+/g, ' ')
    .trim();
}

function parseBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    const ct = (req.headers['content-type'] || '').toLowerCase();
    if (ct.includes('application/json')) {
      try { return JSON.parse(req.body); } catch { return {}; }
    }
    return querystring.parse(req.body);
  }
  return {};
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).send('Method not allowed');
    return;
  }

  const body = parseBody(req);
  if (clean(body.website_url)) {
    res.writeHead(303, { Location: '/contact/?sent=1' });
    res.end();
    return;
  }

  const name = clean(body.name);
  const business = clean(body.business);
  const phone = clean(body.phone);
  const service = clean(body.service);
  const message = String(body.message || '').replace(/<[^>]*>/g, '').trim();

  if (!name || !business || !phone) {
    res.writeHead(303, { Location: '/contact/?error=1' });
    res.end();
    return;
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    res.writeHead(303, { Location: '/contact/?error=config' });
    res.end();
    return;
  }

  const from = process.env.CONTACT_FROM_EMAIL || 'Akaal Tech Website <onboarding@resend.dev>';
  const text = [
    `Name: ${name}`,
    `Business: ${business}`,
    `Phone/WhatsApp: ${phone}`,
    `Service: ${service}`,
    '',
    'Message:',
    message,
  ].join('\n');

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: ['akaaltech7@gmail.com'],
        subject: `New Akaal Tech enquiry: ${business}`,
        text,
      }),
    });

    if (!r.ok) {
      res.writeHead(303, { Location: '/contact/?error=config' });
      res.end();
      return;
    }

    res.writeHead(303, { Location: '/contact/?sent=1' });
    res.end();
  } catch {
    res.writeHead(303, { Location: '/contact/?error=config' });
    res.end();
  }
};
