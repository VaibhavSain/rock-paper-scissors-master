import React from "react";
import rulesImage from "../assets/image-rules.svg";
import closeBtn from "../assets/icon-close.svg";

function RulesPage({ rules, setRules, audioRef }) {
  const handleClick = () => {
    setRules(!rules);
    audioRef.current.play();
  };
  return (
    <div className="h-[100vh] flex flex-col items-center justify-around z-10 absolute w-[100%] bg-white">
      <h2 className="font-semibold text-4xl ">RULES</h2>
      <img src={rulesImage} alt="rulesImage" />
      <button onClick={handleClick}>
        <img src={closeBtn} alt="closeBtn" />
      </button>
    </div>
  );
}

export default RulesPage;
