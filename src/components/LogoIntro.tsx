import React, { useEffect, useState } from "react";

const LogoIntro: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFinished(true);
      onFinish();
    }, 4000); // match your video length

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className={`logo-intro ${finished ? "fade-out" : ""}`}>
      {!finished && (
        <video
          src="intro.mp4"
          autoPlay
          muted
          className="logo-video"
        />
      )}
    </div>
  );
};

export default LogoIntro;
