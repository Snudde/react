

import { useState, useEffect } from 'react'
import './App.css'

type gameState = "idle" | "waiting" | "ready" | "result" | "tooEarly";

function App() {

const [gameState, setGameState] = useState<gameState>("idle");
const [startTime, setStartTime] = useState<number | null>(null);
const [reactionTime, setReactionTime] = useState<number | null>(null);
const [highScore, setHighScore] = useState<number | null>(null);

  useEffect(() => {
    let timer: number | undefined;

    if (gameState === "waiting") {
      const randomDelay = Math.floor(Math.random() * 3000) + 2000;
      timer = setTimeout(() => {
        setGameState("ready");
        setStartTime(Date.now());
      }, randomDelay);
    }

   return () => clearTimeout(timer);  

}, [gameState])



const handleClick = () => {

  if(gameState === "idle") {
    setGameState("waiting");
  } 
  
  else if(gameState === "waiting") {
    setGameState("tooEarly");

  } 
  
  else if(gameState === "ready") {
    setReactionTime(Date.now() - (startTime ?? Date.now()));
    
    if(highScore === null || Date.now() - (startTime ?? 0) < highScore) {
      setHighScore(Date.now() - (startTime ?? 0));
    }
    
    setGameState("result")
    
  } else if(gameState === "result") {
    setGameState("idle")
  } else if(gameState === "tooEarly") {
    setGameState("idle")
  }
}

let message = "hej";
if(gameState === "idle") {
  message = "Click to start";
} else if(gameState === "waiting") {
  message = "Get ready to click..."
} else if(gameState === "ready") {
  message = "Click!"
} else if(gameState === "result") {
    message = `Your time was ${reactionTime} ms. Click to restart`;
  } else if(gameState === "tooEarly") {
    message = "Too early!"
  
}
  return (
    <>
      <h1>Reaction Game</h1>
      <div className={`game-area ${gameState}`} onClick={handleClick}>
        <h2>{message}</h2>

      </div>
      <h3>Highscore: {highScore !== null ? `${highScore} ms` : "None"}</h3>
    </>
  )
}


export default App
