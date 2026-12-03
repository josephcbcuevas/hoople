export default function Tile(props) {

  function isArrow(){
if(props.value === props.guess.age && props.value < props.player.age && props.player.age != props.value){
  return'\u2191'
} else if(props.value === props.guess.num && props.value < props.player.num && props.player.num != props.value){
  return'\u2191'
  } else if(props.value === props.guess.years && props.value < props.player.years && props.player.years != props.value){
  return'\u2191'
} else if(props.value === props.guess.age && props.value > props.player.age && props.player.age != props.value){
  return'\u2193'
}else if(props.value === props.guess.num && props.value > props.player.num && props.player.num != props.value){
  return'\u2193'
}else if(props.value === props.guess.years && props.value > props.player.years && props.player.years != props.value){
  return'\u2193'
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