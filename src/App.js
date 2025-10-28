import { useState, useEffect } from "react";
import "./App.css";
import MainmsgContainer from "./components/mainMsgContainer/MainmsgContainer";
import SideBar from "./components/sideBar/SideBar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./components/auth/register/Register";
import Login from "./components/auth/login/Login";
import io from "socket.io-client";

const socket = io("https://whatsappserver-e0cb.onrender.com", {
  withCredentials: true,
});

function MainComponent() {
  const [selectedUser, setSelectedUser] = useState("select user");
  const [liveUsers, setLiveUsers] = useState([]); // <-- state to store live users

  useEffect(() => {
    // Listen for liveUsers updates from the server
    socket.on("liveUsers", (users) => {
      console.log("Received live users:", users);
      setLiveUsers(users); // <-- update state
    });

    // Cleanup
    return () => {
      socket.off("liveUsers");
    };
  }, []);

  return (
    <div className="App">
      <div
        className={`sidebarContainer ${
          selectedUser ? "hideOnMobile" : "showOnMobile"
        }`}
      >
        <SideBar selectUser={setSelectedUser} liveUsers={liveUsers} />
      </div>

      <div
        className={`mainContainer ${
          selectedUser ? "showOnMobile" : "hideOnMobile"
        }`}
      >
        {selectedUser ? (
          <MainmsgContainer
            getSelectedUser={selectedUser}
            socket={socket}
            onBack={() => setSelectedUser(null)}
          />
        ) : (
          <div className="noChatSelected">
            <h2>Select a user to start chatting</h2>
          </div>
        )}
      </div>
    </div>
  );
}

function App() {
  useEffect(() => {
    socket.on("connect", () => {
      console.log("Connected! Socket ID:", socket.id);
    });

    socket.on("welcome", (msg) => {
      console.log(msg);
    });

    // Cleanup
    return () => {
      socket.off("connect");
      socket.off("welcome");
    };
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<MainComponent />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
