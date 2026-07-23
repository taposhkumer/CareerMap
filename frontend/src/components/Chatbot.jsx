import { useState, useRef, useEffect } from "react";
import { API_BASE_URL } from "../config/api";

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi! I am your Career Assistant 🤖. Ask me anything about this career." }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Scroll to bottom whenever messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/chat/AI`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input })
      });

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let botMessage = { sender: "bot", text: "" };

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        chunk.split("\n").forEach(line => {
          if (line.startsWith("data: ")) {
            const dataStr = line.replace("data: ", "").trim();
            if (dataStr === "[DONE]") return;
            try {
              const dataObj = JSON.parse(dataStr);
              if (dataObj.response) {
                botMessage.text += dataObj.response;
                setMessages(prev => {
                  const newMessages = [...prev];
                  // Update last bot message or append new
                  if (newMessages[newMessages.length - 1].sender === "bot" && newMessages[newMessages.length - 1].text.startsWith(botMessage.text.slice(0, 5))) {
                    newMessages[newMessages.length - 1].text = botMessage.text;
                  } else {
                    newMessages.push({ ...botMessage });
                  }
                  return newMessages;
                });
              }
            } catch (e) { console.error(e); }
          }
        });
      }

    } catch (error) {
      console.error(error);
      setMessages(prev => [
        ...prev,
        { sender: "bot", text: "Oops! Something went wrong. Try again later." }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div className="fixed bottom-6 right-6 w-80 md:w-96 bg-white shadow-2xl rounded-2xl flex flex-col z-50">
      <div className="bg-green-500 text-white p-4 rounded-t-2xl font-bold">
        Career Chatbot
      </div>

      <div className="flex-1 p-4 overflow-y-auto max-h-96 space-y-2">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`px-4 py-2 rounded-lg max-w-[80%] ${
              msg.sender === "bot"
                ? "bg-green-100 text-green-900 self-start"
                : "bg-gray-200 text-gray-900 self-end"
            }`}
          >
            {msg.text}
          </div>
        ))}
        {loading && (
          <div className="px-4 py-2 rounded-lg max-w-[80%] bg-green-100 text-green-900 self-start animate-pulse">
            Typing...
          </div>
        )}
        <div ref={messagesEndRef}></div>
      </div>

      <div className="flex border-t p-2 rounded-b-2xl">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your message..."
          className="flex-1 px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
        />
        <button
          onClick={handleSend}
          className="ml-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl font-semibold transition"
        >
          Send
        </button>
      </div>
    </div>
  );
}
