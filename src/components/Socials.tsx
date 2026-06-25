import React from "react";
import instagramIcon from "../assets/instagram.png";
import linkedinIcon from "../assets/linkedin.png";
import emailIcon from "../assets/email.png";
import githubIcon from "../assets/github.png";

const Socials: React.FC = () => {
  return (
    <div className="socials">
      <a href="https://instagram.com/piyuheree" target="_blank" rel="noreferrer">
        <img src={instagramIcon} alt="Instagram" className="social-icon" />
      </a>
      <a href="https://www.linkedin.com/in/piyush-deep-799622419" target="_blank" rel="noreferrer">
        <img src={linkedinIcon} alt="LinkedIn" className="social-icon" />
      </a>
      <a href="mailto:piyuhere1029@gmail.com">
        <img src={emailIcon} alt="Email" className="social-icon" />
      </a>
      <a href="https://github.com/piyu077" target="_blank" rel="noreferrer">
        <img src={githubIcon} alt="GitHub" className="social-icon" />
      </a>
    </div>
  );
};

export default Socials;
