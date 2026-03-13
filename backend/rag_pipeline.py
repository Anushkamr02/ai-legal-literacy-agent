from vector_store import retrieve_documents
from groq import Groq

# Add your Groq API key here
client = Groq(api_key="your_key")


def generate_answer(question):

    # Retrieve relevant legal documents from vector DB
    docs = retrieve_documents(question)

    context = "\n".join([doc["content"] for doc in docs])

    prompt = f"""
You are an assistant helping women understand legal rights in India.

Context:
{context}

Question:
{question}

Explain the law in simple language.
Mention the law name if available.
Add a disclaimer that this is legal information, not legal advice.
"""

    # Call Groq API instead of OpenAI
    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[
            {"role": "system", "content": "You are a helpful legal literacy assistant."},
            {"role": "user", "content": prompt}
        ]
    )

    answer = response.choices[0].message.content

    return answer