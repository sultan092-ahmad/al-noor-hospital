import { useState, useEffect } from "react";

import Navbar from "./component/Navbar";
import Hero from "./component/Hero";
import About from "./component/About";
import Doctors from "./component/Doctors";
import DoctorDetails from "./component/DoctorDetails";
import Appointment from "./component/Appointment";
import Footer from "./component/Footer";
import Login from "./component/Login";
import Signup from "./component/Signup";

import "./App.css";

function App() {

  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  const [darkMode, setDarkMode] = useState(false);

  const [isLogin, setIsLogin] = useState(false);

  useEffect(() => {

    if (localStorage.getItem("token")) {
      setIsLogin(true);
    }

  }, []);

  return (

    <div className={darkMode ? "dark" : ""}>

      <Navbar
  setShowLogin={setShowLogin}
  setShowSignup={setShowSignup}
  darkMode={darkMode}
  setDarkMode={setDarkMode}
  isLogin={isLogin}
  setIsLogin={setIsLogin}
/>
      <Hero />
      {
        showLogin &&
        <Login
  setShowLogin={setShowLogin}
  setShowSignup={setShowSignup}
  setIsLogin={setIsLogin}
/>
      }
      {
        showSignup &&

        <Signup
          setShowSignup={setShowSignup}
          setShowLogin={setShowLogin}
        />
      }
      <About />
      <Doctors />
      <DoctorDetails />
      <Appointment />
      <Footer />
    </div>
  );
}

export default App;