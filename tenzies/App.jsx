import Die from "./Die"
import { useState } from "react";
import { nanoid } from "nanoid"
import Confetti  from "react-confetti"

export default function App()  {

    const [dice, setDice] = useState(() => generateNewDice(false));
    const gameWon = dice.every(die => die.isHeld) && 
        dice.map(die => die.value == dice[0].value).lenght == dice.lenght;
    
    function generateNewDice(keep) {
        let dices = [];
        if (!keep) {
            for (let a = 0; a < 10; a++) {
                let diceNumber = Math.floor(Math.random() * 6) + 1;
                let die = {value: diceNumber, isHeld: false, id: nanoid()};
                dices.push(die);
            }
        } else {
            dice.forEach(die => {
                if (!die.isHeld) {
                    let diceNumber = Math.floor(Math.random() * 6) + 1;
                    die.value = diceNumber;
                }
            });
            dices = [...dice];
        }
        return dices;
    }

    const rollDice = (gameWon) => {
        setDice(generateNewDice(!gameWon))
    };

    const changeStatus = (id) => {
        let newDice = [...dice];
        newDice.forEach(die => {
            if (die.id === id) {
                die.isHeld = !die.isHeld
            }
        });
        setDice(newDice);
    }

    const diceComponent = dice.map(die => <Die key={die.id} onClick={() => changeStatus(die.id)} die={die}></Die>)

    return (
        <main>
            {gameWon && <Confetti />}
            <h1>Tenzies</h1>
            <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls</p>
            <div className="dice-container">
                {diceComponent}
            </div>

            <button className="roll-button" onClick={() => rollDice(gameWon)}>{gameWon ? "New Game" : "Roll"}</button>
        </main>
    )
}