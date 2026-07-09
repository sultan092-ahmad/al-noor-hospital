import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";
function Footer() {
  return (
    <footer className="footer">

      <h2>AL-NOOR Hospital</h2>

      <p>Quality Healthcare For Everyone</p>

      <div className="footer-info">

        <p>📧 Email : alnoorhospital@gmail.com</p>

        <p>📞 Phone : +91 9801283228</p>

        <p>📍 Address : Jhajjar, Haryana, India</p>

      </div>

      <div className="social-icons">

        <a href="https://instagram.com/code_with_sultan" target="_blank">
        <FaInstagram />
        </a>

        <a href="https://www.linkedin.com/in/sultan-ahmad-7b0b673b1" target="_blank">
          <FaLinkedin />
        </a>

        <a href="https://github.com/sultan092-ahmad" target="_blank">
          <FaGithub />
        </a>

      </div>

      <hr />

      <p className="copy">
        © 2026 AL-NOOR Hospital | All Rights Reserved
      </p>

    </footer>
  );
}

export default Footer;