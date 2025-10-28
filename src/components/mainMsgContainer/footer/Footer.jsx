import "./Footer.css";
import { useState } from "react";
import { Send } from "lucide-react"; // beautiful, sharp icon

function Footer({ user, socket }) {
  const [message, setMessage] = useState("");

  function handleSend() {
    if (!message.trim()) return;

    const msgData = {
      receiverId: user._id,
      content: message,
    };

    socket.emit("send_message", msgData);
    setMessage("");
  }

  return (
    <footer id="msgContainerFooter">
      <input
        type="text"
        placeholder="Type a message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSend()}
      />
      <button onClick={handleSend} className="sendBtn">
        <Send className="sendIcon" />
      </button>
    </footer>
  );
}

export default Footer;
