import React, { useState, useEffect } from "react";
import LogoIntro from "./components/LogoIntro";
import Sidebar from "./components/Sidebar";
import TypeWriter from "./components/Typewriter";
import AboutMe from "./components/AboutMe";
import Socials from "./components/Socials";
import Divider from "./components/Divider";
import "./style/App.css";

const App: React.FC = () => {
  const [introDone, setIntroDone] = useState(false);
  const [isLandscape, setIsLandscape] = useState(window.innerWidth > window.innerHeight);

  useEffect(() => {
    const handleResize = () => setIsLandscape(window.innerWidth > window.innerHeight);
    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
    };
  }, []);

  if (!isLandscape) {
    alert("This site is optimized for desktop use.\nMobile and tablet versions are currently in development and will be available soon.\nThank you for your patience.");
    window.history.back();
    return null; // prevent rendering the site
  }

  return (
    <div className="app-container">
      {!introDone && <LogoIntro onFinish={() => setIntroDone(true)} />}
      {introDone && (
        <div className="home-screen ease-in">
          <img src="/logo.png" alt="Logo" className="logo top-right" />
          <div className="main-layout">
            <Sidebar />
            <Divider />
            <div className="content">
              <TypeWriter />
              <AboutMe />
            </div>
            <Socials />
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
