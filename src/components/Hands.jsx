import React from "react";
import bgTri from "../assets/bg-triangle.svg";
import rock from "../assets/icon-rock.svg";
import paper from "../assets/icon-paper.svg";
import scissor from "../assets/icon-scissors.svg";

function Hands() {
  return (
    <div className="relative ">
      <img className="h-[12rem] w-[17rem]" src={bgTri} alt="triangle" />
      <div className="bg-[#5472f4] flex items-center justify-center absolute rounded-full left-[-2rem] top-[-4rem]  h-[8rem] w-[8rem]">
        <div className="bg-white h-[6rem] flex items-center justify-center rounded-full w-[6rem]">
          <img src={paper} alt="paper" />
        </div>
      </div>
      <div className="bg-[#eea228] flex items-center justify-center absolute rounded-full right-[-2rem] top-[-4rem]  h-[8rem] w-[8rem]">
        <div className="bg-white h-[6rem] flex items-center justify-center rounded-full w-[6rem]">
          <img src={scissor} alt="scissor" />
        </div>
      </div>
      <div className="bg-[#de3a5d] flex items-center justify-center absolute rounded-full left-[4.50rem] top-[6rem]  h-[8rem] w-[8rem]">
        <div className="bg-white h-[6rem] flex items-center justify-center rounded-full w-[6rem]">
          <img src={rock} alt="rock" />
        </div>
      </div>
    </div>
  );
}

export default Hands;
