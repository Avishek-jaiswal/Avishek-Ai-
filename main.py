
from openai import OpenAI

# Connect to OpenAI
client = OpenAI()

# Ask AI a question
response = client.responses.create(
    model="gpt-4.1-mini",
    input="Explain Agentic AI in simple words."
)

# Print AI response
print(response.output_text)
