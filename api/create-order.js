const crypto = require('crypto');

const PACKAGES = {
  starter: { name: 'Akaal Tech Starter', amount: 999900 },
  growth: { name: 'Akaal Tech Growth', amount: 2499900 },
  monthly: { name: 'Akaal Tech Monthly', amount: 1499900 },
};

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const keyId = process.env.RAZORPAY_KEY_ID || '';
  const keySecret = process.env.RAZORPAY_KEY_SECRET || '';
  if (!keyId || !keySecret) {
    res.status(500).json({ error: 'Payment not configured' });
    return;
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  const pkgId = body && typeof body.package === 'string' ? body.package : '';
  const pkg = PACKAGES[pkgId];
  if (!pkg) {
    res.status(400).json({ error: 'Invalid package' });
    return;
  }
  if (pkg.amount < 100) {
    res.status(400).json({ error: 'Amount below minimum' });
    return;
  }

  const receipt = `akaal_${Math.floor(Date.now() / 1000)}_${crypto.randomBytes(4).toString('hex')}`;
  const auth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');

  try {
    const r = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${auth}`,
      },
      body: JSON.stringify({
        amount: pkg.amount,
        currency: 'INR',
        receipt,
        notes: { package: pkgId },
      }),
    });

    const data = await r.json().catch(() => ({}));
    if (r.status === 401) {
      res.status(401).json({ error: 'Payment auth failed' });
      return;
    }
    if (!r.ok || !data.id) {
      res.status(500).json({ error: 'Could not create order' });
      return;
    }

    res.status(200).json({
      order_id: data.id,
      amount: data.amount,
      currency: data.currency,
      key_id: keyId,
      name: pkg.name,
    });
  } catch {
    res.status(500).json({ error: 'Could not create order' });
  }
};
