import Tile from "./Tile";
import Teams from "../assets/teams";

export default function Guess(props) {
  const player = {
    name: "Tyler Herro",
    team: "MIL",
    position: "SG",
    num: 11,
    age: 26,
    years: 8,
  };

  function isSameConference() {
    return (
      (Teams.eastern.includes(props.player.team) &&
        Teams.eastern.includes(player.team) &&
        player.team !== props.player.team) ||
      (Teams.western.includes(props.player.team) &&
        Teams.western.includes(player.team) &&
        player.team !== props.player.team)
    );
  }

  function isWithinRange(guess, answer, range) {
    return Math.abs(guess - answer) <= range;
  }

  return (
    <section className="guess">
      <h2 style={{ width: "250px" }}>{props.player.name}</h2>
      <Tile
        player={player}
        guess={props.player}
        value={props.player.team}
        isCorrect={props.player.team == player.team}
        isPartial={isSameConference()}
      />
      <Tile
        player={player}
        guess={props.player}
        value={props.player.position}
        isCorrect={props.player.position == player.position}
        isPartial={
          props.player.position.includes("G") &&
          props.player.position != player.position
        }
      />
      <Tile
        player={player}
        guess={props.player}
        value={props.player.num}
        isCorrect={props.player.num == player.num}
        isPartial={
          isWithinRange(props.player.num, player.num, 10) &&
          props.player.num != player.num
        }
      />
      <Tile
        player={player}
        guess={props.player}
        value={props.player.age}
        isCorrect={props.player.age == player.age}
        isPartial={
          isWithinRange(props.player.age, player.age, 3) &&
          props.player.age != player.age
        }
      />
      <Tile
        player={player}
        guess={props.player}
        value={props.player.years}
        isCorrect={props.player.years == player.years}
        isPartial={
          isWithinRange(props.player.years, player.years, 3) &&
          props.player.years != player.years
        }
      />
    </section>
  );
}
