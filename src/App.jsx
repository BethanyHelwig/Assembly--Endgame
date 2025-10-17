import React from "react"
import { languages } from "/src/languages"
import { getFarewellText, getRandomWord } from "./utils"
import { clsx } from "clsx"
import Confetti from "react-confetti"

export default function Hangman() {

    // State values
    const [ currentWord, setCurrentWord ] = React.useState(() => getRandomWord())
    const [ guessedLetters, setGuessedLetters ] = React.useState([])

    // Derived values
    const wrongGuessCount = guessedLetters.filter(guess => !currentWord.includes(guess)).length
    const isGameWon = Array.from(currentWord).every(letter => guessedLetters.includes(letter))
    const isGameLost = wrongGuessCount >= languages.length - 1
    const isGameOver = isGameLost || isGameWon
    const lastGuessedLetter = guessedLetters[guessedLetters.length - 1]
    const isLastGuessIncorrect = lastGuessedLetter && !currentWord.includes(lastGuessedLetter)

    console.log(isLastGuessIncorrect)

    // Static values
    const alphabet = "abcdefghijklmnopqrstuvwxyz"

    // Formatted values
    const wordArray = Array.from(currentWord).map((letter, index) => {
        if (isGameLost){
            return <span key={index}
                        style={{color: guessedLetters.includes(letter) ? "" : "#EC5D49"}}
                    >
                    {letter.toUpperCase()}
                </span>
        } else {
            return <span key={index}>
                    {guessedLetters.includes(letter) ? letter.toUpperCase(): ""}
                </span>
        }
    })

    const languageElements = languages.map((lang, index) => {
        const isLanguageLost = index < wrongGuessCount
        const styles = {
            backgroundColor: lang.backgroundColor,
            color: lang.color
        }
        const className = clsx("language", isLanguageLost && "lost")
        return (
            <span 
                className={className} 
                style={styles}
                key={lang.name}
            >
                {lang.name}
            </span>
        )
    })

    const keyboardElements = Array.from(alphabet).map(letter => {
        const isGuessed = guessedLetters.includes(letter)
        const isCorrect = isGuessed && currentWord.includes(letter)
        const isWrong = isGuessed && !currentWord.includes(letter)
        const className = clsx({
            correct: isCorrect,
            wrong: isWrong
        })

        return <button 
                    onClick={() => addLetter(letter)} 
                    key={letter}
                    className={className}
                    disabled={isGameOver}
                    aria-disabled={guessedLetters.includes(letter)}
                    aria-label={`Letter ${letter}`}
                >
                    {letter.toUpperCase()}
                </button>
    })

    const gameStatusClass = clsx("status", {
        won: isGameWon,
        lost: isGameLost,
        farewell: !isGameOver && isLastGuessIncorrect
    })

    function addLetter(letter){
        setGuessedLetters(prev => 
            prev.includes(letter) ? 
                prev : 
                [...prev, letter]
        )
    }

    function newGame(){
        setCurrentWord(getRandomWord())
        setGuessedLetters([])
    }

    function renderGameStatus(){
        if (!isGameOver && isLastGuessIncorrect){
            return getFarewellText(languages[wrongGuessCount - 1].name)
        }

        if (isGameWon){
            return (
                <>
                    <h2>You win!</h2>
                    <p>Well done! 🎉</p>
                </>
            )
        }
        
        if (isGameLost) {
            return (
                <>
                    <h2>Game Over!</h2>
                    <p>You lose! Better start learning Assembly 😭</p>
                </>
            )
        }
    }

    return (
        <main>
            {isGameWon && <Confetti />}
            <header>
                <h1>Assembly: Endgame</h1>
                <p>Guess the word in under 8 attempts to keep the programming world safe from Assembly!</p>
            </header>
            <section aria-live="polite" role="status" className={gameStatusClass}>
                {renderGameStatus()}
            </section>
            <section className="languages-container">
                {languageElements}
            </section>
            <section className="word-container">
                {wordArray}
            </section>

            {/* Combined visually-hidden aria-live region for status updates */}
            <section className="sr-only" aria-live="polite" role="status">
                <p>
                    {currentWord.includes(lastGuessedLetter) ? 
                        `Correct! The letter ${lastGuessedLetter} is in the word.` :
                        `Sorry, the letter ${lastGuessedLetter} is not in the word.`
                    }
                    You have {languages.length - 1 - wrongGuessCount} attempts left.
                </p>

                <p>Current word: {currentWord.split("").map(letter => 
                    guessedLetters.includes(letter) ? letter + "." : "blank").join(" ")}
                </p>
            </section>

            <section className="keyboard">
                {keyboardElements}
            </section>
            {isGameOver && <button className="new-game" onClick={newGame}>New Game</button>}
        </main>
    )
}