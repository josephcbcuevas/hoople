import Guess from "./Guess";
import Confetti from 'react-confetti'

export default function Board() {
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
          player={{
            name: "Jrue Holiday",
            team: "POR",
            position: "PG",
            num: 5,
            age: 36,
            years: 17,
          }}
        />
        <Guess
          player={{
            name: "Kevin Durant",
            team: "HOU",
            position: "F",
            num: 7,
            age: 38,
            years: 18,
          }}
        />
        <Guess
          player={{
            name: "Donovan Mitchell",
            team: "CLE",
            position: "SG",
            num: 45,
            age: 30,
            years: 9,
          }}
        />

        <Guess
          player={{
            name: "Jalen Green",
            team: "NO",
            position: "SG",
            num: 4,
            age: 24,
            years: 5,
          }}
        />
        <Guess
          player={{
            name: "Tyler Herro",
            team: "MIL",
            position: "SG",
            num: 11,
            age: 26,
            years: 8,
          }}
        />
      </div>
    </section>
  );
}
