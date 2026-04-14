const { OpenAI } = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function processUserInput(text) {
  const systemDate = new Date().toString();
  const prompt = `Current System Date and Time Context: ${systemDate}

User input: ${text}`;

  const tools = [
    {
      type: "function",
      function: {
        name: "send_email",
        description: "Send an email to a specific user",
        parameters: {
          type: "object",
          properties: {
            to: { type: "string", description: "The recipient email address" },
            subject: { type: "string", description: "The subject of the email" },
            body: { type: "string", description: "The main content of the email" }
          },
          required: ["to", "subject", "body"]
        }
      }
    },
    {
      type: "function",
      function: {
        name: "create_event",
        description: "Schedule a calendar event or meeting",
        parameters: {
          type: "object",
          properties: {
            title: { type: "string", description: "Title or summary of the meeting" },
            startTime: { type: "string", description: "Start time in ISO format (e.g. 2026-04-15T10:00:00Z). If relative time like tomorrow 5pm is used, convert it to an exact ISO time if possible." },
            endTime: { type: "string", description: "End time in ISO format. Default to 1 hour after startTime if not specified." },
            attendees: { type: "array", items: { type: "string" }, description: "List of attendee email addresses" }
          },
          required: ["title", "startTime", "endTime"]
        }
      }
    }
  ];

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: "system", content: "You are an AI assistant that maps user requests to specific tool actions." },
      { role: "user", content: prompt }
    ],
    tools: tools,
    tool_choice: "required",
  });

  const message = response.choices[0].message;

  if (message.tool_calls && message.tool_calls.length > 0) {
    const toolCall = message.tool_calls[0];
    const args = JSON.parse(toolCall.function.arguments);
    return {
      action: toolCall.function.name,
      data: args
    };
  }

  throw new Error("Could not determine intent from user input.");
}

module.exports = {
  processUserInput,
};
