import Tile from './Tile'

export default function Guess(props){
    return(
        <section className="guess">
            <h2 style={{width:'250px'}}>{props.player}</h2>
            <Tile
                value={props.conf}
                isCorrect={false}
                isPartial={true}
            />
            <div className="tile">{props.conf}</div>
            <div className="tile">{props.team}</div>
            <div className="tile">{props.position}</div>
            <div className="tile">{props.num}</div>
            <div className="tile">{props.years}</div>
        </section>
    )
}