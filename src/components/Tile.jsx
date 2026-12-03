export default function Tile(props) {
  return <div className={`tile${props.isCorrect ? ' correct' : ''}${props.isPartial ? ' partial' : ''}`}>{props.value}</div>;
}
