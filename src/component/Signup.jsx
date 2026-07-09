import axios from "axios";
import { useState } from "react";

function Signup({ setShowSignup, setShowLogin }) {

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  // Signup API
  const signup = async (e) => {
    e.preventDefault();

    try {

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/user/signup`,
        user
      );

      alert(res.data.message);

      if (res.data.success) {

        setUser({
          name: "",
          email: "",
          password: ""
        });

        setShowSignup(false);
        setShowLogin(true);

      }

    } catch (error) {

      alert("Server Error");

    }
  };

  return (
    <div className="popup">

      <div className="popup-box">

        <button
          className="close-btn"
          onClick={() => setShowSignup(false)}
        >
          ✖
        </button>

        <h2>Create Account</h2>

        <form onSubmit={signup}>

          <p className="switch-text">
            Already have an account?

            <span
              onClick={() => {
                setShowSignup(false);
                setShowLogin(true);
              }}
            >
              Login
            </span>

          </p>

          <input
            type="text"
            name="name"
            placeholder="Name"
            value={user.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={user.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={user.password}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Create Account
          </button>

        </form>

      </div>

    </div>
  );
}

export default Signup;