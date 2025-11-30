const express = require('express');
const router = express.Router();
const { client, twilioPhone } = require('../services/twilio');
const { asyncHandler, formatResponse, formatError } = require('../utils');

/**
 * POST /sms/send
 * Send SMS using Twilio API
 */
router.post('/send', asyncHandler(async (req, res) => {
  const { to, message } = req.body;

  // Validation
  if (!to || !message) {
    return res.status(400).json(formatError('Missing required fields: to and message are required', 400));
  }

  try {
    const result = await client.messages.create({
      body: message,
      from: twilioPhone,
      to: to
    });

    res.status(200).json(formatResponse({
      sid: result.sid,
      status: result.status,
      to: result.to,
      from: result.from,
      body: result.body,
      dateCreated: result.dateCreated
    }, 'SMS sent successfully', 200));
  } catch (error) {
    console.error('Twilio SMS Error:', error);
    res.status(500).json(formatError(
      error.message || 'Failed to send SMS',
      500
    ));
  }
}));

/**
 * POST /sms/receive
 * Handle inbound SMS via Twilio webhook
 */
router.post('/receive', asyncHandler(async (req, res) => {
  const {
    MessageSid,
    AccountSid,
    From,
    To,
    Body,
    NumMedia
  } = req.body;

  // Log the incoming SMS
  console.log('Incoming SMS:', {
    MessageSid,
    From,
    To,
    Body,
    NumMedia
  });

  // Process the incoming SMS
  // Add your business logic here
  
  // Respond with TwiML (optional - for auto-reply)
  // For now, just acknowledge receipt
  res.status(200).json(formatResponse({
    messageSid: MessageSid,
    from: From,
    to: To,
    body: Body,
    received: true
  }, 'SMS received successfully', 200));
}));

module.exports = router;

