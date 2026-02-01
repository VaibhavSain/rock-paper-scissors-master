import React from "react";

function Rules({ rules, setRules, audioRef }) {
  const handleButton = () => {
    setRules(!rules);
    audioRef.current.play();
  };
  return (
    <div>
      <button
        onClick={handleButton}
        className="border pl-10 pr-10 rounded-md pt-2 pb-2 font-medium text-white"
      >
        RULES
      </button>
    </div>
  );
}

export default Rules;
