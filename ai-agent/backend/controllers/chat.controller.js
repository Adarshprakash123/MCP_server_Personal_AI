const { processUserInput } = require('../services/ai.service');
const { sendEmail, createCalendarEvent } = require('../services/google.service');
const Log = require('../models/Log');

exports.handleChat = async (req, res, next) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ status: 'error', message: 'Message is required' });
    }

    const aiIntent = await processUserInput(message);
    
    let resultMessage = '';
    
    // Explicit condition check for expected tools as AI shouldn't immediately execute it but backend validates and executes
    if (aiIntent.action === 'send_email') {
      try {
        await sendEmail(aiIntent.data);
        resultMessage = `Email sent to ${aiIntent.data.to}`;
      } catch (err) {
        throw new Error('Failed to send email: ' + err.message);
      }
    } else if (aiIntent.action === 'create_event') {
      try {
        await createCalendarEvent(aiIntent.data);
        resultMessage = `Event created: ${aiIntent.data.title}`;
      } catch (err) {
        throw new Error('Failed to create calendar event: ' + err.message);
      }
    } else {
      throw new Error('Unknown action returned by AI or unsupported intent.');
    }

    const logEntry = new Log({
      userInput: message,
      aiResponse: aiIntent,
      actionPerformed: resultMessage,
    });
    await logEntry.save();

    res.json({
      status: 'success',
      result: resultMessage,
      actionDetails: aiIntent
    });

  } catch (error) {
    console.error('Chat processing error:', error);
    res.status(500).json({ status: 'error', message: error.message || 'Failed to process request' });
  }
};
