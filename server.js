// server.js — Unit-based Order Email System
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 4000;

// =================== MIDDLEWARE ===================
app.use(cors({ origin: ['http://127.0.0.1:5500', 'http://localhost:5500'] }));
app.use(express.json());
app.use(rateLimit({ windowMs: 60 * 1000, max: 30 }));

// =================== UNIT CONFIG ===================
const UNITS = [
  { id: 'hort', title: 'Horticulture Unit', email: 'majjiharika98@gmail.com', phone: '8639494518' },
  { id: 'mush', title: 'Mushroom Unit', email: 'avinashgoud565@gmail.com', phone: '9492390433' },
  { id: 'vermi', title: 'Vermi Compost Unit', email: '', phone: ' 94913 71218' },
  { id: 'bio', title: 'Bio Fertilizers Unit', email: 'kumarjarupati@gmail.com', phone: '9182949194' },
  { id: 'corn', title: 'Sweet Corn Unit', email: '-ammupranitha40@gmail.com', phone: '63045 48167' },
  { id: 'med', title: 'Medicinal & Aroma Plants', email: 'akashsahaemailid@gmail.com' , phone: '98498 57995'},
  { id: 'soil', title: 'Soil Health Management', email: 'yeshwanth3851@gmail.com', phone: '+918341024507' },
];

// =================== VALIDATION ===================
function validate(body) {
  const { name, email, phone, district, address, pincode, country, unitId, unitsInOrder } = body;

  // accept either a single unitId or an array of unitsInOrder
  const hasUnits = (unitId && String(unitId).trim()) || (Array.isArray(unitsInOrder) && unitsInOrder.length > 0);

  if (!name || !email || !phone || !district || !address || !pincode || !country || !hasUnits) {
    return { ok: false, msg: 'Please fill all required fields.' };
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) return { ok: false, msg: 'Invalid email address.' };
  if (!/^[\d+\-\s]{6,20}$/.test(phone)) return { ok: false, msg: 'Invalid phone number.' };

  return { ok: true };
}

// =================== SMTP TRANSPORT ===================
function buildTransporter() {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    throw new Error('SMTP env variables missing.');
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 465),
    secure: Number(process.env.SMTP_PORT || 465) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
}

let transporter;

try {
  transporter = buildTransporter();
  transporter.verify()
    .then(() => console.log('✅ SMTP OK'))
    .catch(err => console.error('❌ SMTP Verify Failed:', err.message));
} catch (err) {
  console.error('❌ Transporter Build Failed:', err.message);
}

// =================== CHECKOUT API ===================
app.post('/api/checkout', async (req, res) => {
  try {
    const valid = validate(req.body);
    if (!valid.ok) return res.status(400).json({ ok: false, error: valid.msg });

    const {
      name, email, phone, district, address, pincode,
      country, unitId, unitsInOrder = [], cart = []
    } = req.body;

    // Determine recipient unit emails — support single unitId or multiple unitsInOrder
    const unitIds = (Array.isArray(unitsInOrder) && unitsInOrder.length) ? unitsInOrder.slice() : (unitId ? [unitId] : []);

    const targetUnits = unitIds
      .map(uid => UNITS.find(u => u.id === uid))
      .filter(Boolean);

    const unitEmails = targetUnits.map(u => u.email).filter(Boolean);

    if (unitEmails.length === 0) {
      return res.status(400).json({ ok: false, error: 'No unit emails configured for selected units' });
    }

    // =================== UNIT ADMIN EMAIL ===================
    const adminHtml = `
      <h2>New Order Received</h2>
      <p><strong>Units:</strong> ${targetUnits.map(u=>u.title).join(', ')}</p>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
      <p><strong>District:</strong> ${escapeHtml(district)}</p>
      <p><strong>Pincode:</strong> ${escapeHtml(pincode)}</p>
      <p><strong>Country:</strong> ${escapeHtml(country)}</p>
      <p><strong>Address:</strong><br/>${escapeHtml(address)}</p>

      <h3>Order Items</h3>
      <ul>
        ${cart.map(i =>
          `<li>${escapeHtml(i.name || '')} — Qty: ${Number(i.qty || 0)} — ₹${Number(i.price || 0)}</li>`
        ).join('')}
      </ul>
      <p>-- End of Order --</p>
    `;

    const adminInfo = await transporter.sendMail({
      from: process.env.FROM_ADDRESS,
      to: [...unitEmails, process.env.ORDER_RECEIVER].filter(Boolean), // send to all unit emails + main admin
      subject: `New Order — ${targetUnits.map(u=>u.title).join(', ')}`,
      html: adminHtml
    });

    console.log('✅ Unit/Admin email sent:', adminInfo.messageId);

    // =================== CUSTOMER CONFIRMATION EMAIL ===================
    let customerResult = { ok: false };

    try {
      const unitNames = targetUnits.map(u => u.title).join(', ');
      const custHtml = `
        <p>Hi ${escapeHtml(name)},</p>
        <p>Your order has been successfully received for:</p>
        <p><strong>${escapeHtml(unitNames)}</strong></p>

        <h3>Order Items</h3>
        <ul>
          ${cart.map(i =>
            `<li>${escapeHtml(i.name || '')} — Qty: ${Number(i.qty || 0)} — ₹${Number(i.price || 0)}</li>`
          ).join('')}
        </ul>

        <p>We will contact you shortly for confirmation.</p>
        <p>Thank you for shopping with us! 🌿</p>
      `;

      const custInfo = await transporter.sendMail({
        from: process.env.FROM_ADDRESS,
        to: email,
        subject: `Order Confirmation — ${unitNames}`,
        html: custHtml
      });

      console.log('✅ Customer email sent:', custInfo.messageId);
      customerResult.ok = true;

    } catch (cerr) {
      console.error('❌ Customer email failed:', cerr.message);
      customerResult.err = cerr.message;
    }

    // =================== RESPONSE ===================
    return res.json({
      ok: true,
      units: targetUnits.map(u => u.title),
      admin: { sent: true },
      customer: customerResult
    });

  } catch (err) {
    console.error('❌ Checkout Error:', err.message);
    return res.status(500).json({
      ok: false,
      error: err.message || 'Server Error'
    });
  }
});

// =================== HTML ESCAPE ===================
function escapeHtml(s) {
  if (s == null) return '';
  return String(s).replace(/[&<>"']/g, m =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m])
  );
}

// =================== SERVER START ===================
app.listen(PORT, () =>
  console.log(`✅ Backend running at http://localhost:${PORT}`)
);
