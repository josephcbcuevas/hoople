import { useState } from "react";
import Guess from "./Guess";
import players from "../players.json";
import type { JSX } from "react";
import Confetti from 'react-confetti'
const collator = new Intl.Collator("en", {
  ignorePunctuation: true,
  usage: "search",
  sensitivity: "base",
});
function getRandomNumber() {
  return Math.floor(Math.random() * players.length);
}

export default function Board(): JSX.Element {
  const [isGiveUp, setIsGiveUp] = useState<boolean>(false)

  const [answer, setAnswer] = useState<number>(getRandomNumber);

  const isMobile: boolean = window.matchMedia("(max-width: 768px)").matches;

  console.log(players[answer].name);
  console.log(players[answer].team);
  console.log(players[answer].position);
  console.log(players[answer].jersey);
  console.log(players[answer].experience);

  const [guessList, setGuessList] = useState<string[]>([]);
  const allGuesses: JSX.Element[] = guessList.map((guess, index) => {
    return (
      <Guess key={index} answer={answer} player={guess} collator={collator} />
    );
  });

  const [wins, setWins] = useState(0);
  const win: boolean = guessList.some(
    (item: string) => collator.compare(item, players[answer].name) === 0,
  );

  function playAgain(): void {
    setIsGiveUp(false)
    setAnswer(getRandomNumber());
    setGuessList([]);
  }

  function submitGuess(form: FormData): void {
    const name: string = String(form.get("player-name"));
    if (collator.compare(name, players[answer].name) === 0) {
      setWins((prevWins: number): number => prevWins + 1);
    }
    setGuessList((prevGuessList: string[]): string[] => {
      return [...prevGuessList, name];
    });
  }

  function giveUp():void{
    setIsGiveUp(true)
    setGuessList((prevGuessList:string[]): string[] => {
      return [...prevGuessList, players[answer].name]
    })
  }

  console.log(allGuesses);

  return (
    <section className="game-board-container">
      <div className="game-board">
        <div className="labels">
          <h2 style={{ width: "250px" }}>PLAYER</h2>
          <h2>CONF.</h2>
          <h2>DIV.</h2>
          <h2>TEAM</h2>
          <h2>POS.</h2>
          <h2>JERSEY #</h2>
          <h2>AGE</h2>
          <h2>EXP.</h2>
        </div>

        {allGuesses}

        {isMobile && (
          <div className="labels-mobile">
            <h2>CONF.</h2>
            <h2>DIV.</h2>
            <h2>TEAM</h2>
            <h2>POS.</h2>
            <h2>JERSEY #</h2>
            <h2>AGE</h2>
            <h2>EXP.</h2>
          </div>
        )}
        <form id="submission-field" action={!win ? submitGuess : playAgain}>
          {!win ? <input name="player-name" type="text"></input> : null}
          <div className="button-container"><button>{win ? "Play Again" : "Guess"}</button>
          {win && !isGiveUp && <Confetti/>}
          {!isGiveUp && !win && <button type="button" id="give-up" onClick={giveUp}>I give up</button>}</div>
        </form>
        <span className="win-count">Win Count: {wins}</span>
      </div>
    </section>
  );
}
