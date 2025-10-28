import "./Users.css";

function Users({ selectUser,liveUsers }) {

  return (
    <div id="usersList">
      {liveUsers.map((user, index) => (
        <div
          key={index}
          className="singleUser"
          onClick={() => selectUser(user)}
        >
          <div>
            <div className="avatar">{user.userName.charAt(0)}</div>
            <p>{user.userName}</p>
          </div>
          <span className={user.isActive ? "active" : "inactive"}></span>
        </div>
      ))}
    </div>
  );
}

export default Users;
