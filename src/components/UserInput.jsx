export default function UserInput(){

    function submitGuess(formData){
        const test = formData.get('player-name')
        console.log(test)
    }
    return(
        <form action={submitGuess}>
            <input name="player-name" type="text"></input><br/>
            <button>Guess</button>
        </form>
    )
}