function Navbar({

  setShowLogin,
  setShowSignup,

  darkMode,
  setDarkMode,

  isLogin,
  setIsLogin

}) {

 const logout = () => {

  localStorage.removeItem("token");

  setIsLogin(false);

  alert("Logout Successful ✅");

  window.location.reload();

};

  return (

    <nav className="navbar">

      <h2>AL-NOOR Hospital</h2>

      <ul>

        <li><a href="#home">Home</a></li>

        <li><a href="#about">About</a></li>

        <li><a href="#doctors">Doctors</a></li>

        <li><a href="#appointment">Appointment</a></li>

        {

          !isLogin ?

          <>

            <li>

              <a
                href="#"
                onClick={(e) => {

                  e.preventDefault();

                  setShowLogin(true);

                  setShowSignup(false);

                }}
              >

                Login

              </a>

            </li>

            <li>

              <a
                href="#"
                onClick={(e) => {

                  e.preventDefault();

                  setShowSignup(true);

                  setShowLogin(false);

                }}
              >

                Create Account

              </a>

            </li>

          </>

          :

          <li>

            <a
              href="#"
              onClick={(e) => {

                e.preventDefault();

                logout();

              }}
            >

              Logout

            </a>

          </li>

        }
      </ul>

    </nav>

  );

}

export default Navbar;