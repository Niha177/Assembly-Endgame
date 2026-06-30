import React from 'react'
import {Die} from "./Die.jsx"
import {nanoid} from 'nanoid'
import Confetti from "react-confetti"



export function App() {

    const [dice, setDice] = React.useState(() => generateDice())
 

    function retry() {
        setDice(() => generateDice())
    }

    let gamewon = false
   

    let held = true;
    let val = true;

    let inital = dice[0].value
    for(let x = 0; x < dice.length; x++) {
        if(!dice[x].isHeld) {
            held = false
        }
        if(dice[x].value != inital) {
            val = false
        }
        
    }
    if(held && val) {
        console.log("won")
        gamewon = true
    } 
    

    function hold(nid) {
        setDice(prevDie => prevDie.map(item => {
            return item.id === nid ? {...item, isHeld: !item.isHeld} : item
        }))
              
    }

    function rollDice() {
        setDice(prevDie => prevDie.map(item => {
            return !item.isHeld ?  {...item, value: Math.floor(Math.random() * 6) + 1} : item
        }))
    }

    function generateDice() {
        let arr = []

        for(let x = 0; x < 10; x++) {
            let rand = Math.floor(Math.random() * 6) + 1

            arr.push({value: rand, isHeld: false, id: nanoid()})
        }

        return arr
    }

    const diceEle = dice.map((ele) => {
       return <Die key = {ele.id} 
       value = {ele.value} isHeld={ele.isHeld} hold = {hold} 
       id = {ele.id}/>
    })



    return (
    <main>
        {gamewon && <Confetti />}
        <h1 className="title">Tenzies</h1>
        <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
        <div className="dice">
            {diceEle}
        </div>

        <button className = "roll" onClick = {gamewon ? retry :rollDice} >
            {gamewon ? "Play Again" : "Roll"}
        </button>
    </main>
  
    )
}




