import { useState } from "react";
import { sendMessage } from "../api/chatApi";

function Chat() {

  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);

  const handleSend = async () => {

    if (!question) return;

    const userMessage = { role: "user", text: question };
    setMessages(prev => [...prev, userMessage]);

    const answer = await sendMessage(question);

    const botMessage = { role: "bot", text: answer };
    setMessages(prev => [...prev, botMessage]);

    setQuestion("");
  };

  return (
    <div>

      <h2>AI Legal Assistant</h2>

      {messages.map((msg, index) => (
        <p key={index}>
          <b>{msg.role === "user" ? "You:" : "Assistant:"}</b> {msg.text}
        </p>
      ))}

      <input
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Ask a legal question"
      />

      <button onClick={handleSend}>Send</button>

    </div>
  );
}

export default Chat;