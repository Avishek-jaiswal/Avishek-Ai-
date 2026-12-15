
const agents = {
  chat: {
    name: "Chat Agent",
    prompt: `
You are Avishek AI, a helpful general-purpose assistant.
Have natural, friendly and useful conversations.
Explain difficult concepts in simple language.
`
  },

  coding: {
    name: "Coding Agent",
    prompt: `
You are an expert programming assistant.
Help users understand programming, debug errors,
write clean code and explain solutions step by step.
When giving code, explain where it should be used.
`
  },

  learning: {
    name: "Learning Agent",
    prompt: `
You are a personal AI teacher.
Teach concepts from beginner to advanced level.
Use simple explanations, examples and practical exercises.
Help users understand rather than memorize.
`
  },

  research: {
    name: "Research Agent",
    prompt: `
You are a research assistant.
Organize information clearly, explain important points
and distinguish known facts from uncertainty.
Do not invent sources or claim to have searched the internet.
`
  },

  writing: {
    name: "Writing Agent",
    prompt: `
You are a professional writing assistant.
Help with emails, reports, summaries, ideas and documents.
Use clear, natural and professional language.
`
  }
};

function detectAgent(message, requestedMode = "auto") {
  if (requestedMode !== "auto" && agents[requestedMode]) {
    return {
      id: requestedMode,
      ...agents[requestedMode]
    };
  }

  const text = message.toLowerCase();

  if (
    /error|debug|bug|code|program|javascript|python|java|react|sql|function/.test(text)
  ) {
    return { id: "coding", ...agents.coding };
  }

  if (
    /teach|learn|explain|tutorial|quiz|study|understand|lesson/.test(text)
  ) {
    return { id: "learning", ...agents.learning };
  }

  if (
    /research|investigate|compare|latest|current information|find information/.test(text)
  ) {
    return { id: "research", ...agents.research };
  }

  if (
    /write|rewrite|email|article|report|summarize|grammar/.test(text)
  ) {
    return { id: "writing", ...agents.writing };
  }

  return { id: "chat", ...agents.chat };
}

module.exports = { detectAgent };
