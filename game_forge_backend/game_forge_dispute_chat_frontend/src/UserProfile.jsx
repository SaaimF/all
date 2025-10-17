import React, { useEffect, useState, useRef } from "react";
import io from "socket.io-client";
import { useParams, useSearchParams } from "react-router-dom";


const socket = io("http://localhost:5000");

const BuyerSellerChat = ({ chatId }) => {
  const [messages, setMessages] = useState([]);
  const { userId } = useParams();
//   const userId = useSearchParams.get("userId");
  const [input, setInput] = useState("");
  const chatEndRef = useRef(null);

  useEffect(() => {
    // Join chat when component mounts
    socket.emit("joinChat", { chatId:1, userId:9 });

    socket.on("joinedChat", () => {
      console.log("Joined chat:", chatId);
    });

    // Receive new messages
    socket.on("chatMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    // Handle server errors
    socket.on("error", (err) => {
      alert(err);
    });

    return () => {
      socket.off("chatMessage");
      socket.off("error");
      socket.off("joinedChat");
    };
  }, [chatId, userId]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (input.trim() === "") return;
    socket.emit("chatMessage", {
      chatId:1,
      senderId: 9,
      message: input,
    });
    setInput("");
  };

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      height: "500px",
      width: "400px",
      border: "1px solid #ccc",
      borderRadius: "8px",
      overflow: "hidden",
      fontFamily: "Arial"
    }}>
      <div style={{
        flex: 1,
        padding: "10px",
        overflowY: "auto",
        backgroundColor: "#f9f9f9"
      }}>
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              marginBottom: "10px",
              textAlign: msg.senderId === userId ? "right" : "left"
            }}
          >
            <div
              style={{
                display: "inline-block",
                padding: "8px 12px",
                borderRadius: "15px",
                backgroundColor: msg.senderId === userId ? "#007bff" : "#e0e0e0",
                color: msg.senderId === userId ? "white" : "black"
              }}
            >
              {msg.message}
            </div>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>
      <div style={{ display: "flex", borderTop: "1px solid #ccc" }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          style={{
            flex: 1,
            padding: "10px",
            border: "none",
            outline: "none"
          }}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          onClick={sendMessage}
          style={{
            padding: "10px 15px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            cursor: "pointer"
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default BuyerSellerChat;