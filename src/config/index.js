// Configuration settings

const config = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  
  twilio: {
    accountSid: process.env.TWILIO_ACCOUNT_SID,
    authToken: process.env.TWILIO_AUTH_TOKEN,
    phone: process.env.TWILIO_PHONE
  },
  
  // Add more configuration as needed
  // database: {
  //   url: process.env.DATABASE_URL
  // },
};

module.exports = config;

