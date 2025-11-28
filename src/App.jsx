import { useState, useEffect } from 'react'
import './App.css'
import { languages } from './language'
import clsx from 'clsx'
import Confetti from 'react-confetti'
import getrandom from './utils'
function App() {
  const [currentWord, setcurrentWord] = useState(getrandom)
  const [guessword, setguessword] = useState([])

  const wrongGuessCount = guessword.filter(letter => !currentWord.includes(letter)).length

  const language = languages.map((list, index) => {
    const isLostlanguage = index < wrongGuessCount
    return (<span className={`chip ${isLostlanguage ? "lost" : ""}`} style={{ backgroundColor: list.backgroundColor, color: list.color }} key={index} >{list.name}</span>)
  })

  const gamelost = wrongGuessCount > language.length - 1
  const uniqueLetters = [...new Set(currentWord)]
  const gamewon = uniqueLetters.every(letter => guessword.includes(letter))
  const GameOver = gamelost || gamewon

  function startnewgame() {
    setcurrentWord(getrandom)
    setguessword([])
  }

  const words = currentWord.split("").map((letter, index) => {
    const shouldRevealLetter = gamelost || guessword.includes(letter)
    return (
      <span key={index}>
        {shouldRevealLetter ? letter.toUpperCase() : ""}
      </span>
    )
  })

  const alphabet = "abcdefghijklmnopqrstuvwxyz"

  function handleClick(letter) {
    setguessword(prevletter => {
      return prevletter.includes(letter) ? prevletter : [...prevletter, letter]
    })
  }

  const keys = alphabet.split("").map((keyword, index) => {
    const isguess = guessword.includes(keyword)
    const iscorrect = isguess && currentWord.includes(keyword)
    const iswrong = isguess && !currentWord.includes(keyword)

    const className = clsx({
      correct: iscorrect,
      wrong: iswrong
    })

    return (<button key={index} onClick={() => handleClick(keyword)} className={className} disabled={GameOver}>{keyword.toLocaleUpperCase()}</button>)
  })

  const gameStatusClass = clsx("game-status", {
    won: gamewon,
    lost: gamelost
  })

  function renderGameStatus() {
    if (!GameOver) {
      return null
    }

    if (gamewon) {
      return (
        <>
          <h2>You win!</h2>
          <p>Well done! 🎉</p>
        </>
      )
    } else {
      return (
        <>
          <h2>Game over!</h2>
          <p>You lose! Better start learning Assembly 😭</p>
        </>
      )
    }
  }

  useEffect(() => {
    function handleKeyPress(e) {
      const letter = e.key.toLowerCase()

      // Only accept a-z keys (ignore numbers, shift, arrows, etc.)
      if (/^[a-z]$/.test(letter) && !GameOver) {
        handleClick(letter)
      }
    }

    window.addEventListener("keydown", handleKeyPress)

    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [guessword, GameOver])

  return (
    <>
      <main>
        {gamewon && <Confetti />}
        <header>
          <h2>Assembly:Endgame</h2>
          <p>Guess the word in under 8 attempts to keep the programing world safe from assembly</p>
        </header>

        <section className={gameStatusClass}>
          {renderGameStatus()}
        </section>

        <section className='chips-language'>
          {language}
        </section>

        <section className="word">
          {words}
        </section>

        <section className='keyword'>
          {keys}
        </section>

        {GameOver && <button className="new-game" onClick={startnewgame}>New Game</button>}
      </main>
    </>
  )
}

export default App
