const express = require('express');
const router = express.Router();
const twilio = require('twilio');
const { client, twilioPhone } = require('../services/twilio');
const { asyncHandler, formatResponse, formatError } = require('../utils');

/**
 * POST /call/make
 * Make outbound calls via Twilio API
 */
router.post('/make', asyncHandler(async (req, res) => {
  const { to, url, method = 'POST' } = req.body;

  // Validation
  if (!to || !url) {
    return res.status(400).json(formatError('Missing required fields: to and url are required', 400));
  }

  try {
    const call = await client.calls.create({
      url: url, // TwiML URL that tells Twilio what to do when the call is answered
      to: to,
      from: twilioPhone,
      method: method
    });

    res.status(200).json(formatResponse({
      sid: call.sid,
      status: call.status,
      to: call.to,
      from: call.from,
      dateCreated: call.dateCreated
    }, 'Call initiated successfully', 200));
  } catch (error) {
    console.error('Twilio Call Error:', error);
    res.status(500).json(formatError(
      error.message || 'Failed to make call',
      500
    ));
  }
}));

/**
 * POST /call/receive
 * Handle inbound calls via Twilio webhook
 */
router.post('/receive', asyncHandler(async (req, res) => {
  const {
    CallSid,
    AccountSid,
    From,
    To,
    CallStatus,
    Direction
  } = req.body;

  // Log the incoming call
  console.log('Incoming Call:', {
    CallSid,
    From,
    To,
    CallStatus,
    Direction
  });

  // Create TwiML response
  const twiml = new twilio.twiml.VoiceResponse();
  
  // Add your call handling logic here
  // Example: Play a greeting and gather input
  twiml.say('Hello! Thank you for calling. Please hold while we connect you.');
  
  // You can add more TwiML verbs here:
  // twiml.gather() - to collect digits
  // twiml.record() - to record the call
  // twiml.dial() - to connect to another number
  // twiml.hangup() - to end the call

  // Set content type to XML for TwiML
  res.type('text/xml');
  res.send(twiml.toString());
}));

module.exports = router;

