import React from "react";
import logo from "../assets/logo.svg";

function ScoreBoard() {
  return (
    <div className="relative pl-2 pt-[.50rem] h-[6rem] flex flex-row  w-[80%] border-2 border-[#5f6f89] ">
      <img className="h-[4.50rem]" src={logo} alt="logo" />
      <div className="bg-white absolute right-[1rem] flex pt-1 flex-col items-center h-[4.80rem] rounded-md w-[5.50rem]">
        <p className="text-sm">SCORE</p>
        <h1 className="font-semibold text-5xl">12</h1>
      </div>
    </div>
  );
}

export default ScoreBoard;
