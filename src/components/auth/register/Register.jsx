import { useState } from "react";
import "./Register.css";

function Register() {
  const [userData, setUserData] = useState({
    userName: "",
    email: "",
    password: "",
  });

  const [responseMessage, setResponseMessage] = useState(""); // message to show
  const [isSuccess, setIsSuccess] = useState(false); // success or failure

  function handleChange(e) {
    const { name, value } = e.target;
    setUserData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const res = await fetch("https://whatsappserver-e0cb.onrender.com/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });

      const data = await res.json();

      if (res.ok) {
        // success
        setResponseMessage(data.message || "Registration successful!");
        setIsSuccess(true);
        setUserData({ userName: "", email: "", password: "" }); // clear form
      } else {
        // failure
        setResponseMessage(data.message || "Registration failed!");
        setIsSuccess(false);
      }
    } catch (error) {
      setResponseMessage("Server error! Please try again.");
      setIsSuccess(false);
    }
  }

  return (
    <div id="register">
  <form onSubmit={handleSubmit}>
  <h2>Register</h2> {/* ✅ Add this line */}
  <input
    type="text"
    placeholder="Enter your Name"
    onChange={handleChange}
    value={userData.userName}
    name="userName"
  />
  <input
    type="email"
    placeholder="Enter your email"
    onChange={handleChange}
    value={userData.email}
    name="email"
  />
  <input
    type="password"
    placeholder="Enter your Password"
    onChange={handleChange}
    value={userData.password}
    name="password"
  />
  <button type="submit">Submit</button>
   {responseMessage && (
        <p
          style={{
            color: isSuccess ? "green" : "red",
            marginTop: "10px",
            fontWeight: "bold",
          }}
        >
          {responseMessage}
        </p>
      )}
</form>

     
    </div>
  );
}

export default Register;
