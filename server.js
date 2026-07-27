const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 3000;

// Simple in-memory OTP store for demo purposes
const otps = new Map(); // mobile -> { otp, expires }

function generateOtp() {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

app.post('/api/send-otp', (req, res) => {
  const { mobile } = req.body;
  if (!mobile || !/^\d{10}$/.test(mobile)) {
    return res.status(400).json({ success: false, message: 'Invalid mobile' });
  }
  const otp = generateOtp();
  const expires = Date.now() + 5 * 60 * 1000; // 5 minutes
  otps.set(mobile, { otp, expires });
  console.log(`Demo OTP for ${mobile}: ${otp}`);
  return res.json({ success: true, message: 'OTP sent (demo)' });
});

app.post('/api/verify-otp', (req, res) => {
  const { mobile, otp } = req.body;
  if (!mobile || !otp) return res.status(400).json({ success: false, message: 'Missing fields' });
  const record = otps.get(mobile);
  if (!record) return res.status(400).json({ success: false, message: 'No OTP requested for this number' });
  if (Date.now() > record.expires) {
    otps.delete(mobile);
    return res.status(400).json({ success: false, message: 'OTP expired' });
  }
  if (record.otp !== otp) return res.status(400).json({ success: false, message: 'Incorrect OTP' });
  otps.delete(mobile);
  // For demo, return a fake token
  return res.json({ success: true, token: 'demo-token-123', message: 'Login successful (demo)' });
});

app.post('/api/google', (req, res) => {
  // Demo endpoint — in production you'd implement OAuth flow
  return res.json({ success: true, token: 'demo-google-token', message: 'Google login (demo)'});
});

app.post('/api/register', (req, res) => {
  // Simple demo register endpoint
  const { mobile } = req.body;
  console.log('Register (demo) for', mobile || 'n/a');
  return res.json({ success: true, message: 'Register (demo) — account created' });
});

app.listen(PORT, () => {
  console.log(`Demo auth server running on http://localhost:${PORT}`);
});
