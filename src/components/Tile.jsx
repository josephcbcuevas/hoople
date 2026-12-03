export default function Tile(props) {
  function isArrow() {
    if (
      props.value === props.guess.age &&
      props.value < props.player.age &&
      props.player.age != props.value
    ) {
      console.log(`age: ${props.player.age}`)
      return "\u2191"
    } else if (
      props.value === props.guess.jersey &&
      props.value < props.player.jersey &&
      props.player.jersey != props.value
    ) {
      console.log(`jersey: ${props.player.jersey}`);
      return "\u2191";
    } else if (
      props.value === props.guess.experience &&
      props.value < props.player.experience &&
      props.player.experience != props.value
    ) {
      console.log(`exp: ${props.player.experience}`);
      return "\u2191";
    } else if (
      props.value === props.guess.age &&
      props.value > props.player.age &&
      props.player.age != props.value
    ) {
      console.log(`age: ${props.player.age}`);

      return "\u2193";
    } else if (
      props.value === props.guess.jersey &&
      props.value > props.player.jersey &&
      props.player.jersey != props.value
    ) {
      console.log(`jersey: ${props.player.jersey}`);

      return "\u2193";
    } else if (
      props.value === props.guess.experience &&
      props.value > props.player.experience &&
      props.player.experience != props.value
    ) {
      console.log(`exp: ${props.player.experience}`);

      return "\u2193";
    }
  }

  return (
    <div
      className={`tile ${props.isPartial && " partial"} ${props.isCorrect && "correct"}`}
    >
      {props.value} {isArrow()}
    </div>
  );
}
