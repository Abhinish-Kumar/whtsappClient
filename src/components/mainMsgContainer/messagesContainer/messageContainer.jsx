import { useEffect, useRef, useState } from "react";
import "./messageContainer.css";

function MessageContainer({ socket, selecteduser }) {
  const [messages, setMessages] = useState([]);
  const [currentUserId, setCurrentUserId] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    socket.emit("get_user");
    const handleUserInfo = (user) => setCurrentUserId(user.id);
    socket.on("user_info", handleUserInfo);
    return () => socket.off("user_info", handleUserInfo);
  }, [socket]);

  useEffect(() => {
    if (!currentUserId || !selecteduser) return;
    setMessages([]);
    socket.emit("get_chat_messages", { user1: currentUserId, user2: selecteduser });
  }, [selecteduser, currentUserId, socket]);

  useEffect(() => {
    if (!currentUserId || !selecteduser) return;

    const handleMessagesUpdate = (allMessages) => {
      const filtered = allMessages.filter(
        (msg) =>
          (msg.senderId === currentUserId && msg.receiverId === selecteduser) ||
          (msg.senderId === selecteduser && msg.receiverId === currentUserId)
      );
      setMessages(filtered);
    };

    const handleReceiveMessage = (msg) => {
      if (
        (msg.senderId === currentUserId && msg.receiverId === selecteduser) ||
        (msg.senderId === selecteduser && msg.receiverId === currentUserId)
      ) {
        setMessages((prev) => [...prev, msg]);
      }
    };

    const handleMessageSent = (msg) => {
      if (msg.senderId === currentUserId && msg.receiverId === selecteduser) {
        setMessages((prev) => [...prev, msg]);
      }
    };

    const handleStatusUpdate = ({ messageId, status }) => {
      setMessages((prev) =>
        prev.map((m) => (m._id === messageId ? { ...m, status } : m))
      );
    };

    socket.on("messages_updated", handleMessagesUpdate);
    socket.on("receive_message", handleReceiveMessage);
    socket.on("message_sent", handleMessageSent);
    socket.on("message_status_update", handleStatusUpdate);

    return () => {
      socket.off("messages_updated", handleMessagesUpdate);
      socket.off("receive_message", handleReceiveMessage);
      socket.off("message_sent", handleMessageSent);
      socket.off("message_status_update", handleStatusUpdate);
    };
  }, [socket, selecteduser, currentUserId]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    if (!currentUserId || !selecteduser || messages.length === 0) return;
    const unreadMessages = messages.filter(
      (msg) =>
        msg.senderId === selecteduser &&
        msg.receiverId === currentUserId &&
        msg.status !== "read"
    );
    unreadMessages.forEach((msg) =>
      socket.emit("message_read", { messageId: msg._id })
    );
  }, [selecteduser, currentUserId, messages, socket]);

  const renderTick = (status) => {
    switch (status) {
      case "sent":
        return "✓";
      case "delivered":
        return "✓✓";
      case "read":
        return <span style={{ color: "#00c8ff" }}>✓✓</span>;
      default:
        return "";
    }
  };

  return (
    <div id="containsMessage" ref={containerRef}>
      {messages.map((msg) => (
        <div
          key={msg._id}
          className={`message-bubble ${
            msg.senderId === currentUserId ? "sent" : "received"
          }`}
        >
          <div className="message-content">{msg.content}</div>
          <div className="message-status">
            {msg.senderId === currentUserId && renderTick(msg.status)}
          </div>
        </div>
      ))}
    </div>
  );
}

export default MessageContainer;
