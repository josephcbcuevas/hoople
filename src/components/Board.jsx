import { useState, useEffect } from "react";
import Guess from "./Guess";
import UserInput from "./UserInput";
import Confetti from "react-confetti";
import players from "../players";

export default function Board() {
  const answer = Math.ceil(Math.random() * players.length);
  return (
    <section className="game-board-container">
      <div className="game-board">
        <div className="labels">
          <h2 style={{ width: "250px" }}>Player</h2>
          <h2>Team</h2>
          <h2>Position</h2>
          <h2>Number</h2>
          <h2>Age</h2>
          <h2>Years in League</h2>
        </div>
        <Guess
          answer={answer}
          player={{ ...players[Math.ceil(Math.random() * players.length)] }}
        />
        <Guess
          answer={answer}
          player={{ ...players[Math.ceil(Math.random() * players.length)] }}
        />
        <Guess
          answer={answer}
          player={{ ...players[Math.ceil(Math.random() * players.length)] }}
        />
        <Guess
          answer={answer}
          player={{ ...players[Math.ceil(Math.random() * players.length)] }}
        />
        <Guess
          answer={answer}
          player={{ ...players[Math.ceil(Math.random() * players.length)] }}
        />
        <Guess
          answer={answer}
          player={{ ...players[Math.ceil(Math.random() * players.length)] }}
        />
        <Guess
          answer={answer}
          player={{ ...players[Math.ceil(Math.random() * players.length)] }}
        />
        <Guess
          answer={answer}
          player={{ ...players[Math.ceil(Math.random() * players.length)] }}
        />
        <UserInput />
      </div>
    </section>
  );
}
