const twilio = require('twilio');

// Initialize Twilio client
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const twilioPhone = process.env.TWILIO_PHONE;

if (!accountSid || !authToken || !twilioPhone) {
  console.warn('Warning: Twilio credentials not fully configured. Some features may not work.');
}

const client = twilio(accountSid, authToken);

module.exports = {
  client,
  twilioPhone
};

