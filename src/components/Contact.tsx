import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:hemanthsriparthi@gmail.com" data-cursor="disable">
                hemanthsriparthi@gmail.com
              </a>
            </p>
            <h4>Education</h4>
            <p>
              B.Tech — Seshadri Rao Gudlavalleru Engineering College
              <br />
              <span style={{ color: "var(--textSubtle)", fontSize: "0.85em" }}>2019 – 2022 · Gudlavalleru, India</span>
            </p>
          </div>
          <div className="contact-box">
            <h4>Connect</h4>
            <a
              href="https://linkedin.com/in/hemanth-sriparthi/"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <a
              href="tel:+917095281716"
              data-cursor="disable"
              className="contact-social"
            >
              +91 7095281716 <MdArrowOutward />
            </a>
            <a
              href="https://maps.google.com/?q=Hyderabad,India"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Hyderabad, India <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Hemanth Sriparthi</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
