
const OLLAMA_URL =
  process.env.OLLAMA_URL || "http://localhost:11434";

const MODEL =
  process.env.OLLAMA_MODEL || "llama3.2:3b";

async function generateAIResponse(message, agent) {
  const response = await fetch(`${OLLAMA_URL}/api/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        {
          role: "system",
          content: agent.prompt
        },
        {
          role: "user",
          content: message
        }
      ],
      stream: false
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Ollama error: ${errorText}`);
  }

  const data = await response.json();

  return data.message.content;
}

module.exports = { generateAIResponse };
