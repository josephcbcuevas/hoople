import type { Player } from "./Guess";
import type { JSX } from "react";

type TileProps = {
  player: Player;
  guess: Player;
  value: string | number;
  isCorrect: boolean;
  isPartial?: boolean;
};

export default function Tile(props: TileProps): JSX.Element {
  function isArrow() {
    if (
      props.value === props.guess.age &&
      props.value < props.player.age &&
      props.player.age != props.value
    ) {
      return "\u2191";
    } else if (
      props.value === props.guess.jersey &&
      parseInt(props.value) < parseInt(props.player.jersey) &&
      props.player.jersey != props.value
    ) {
      return "\u2191";
    } else if (
      props.value === props.guess.experience &&
      props.value < props.player.experience &&
      props.player.experience != props.value
    ) {
      return "\u2191";
    } else if (
      props.value === props.guess.age &&
      props.value > props.player.age &&
      props.player.age != props.value
    ) {
      return "\u2193";
    } else if (
      props.value === props.guess.jersey &&
      parseInt(props.value) > parseInt(props.player.jersey) &&
      props.player.jersey != props.value
    ) {
      return "\u2193";
    } else if (
      props.value === props.guess.experience &&
      props.value > props.player.experience &&
      props.player.experience != props.value
    ) {
      return "\u2193";
    }
  }

  return (
    <div
      className={`tile ${props.isPartial && " partial"} ${props.isCorrect && "correct"}`}
    >
      <p>
        {props.value} {isArrow()}
      </p>
    </div>
  );
}
