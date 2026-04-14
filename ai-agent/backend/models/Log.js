const mongoose = require('mongoose');

const logSchema = new mongoose.Schema({
  userInput: { type: String, required: true },
  aiResponse: { type: mongoose.Schema.Types.Mixed, required: true },
  actionPerformed: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Log', logSchema);
