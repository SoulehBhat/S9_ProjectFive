import { Link, useLocation } from "react-router-dom";
import "../components/contact.css";
import profile from "../assets/Omen.jpg";

function Contact() {
  const location = useLocation();

  return (
    <>
      {/* Navbar */}
      <header className="head">
        <nav className="nav">
          <Link to="/">Main</Link>
          <Link to="/home">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact" className="active">Contact</Link>
        </nav>
      </header>

      {/* Page Title */}
      <h1 className="page-title">Contact Profile</h1>

      <div className="contact-container">
        {/* Profile Card */}
        <div className="contact-card">
          <div className="photo-section">
            <img src={profile} alt="Omen" />
          </div>

          <div className="info-s 
          ection">
            <p className="highlight">
              Course: {location.state?.course || "Not Provided"}
            </p>
            <p><span>ID:</span> 2500080092</p>
            <p><span>Name:</span> Omen</p>
            <p><span>Phone:</span> 7889XXXXX</p>
            <p><span>Email:</span> omen999@gmail.com</p>
            <p><span>Department:</span> AI & DS</p>
            <p><span>College:</span> KL University</p>
          </div>
        </div>

        {/* Message Card */}
        <div className="message-card">
          <h2>Send a Message</h2>
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message"></textarea>
          <button>Send Message</button>
        </div>
      </div>
    </>
  );
}

export default Contact;
