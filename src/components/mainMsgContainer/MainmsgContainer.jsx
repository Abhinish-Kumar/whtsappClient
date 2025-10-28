import Footer from "./footer/Footer";
import Header from "./header/Header";
import MessageContainer from "./messagesContainer/messageContainer";
import "./MainmsgContainer.css";

function MainmsgContainer({ getSelectedUser, socket, onBack }) {
  return (
    <div id="main_msg_container">
      {/* ✅ Use your existing Header component */}
      <Header user={getSelectedUser?.userName} onBack={onBack} />

      {/* === MESSAGES === */}
      <MessageContainer
        socket={socket}
        selecteduser={getSelectedUser?._id}
      />

      {/* === FOOTER === */}
      <Footer user={getSelectedUser} socket={socket} />
    </div>
  );
}

export default MainmsgContainer;
