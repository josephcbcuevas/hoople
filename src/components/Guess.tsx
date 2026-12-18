import Tile from "./Tile";
import Teams from "../assets/teams.json";
import players from "../players.json";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";
import type { JSX } from "react";

type GuessProps = {
  player: string;
  answer: number;
  collator: Intl.Collator;
};

export type Player = {
  name: string;
  team: string;
  conference: string;
  division: string;
  position: string;
  age: number;
  jersey: string;
  experience: number;
};

export default function Guess({
  player,
  answer,
  collator,
}: GuessProps): JSX.Element | undefined {
  const { height }: { height: number } = useWindowSize();

  for (let i = 0; i < players.length; i++) {
    if (collator.compare(players[i].name, player) === 0) {
      const guess: Player = players[i];

      function isSameConference(): boolean {
        return (
          (Teams.eastern.includes(guess.team) &&
            Teams.eastern.includes(players[answer].team) &&
            players[answer].division !== guess.division) ||
          (Teams.western.includes(guess.team) &&
            Teams.western.includes(players[answer].team) &&
            players[answer].division !== guess.division)
        );
      }

      function isSameDivision(): boolean {
        return (
          players[answer].division === guess.division &&
          players[answer].team != guess.team
        );
      }

      function isPosition(): boolean | undefined {
        if (players[answer].position.includes("G")) {
          return (
            guess.position.includes("G") &&
            guess.position != players[answer].position
          );
        } else if (players[answer].position.includes("F")) {
          return (
            guess.position.includes("F") &&
            guess.position != players[answer].position
          );
        }
      }

      function isWithinRange(
        guess: number,
        answer: number,
        range: number,
      ): boolean {
        return Math.abs(guess - answer) <= range;
      }

      return (
        <>
          <section className="guess">
            <h2
              className={`guess-player-name ${players[answer] === guess && "guess-player-name-correct"}`}
            >
              {guess.name}
            </h2>
            <div className="player-bio">
              <Tile
                player={players[answer]}
                guess={guess}
                value={guess.conference}
                isCorrect={guess.conference == players[answer].conference}
              />
              <Tile
                player={players[answer]}
                guess={guess}
                value={guess.division}
                isCorrect={guess.division == players[answer].division}
                isPartial={isSameConference()}
              />
              <Tile
                player={players[answer]}
                guess={guess}
                value={guess.team}
                isCorrect={guess.team == players[answer].team}
                isPartial={isSameDivision()}
              />
              <Tile
                player={players[answer]}
                guess={guess}
                value={guess.position}
                isCorrect={guess.position == players[answer].position}
                isPartial={isPosition()}
              />
              <Tile
                player={players[answer]}
                guess={guess}
                value={guess.jersey}
                isCorrect={guess.jersey == players[answer].jersey}
                isPartial={
                  isWithinRange(
                    Number(guess.jersey),
                    Number(players[answer].jersey),
                    5,
                  ) && guess.jersey != players[answer].jersey
                }
              />
              <Tile
                player={players[answer]}
                guess={guess}
                value={guess.age}
                isCorrect={guess.age == players[answer].age}
                isPartial={
                  isWithinRange(guess.age, players[answer].age, 3) &&
                  guess.age != players[answer].age
                }
              />
              <Tile
                player={players[answer]}
                guess={guess}
                value={guess.experience}
                isCorrect={guess.experience == players[answer].experience}
                isPartial={
                  isWithinRange(
                    guess.experience,
                    players[answer].experience,
                    3,
                  ) && guess.experience != players[answer].experience
                }
              />
              {players[answer] == guess && (
                <Confetti height={height} numberOfPieces={300} />
              )}
            </div>
          </section>
          {players[answer] === guess && (
            <h3 className="answer-reveal">
              The answer was <br />
              <span className="answer">{guess.name}</span>
            </h3>
          )}
        </>
      );
    }
  }
}
