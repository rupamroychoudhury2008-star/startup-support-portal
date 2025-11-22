import { useState, useEffect } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:4000");

export default function Chat({ room }) {
  const [msg, setMsg] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.emit("join_room", room);

    socket.on("support_message", (message) => {
      setMessages((prev) => [...prev, message]);
    });

    return () => {
      socket.off("support_message");
    };
  }, []);

  const sendMessage = () => {
    socket.emit("support_message", {
      room,
      from: "user",
      text: msg,
    });
    setMsg("");
  };

  return (
    <div>
      <div
        style={{
          height: "200px",
          overflowY: "auto",
          border: "1px solid #ccc",
          padding: "10px",
        }}
      >
        {messages.map((m, i) => (
          <div key={i}>
            <strong>{m.from}: </strong>
            {m.text}
          </div>
        ))}
      </div>

      <input
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          marginTop: "10px",
        }}
      />

      <button
        onClick={sendMessage}
        style={{
          marginTop: "10px",
          padding: "10px 20px",
          background: "green",
          color: "white",
          border: "none",
        }}
      >
        Send
      </button>
    </div>
  );
}
