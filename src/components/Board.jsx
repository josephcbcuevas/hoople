import { useState, useEffect } from "react";
import Guess from "./Guess";
import UserInput from "./UserInput";
import Confetti from "react-confetti";
import players from "../players";

export default function Board() {
  
  const [answer, setAnswer] = useState(Math.floor(Math.random()*players.length))

  console.log(players[answer].name);
  console.log(players[answer].team);
  console.log(players[answer].position);
  console.log(players[answer].jersey);
  console.log(players[answer].experience);

const [guessList, setGuessList] = useState([])

const allGuesses = guessList.map(guess => {
  return(<Guess key={guess} answer={answer} player={guess}/>)
})

function submitGuess(form){
  const name = form.get('player-name')
  setGuessList(prevGuessList => {
    return([...prevGuessList, name])
  })
}

console.log(allGuesses)

  return (
    <section className="game-board-container">
      <div className="game-board">
        <div className="labels">
          <h2 style={{ width: "250px" }}>Player</h2>
          <h2>CONF.</h2>
          <h2>DIV.</h2>
          <h2>TEAM</h2>
          <h2>POS.</h2>
          <h2>JERSEY #</h2>
          <h2>AGE</h2>
          <h2>EXP.</h2>
        </div>
        
        {allGuesses}

        <form action={submitGuess}>
          <input name="player-name" type="text"></input>
          <br />
          <button>Guess</button>
        </form>
      </div>
    </section>
  );
}
