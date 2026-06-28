const crypto = require('crypto');

function generateOtp(length = 6) {
  const otp = Math.floor(100000 + Math.random() * 900000).toString().slice(0, length);
  return otp;
}

function hashOtp(otp) {
  return crypto.createHash('sha256').update(otp).digest('hex');
}

// Mock sender: in production replace with SMS or email provider
async function sendOtpMock({ to, otp }) {
  console.log(`Mock OTP sent to ${to}: ${otp}`);
  return Promise.resolve();
}

module.exports = { generateOtp, hashOtp, sendOtpMock };
