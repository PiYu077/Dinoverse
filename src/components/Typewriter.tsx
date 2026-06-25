import React from "react";
import { Typewriter } from "react-simple-typewriter";

const TypeWriter: React.FC = () => {
  return (
    <h2 className="typewriter">
      <span className="constant-text">I'm a</span>{" "}
      <span className="animated-text">
        <Typewriter
          words={["BCA Student.", "Sports Enthusiast.", "Melophile.", "Web Developer."]}
          loop={true}
          cursor
          cursorStyle="|"
          typeSpeed={70}
          deleteSpeed={50}
          delaySpeed={1500}
        />
      </span>
    </h2>
  );
};

export default TypeWriter;
