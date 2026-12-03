import { useState, useEffect } from "react";
import Tile from "./Tile";
import Teams from "../assets/teams";
import players from "../players";

export default function Guess(props) {
  function isSameConference() {
    return (
      (Teams.eastern.includes(props.player.team) &&
        Teams.eastern.includes(players[props.answer].team) &&
        players[props.answer].team !== props.player.team) ||
      (Teams.western.includes(props.player.team) &&
        Teams.western.includes(players[props.answer].team) &&
        players[props.answer].team !== props.player.team)
    );
  }

  function isPosition() {
    if (players[props.answer].position.includes("G")) {
      return (
        props.player.position.includes("G") &&
        props.player.position != players[props.answer].position
      );
    } else if (players[props.answer].position.includes("F")) {
      return (
        props.player.position.includes("F") &&
        props.player.position != players[props.answer].position
      );
    }
  }

  function isWithinRange(guess, answer, range) {
    return Math.abs(guess - answer) <= range;
  }

  return (
    <section className="guess">
      <h2 style={{ width: "250px" }}>{props.player.name}</h2>
      <Tile
        player={players[props.answer]}
        guess={props.player}
        value={props.player.team}
        isCorrect={props.player.team == players[props.answer].team}
        isPartial={isSameConference()}
      />
      <Tile
        player={players[props.answer]}
        guess={props.player}
        value={props.player.position}
        isCorrect={props.player.position == players[props.answer].position}
        isPartial={isPosition()}
      />
      <Tile
        player={players[props.answer]}
        guess={props.player}
        value={props.player.jersey}
        isCorrect={props.player.jersey == players[props.answer].jersey}
        isPartial={
          isWithinRange(props.player.jersey, players[props.answer].jersey, 10) &&
          props.player.jersey != props.answer.jersey
        }
      />
      <Tile
        player={players[props.answer]}
        guess={props.player}
        value={props.player.age}
        isCorrect={props.player.age == players[props.answer].age}
        isPartial={
          isWithinRange(props.player.age, players[props.answer].age, 3) &&
          props.player.age != players[props.answer].age
        }
      />
      <Tile
        player={players[props.answer]}
        guess={props.player}
        value={props.player.experience}
        isCorrect={props.player.experience == players[props.answer].experience}
        isPartial={
          isWithinRange(
            props.player.experience,
            players[props.answer].experience,
            3,
          ) && props.player.experience != players[props.answer].experience
        }
      />
    </section>
  );
}
