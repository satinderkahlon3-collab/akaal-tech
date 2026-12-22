const crypto = require('crypto');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const keySecret = process.env.RAZORPAY_KEY_SECRET || '';
  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }

  const order = body && typeof body.razorpay_order_id === 'string' ? body.razorpay_order_id : '';
  const pay = body && typeof body.razorpay_payment_id === 'string' ? body.razorpay_payment_id : '';
  const sig = body && typeof body.razorpay_signature === 'string' ? body.razorpay_signature : '';

  if (!order || !pay || !sig || !keySecret) {
    res.status(400).json({ success: false, error: 'Missing fields' });
    return;
  }

  const expected = crypto
    .createHmac('sha256', keySecret)
    .update(`${order}|${pay}`)
    .digest('hex');

  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(sig, 'utf8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    res.status(400).json({ success: false, error: 'Signature mismatch' });
    return;
  }

  res.status(200).json({ success: true, payment_id: pay, order_id: order });
};
