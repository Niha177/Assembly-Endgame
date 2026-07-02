import React from "react"
import {languages} from "./languages.js"
import clsx from 'clsx'
import {getFarewellText, selectRandWord} from './utils.js'
import Confetti from "react-confetti"




export default function AssemblyEndgame() {

const [word, setWord] = React.useState(() => selectRandWord())
const [guess, setGuess] = React.useState([])


const wrongGuessArr = guess.filter(item => word.includes(item))
const wrongGuessCount = guess.length - wrongGuessArr.length

const alphabet = "abcdefghijklmnopqrstuvwxyz"
const alphArray = [...alphabet]
const wordArr = [...word]

let isGameWon = false

if(guess.length >= wordArr.length) {
   isGameWon =  wordArr.every(ele => guess.includes(ele))
}


let isGameOver = false


if((wrongGuessCount < languages.length - 1 ) && !isGameWon) {
    isGameOver = false
} else if((wrongGuessCount >= languages.length - 1) || isGameWon) {
    isGameOver = true
}

console.log(isGameOver)
console.log(isGameWon)


function recGuess(word) {
    setGuess(prev => prev.includes(word) ? prev : [...prev,word])
}



const displayButton = alphArray.map(letter => {
    

    let select 
    if(guess.includes(letter) && word.includes(letter)) {
        select = 'correct'
    } else if(guess.includes(letter)) {
        select = 'incorrect'
    } else {
        select = 'norm'
    }

    return (
        <button key = {letter} onClick = {() => recGuess(letter) } 
        className = {clsx( {
            'correct': select === `correct`,
            'incorrect': select === `incorrect`,
            'norm' : select === 'norm'
        })} 
        disabled={isGameOver}
        aria-disabled={isGameOver}
        aria-label={`Letter ${letter}`}>
            
            {letter.toUpperCase()}
            
        </button>
        
    )
    
})

console.log(guess)

let isGameLost = wrongGuessCount >= languages.length - 1

const displayWord = wordArr.map(letter => {

    let select 
    if(guess.includes(letter) && word.includes(letter)) {
        select = true
    } else {
        select = false
    } 

    return isGameLost ? 
            (<span style={guess.includes(letter) ? {color: 'white'} : {color: '#EC5D49'}}>
                {letter.toUpperCase()} 
            </span>) 

            :(<span >
            {select ? letter.toUpperCase(): undefined} 
            </span>)
    })



    const langEle = languages.map((lang, index) => {
        
    
        return (
        <span className = {`chip ${index < wrongGuessCount ? 'lost' : '' }`}
        style = {{backgroundColor: lang.backgroundColor, color: '#1E1E1E'}}>
            {lang.name}
        </span>
    )})

    function isGuessWrong() {
        if(!wordArr.includes(guess[guess.length-1])) {
            return true
        } else {
            return false
        }
    }
    function newGame() {
        setWord(selectRandWord())
        setGuess([])
    }

    return (
        <main>
            {
                isGameWon && 
                    <Confetti 
                        recycle={false}
                        numberOfPieces={1000}
                    />
            }
            <header>
                <h1>
                    Assembly: Endgame
                </h1>
                <p>
                    Guess the word in under 8 attempts to keep the programming world safe from Assembly!
                </p>
            </header>
                {isGameOver ? (<div className = {`status ${wrongGuessCount >= languages.length - 1 ? 'lost' : ''} ${(!isGameOver && wrongGuessCount === 0) ? 'hidden': ''}`}>
                    <h2>
                        {wrongGuessCount < languages.length - 1 ? 'You Win!': 'Game Over!' }
                    </h2>
                    <p>
                        {wrongGuessCount < languages.length - 1 ? ' Well done! 🎉': 'You lose! Better start learning Assembly 😭' }
                    
                    </p>
                </div>) :
                (<div className = {`status ${wrongGuessCount >= languages.length - 1 ? 'lost' : ''} 
                    ${(!isGameOver && wrongGuessCount === 0 ) ? 'hidden': ''} 
                    ${!isGameOver && wrongGuessCount >= 1 && isGuessWrong() ? 'message' : 'hidden'}`}>

                    <h2>
                        {wrongGuessCount>= 1 && getFarewellText(languages[wrongGuessCount - 1].name)}
                    </h2>

                </div>)}
                

            <div className = "chips">
                {langEle}
            </div>

            <div className = 'word'>
                {displayWord}
            </div>

            <div className = {`keyboard ${isGameOver ? 'disable' : ''}`}>
                { displayButton}
            </div>
            <div>
                {isGameOver && <button className="new-game" onClick={newGame}>New Game</button>}
            </div>

           
        </main>
    )
}




