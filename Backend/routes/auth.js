const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');
const User = require('../models/user');
const { generateOtp, hashOtp, sendOtpMock } = require('../utils/otp');

const router = express.Router();

const OTP_TTL_MINUTES = 10;
const INITIAL_BALANCE = 300;

const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 30
});

router.use(limiter);

router.post('/register', async (req, res) => {
  try {
    const { name, mobile, email, password, confirmPassword } = req.body;
    if (!name || !mobile || !password || !confirmPassword) return res.status(400).json({ error: 'Missing required fields' });
    if (password !== confirmPassword) return res.status(400).json({ error: 'Passwords do not match' });

    const existing = await User.findOne({ mobile });
    if (existing) return res.status(400).json({ error: 'Mobile already registered' });

    const passwordHash = await bcrypt.hash(password, 10);

    const otp = generateOtp();
    const otpHash = hashOtp(otp);
    const otpExpires = new Date(Date.now() + OTP_TTL_MINUTES * 60 * 1000);

    const user = new User({ name, mobile, email, passwordHash, balance: INITIAL_BALANCE, otpHash, otpExpires });
    await user.save();

    await sendOtpMock({ to: mobile, otp });

    return res.json({ message: 'Registered. OTP sent for verification.' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
});

router.post('/verify-otp', async (req, res) => {
  try {
    const { mobile, otp } = req.body;
    if (!mobile || !otp) return res.status(400).json({ error: 'Missing mobile or otp' });

    const user = await User.findOne({ mobile });
    if (!user) return res.status(404).json({ error: 'User not found' });

    if (user.blockedUntil && user.blockedUntil > new Date()) {
      return res.status(403).json({ error: 'Account blocked. Try later.' });
    }

    if (!user.otpHash || !user.otpExpires || user.otpExpires < new Date()) {
      return res.status(400).json({ error: 'OTP expired or not found. Request new OTP.' });
    }

    const otpHash = hashOtp(otp);
    if (otpHash !== user.otpHash) {
      user.failedOtpAttempts = (user.failedOtpAttempts || 0) + 1;
      if (user.failedOtpAttempts >= 3) {
        user.blockedUntil = new Date(Date.now() + 24 * 60 * 60 * 1000);
      }
      await user.save();
      return res.status(400).json({ error: 'Invalid OTP' });
    }

    user.isVerified = true;
    user.otpHash = undefined;
    user.otpExpires = undefined;
    user.failedOtpAttempts = 0;
    user.blockedUntil = undefined;
    await user.save();

    return res.json({ message: 'Verification successful' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { mobile, otp } = req.body;
    if (!mobile) return res.status(400).json({ error: 'Missing mobile' });

    const user = await User.findOne({ mobile });
    if (!user) return res.status(404).json({ error: 'User not found' });

    if (user.blockedUntil && user.blockedUntil > new Date()) {
      return res.status(403).json({ error: 'Account blocked. Try later.' });
    }

    // If OTP provided, attempt OTP login
    if (otp) {
      if (!user.otpHash || user.otpExpires < new Date()) return res.status(400).json({ error: 'OTP expired or not set' });
      const otpHash = hashOtp(otp);
      if (otpHash !== user.otpHash) {
        user.failedOtpAttempts = (user.failedOtpAttempts || 0) + 1;
        if (user.failedOtpAttempts >= 3) user.blockedUntil = new Date(Date.now() + 24 * 60 * 60 * 1000);
        await user.save();
        return res.status(400).json({ error: 'Invalid OTP' });
      }
      // success
      user.failedOtpAttempts = 0;
      user.otpHash = undefined;
      user.otpExpires = undefined;
      await user.save();

      const token = jwt.sign({ sub: user._id, mobile: user.mobile }, process.env.JWT_SECRET || 'dev-secret', { expiresIn: '7d' });
      return res.json({ message: 'Login successful', token });
    }

    // Otherwise send new OTP for login
    const otpNew = generateOtp();
    user.otpHash = hashOtp(otpNew);
    user.otpExpires = new Date(Date.now() + OTP_TTL_MINUTES * 60 * 1000);
    await user.save();
    await sendOtpMock({ to: user.mobile, otp: otpNew });
    return res.json({ message: 'OTP sent for login' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// Protected route helpers
function authMiddleware(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: 'Missing authorization' });
  const parts = auth.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') return res.status(401).json({ error: 'Invalid authorization format' });
  try {
    const payload = jwt.verify(parts[1], process.env.JWT_SECRET || 'dev-secret');
    req.user = payload;
    return next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

router.get('/profile', authMiddleware, async (req, res) => {
  const user = await User.findById(req.user.sub).select('-otpHash -passwordHash');
  if (!user) return res.status(404).json({ error: 'User not found' });
  return res.json({ user });
});

router.get('/balance', authMiddleware, async (req, res) => {
  const user = await User.findById(req.user.sub).select('balance mobile name');
  if (!user) return res.status(404).json({ error: 'User not found' });
  return res.json({ balance: user.balance });
});

router.post('/resend-otp', async (req, res) => {
  try {
    const { mobile } = req.body;
    if (!mobile) return res.status(400).json({ error: 'Missing mobile' });
    const user = await User.findOne({ mobile });
    if (!user) return res.status(404).json({ error: 'User not found' });
    if (user.blockedUntil && user.blockedUntil > new Date()) return res.status(403).json({ error: 'Account blocked' });
    const otp = generateOtp();
    user.otpHash = hashOtp(otp);
    user.otpExpires = new Date(Date.now() + OTP_TTL_MINUTES * 60 * 1000);
    await user.save();
    await sendOtpMock({ to: user.mobile, otp });
    return res.json({ message: 'OTP resent' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
