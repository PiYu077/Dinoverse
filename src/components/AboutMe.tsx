import React from "react";

const AboutMe: React.FC = () => {
  const handleClick = () => {
    alert("This feature is currently under development.\nIt will be available in a future release.");
  };


  return (
    <div className="about-me">
      <p>
        Hello Guys, I'm PIYUSH DEEP, aka DINO. I'm a student at ARKA JAIN
        University, pursuing BCA (Cyber Security). I enjoy collecting hobbies,
        and one of those is coding. I love solving mental puzzles, diving into
        tactical video games, staying active with outdoor sports, sketching
        portraits, and playing musical instruments. These passions keep me
        curious, creative, and always learning something new.
      </p>

      <div className="about-buttons">
        <button onClick={handleClick} className="btn cv-btn">Download CV</button>
        <button onClick={handleClick} className="btn explore-btn">Explore</button>
      </div>
    </div>
  );
};

export default AboutMe;
