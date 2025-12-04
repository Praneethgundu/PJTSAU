// server.js — Checkout + admin + customer confirmation
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 4000;

// CORS (allow your dev origin)
app.use(cors({ origin: ['http://127.0.0.1:5500', 'http://localhost:5500'] }));
app.use(express.json());
app.use(rateLimit({ windowMs: 60*1000, max: 30 }));

// Basic validation
function validate(body){
  const { name, email, phone, district, address, pincode, country } = body;
  if(!name || !email || !phone || !district || !address || !pincode || !country) {
    return { ok:false, msg: 'Please fill all required fields.' };
  }
  if(!/^\S+@\S+\.\S+$/.test(email)) return { ok:false, msg:'Invalid email address.' };
  if(!/^[\d+\-\s]{6,20}$/.test(phone)) return { ok:false, msg:'Invalid phone number.' };
  return { ok:true };
}

function buildTransporter(){
  if(!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS){
    throw new Error('SMTP env variables missing.');
  }
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 465),
    secure: Number(process.env.SMTP_PORT||465) === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
}

let transporter;
try {
  transporter = buildTransporter();
  transporter.verify().then(()=> console.log('SMTP OK')).catch(err=>{
    console.error('SMTP verify failed:', err && err.message ? err.message : err);
  });
} catch(err) {
  console.error('Transporter build failed:', err && err.message ? err.message : err);
}

app.post('/api/checkout', async (req, res) => {
  try {
    const valid = validate(req.body);
    if(!valid.ok) return res.status(400).json({ ok:false, error: valid.msg });

    const { name, email, phone, district, address, pincode, country, cart = [] } = req.body;

    // Build admin email
    const adminHtml = `
      <h2>New COD Order</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}<br/>
      <strong>Email:</strong> ${escapeHtml(email)}<br/>
      <strong>Phone:</strong> ${escapeHtml(phone)}<br/>
      <strong>District:</strong> ${escapeHtml(district)}<br/>
      <strong>Pincode:</strong> ${escapeHtml(pincode)}<br/>
      <strong>Country:</strong> ${escapeHtml(country)}</p>
      <p><strong>Address:</strong><br/>${escapeHtml(address)}</p>
      <h3>Items</h3>
      <ul>${cart.map(i => `<li>${escapeHtml(i.name || '')} — qty:${Number(i.qty||0)} — ₹${Number(i.price||0)}</li>`).join('')}</ul>
      <p>-- End of message</p>
    `;

    // Send admin order email
    const adminInfo = await transporter.sendMail({
      from: process.env.FROM_ADDRESS || process.env.SMTP_USER,
      to: process.env.ORDER_RECEIVER,
      subject: `New COD Order — ${name} (${phone})`,
      html: adminHtml,
      text: `Order from ${name} (${phone}) — items: ${cart.map(i=>`${i.name} x ${i.qty}`).join(', ')}`
    });

    console.log('Admin email sent:', adminInfo.messageId || adminInfo.response);

    // Try to send confirmation email to customer
    let customerResult = { ok:false, err:null };
    try {
      const custHtml = `
        <p>Hi ${escapeHtml(name)},</p>
        <p>Thanks — we received your order. Our team will contact you to confirm delivery. Below are the details we received:</p>
        <ul>
          <li><strong>Phone:</strong> ${escapeHtml(phone)}</li>
          <li><strong>District:</strong> ${escapeHtml(district)}</li>
          <li><strong>Pincode:</strong> ${escapeHtml(pincode)}</li>
          <li><strong>Address:</strong> ${escapeHtml(address)}</li>
        </ul>
        <h3>Your Items</h3>
        <ul>${cart.map(i => `<li>${escapeHtml(i.name || '')} — qty:${Number(i.qty||0)} — ₹${Number(i.price||0)}</li>`).join('')}</ul>
        <p>We will contact you with payment and delivery information.</p>
      `;
      const custInfo = await transporter.sendMail({
        from: process.env.FROM_ADDRESS || process.env.SMTP_USER,
        to: email,
        subject: `Order confirmation — ${name}`,
        html: custHtml,
        text: `Thanks ${name}. We received your order. Items: ${cart.map(i=>`${i.name} x ${i.qty}`).join(', ')}`
      });
      customerResult.ok = true;
      console.log('Customer email sent:', custInfo.messageId || custInfo.response);
    } catch(cerr){
      console.error('Customer email send failed:', cerr && cerr.message ? cerr.message : cerr);
      customerResult.err = (cerr && cerr.message) ? cerr.message : String(cerr);
    }

    // return results to client
    return res.json({
      ok: true,
      admin: { sent: true, id: adminInfo.messageId || adminInfo.response },
      customer: customerResult
    });
  } catch(err){
    console.error('Checkout error:', err && err.message ? err.message : err);
    return res.status(500).json({ ok:false, error: (err && err.message) ? err.message : 'Server error' });
  }
});

// basic escape helper
function escapeHtml(s){ if(s==null) return ''; return String(s).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }

app.listen(PORT, () => console.log(`Backend running at http://localhost:${PORT}`));
