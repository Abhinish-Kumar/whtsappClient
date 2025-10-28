import "./Header.css";

function Header({ user, onBack }) {
  return (
    <header id="msgContainerHeader">
      {/* 👇 Back button - only visible on mobile */}
      <button className="backBtn" onClick={onBack}>
        ←
      </button>

      {/* User Name */}
      <p className="chat-user-name">{user || "Select a user"}</p>
    </header>
  );
}

export default Header;
