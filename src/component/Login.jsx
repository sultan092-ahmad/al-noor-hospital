import axios from "axios";
import { useState } from "react";

function Login({
  setShowLogin,
  setShowSignup,
  setIsLogin
}) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async (e) => {
    e.preventDefault();

    try {

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/user/login`,
          {
              email,
              password
  }
);

      if (res.data.success) {
  localStorage.setItem("token", res.data.token);

  setIsLogin(true);   // Login state update
alert("Login Successful ✅");

  setShowLogin(false);
}

    } catch (error) {

      alert("Server Error ❌");
      console.log(error);

    }
  };

  return (

    <div className="popup">

      <div className="popup-box">

        <button
          className="close-btn"
          onClick={() => setShowLogin(false)}
        >
          ✖
        </button>

        <h2>Patient Login</h2>

        <form onSubmit={login}>

          <p className="switch-text">
            Don't have an account?

            <span
              onClick={() => {
                setShowLogin(false);
                setShowSignup(true);
              }}
            >
              Create Account
            </span>

          </p>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">
            Login
          </button>

        </form>

      </div>

    </div>

  );
}

export default Login;