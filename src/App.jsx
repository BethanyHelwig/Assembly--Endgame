import React from "react"
import { languages } from "/src/languages"

export default function Hangman() {

    const [ currentWord, setCurrentWord ] = React.useState("react")

    const alphabet = "abcdefghijklmnopqrstuvwxyz"

    const alphabetArray = Array.from(alphabet).map(letter => {
        return <button>{letter.toUpperCase()}</button>
    })

    const wordArray = Array.from(currentWord).map((letter, index) => {
       return <span key={index}>{letter.toUpperCase()}</span>
    })

    const languagesFormatted = languages.map(lang => {
        const styles = {
            backgroundColor: lang.backgroundColor,
            color: lang.color
        }
        return <span className="language" style={styles}>
            {lang.name}
        </span>
    })

    return (
        <main>
            <header>
                <h1>Assembly: Endgame</h1>
                <p>Guess the word in under 8 attempts to keep the programming world safe from Assembly!</p>
            </header>
            <section className="status">
                <h2>Status</h2>
                <p>Well done!</p>
            </section>
            <section className="languages-container">
                {languagesFormatted}
            </section>
            <section className="word-container">
                {wordArray}
            </section>
            <section className="keyboard">
                {alphabetArray}
            </section>
        </main>
    )
}