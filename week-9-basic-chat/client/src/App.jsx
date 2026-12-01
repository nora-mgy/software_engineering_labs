import { useState } from "react";
import "./App.css";

export default function App() {
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState([]);

const sendMessage = async () => {
    if (!input.trim()) return;

    // Add the user's message
    setMessages((prev) => [...prev, { sender: "user", text: input }]);

    // Send the message to the backend
    const response = await fetch("http://localhost:3001/api/message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input }),
    });

    // Read the server's response
    const data = await response.json();

    // Add the bot's reply
    setMessages((prev) => [...prev, { sender: "bot", text: data.message }]);

    // Clear the input box
    setInput("");
};

    return (
        <div className="chatbox">
            <h1>Basic Chatbot</h1>
            <div className="message-container">
                {messages.map((m, i) => (
                    <div key={i}>
                        <strong>{m.sender === "user" ? "You" : "Bot"}:</strong> {m.text}
                    </div>
                ))}
            </div>

            <div className="input-container">
                <input
                    type="text"
                    placeholder="Type a message..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="input-box"
                />

                <button onClick={sendMessage}>Send</button>
            </div>
        </div>
    );
}