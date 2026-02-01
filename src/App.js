import { useState, useRef } from "react";
import "./App.css";
import Hands from "./components/Hands";
import Rules from "./components/Rules";
import RulesPage from "./components/RulesPage";
import ScoreBoard from "./components/ScoreBoard";
import clickSound from "/home/vaibhav/Desktop/rock-paper-scissors-master/src/assets/mixkit-arcade-game-jump-coin-216.wav";

function App() {
  const [rules, setRules] = useState(false);
  const audioRef = useRef(clickSound);

  return (
    <div className="App  flex relative  flex-col items-center justify-around bg-[#1b2a4b] min-h-[100vh] max-h-[100vh] w-[100%]">
      <audio ref={audioRef} src={clickSound} />
      <ScoreBoard />

      <Hands />
      <Rules audioRef={audioRef} setRules={setRules} rules={rules} />
      {rules ? (
        <RulesPage audioRef={audioRef} rules={rules} setRules={setRules} />
      ) : (
        ""
      )}
    </div>
  );
}

export default App;
