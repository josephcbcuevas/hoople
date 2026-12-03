import Guess from './Guess'

export default function Board() {
  return (
    <section className="game-board-container">
      <div className="game-board">
        <div className='labels'>
            <h2 style={{width:'250px'}}>Player</h2>
            <h2>Conference</h2>
            <h2>Team</h2>
            <h2>Position</h2>
            <h2>Number</h2>
            <h2>Years in League</h2>
        </div>
        <Guess player='Tyler Herro' conf='East' team='MIL' position='G' num={11} years={8}/>
      </div>
    </section>
  );
}
