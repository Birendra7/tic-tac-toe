import { useState } from 'react'
import Block from './components/Block.jsx'
import './App.css'

function App() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [isXNext, setIsXNext] = useState(true)
  const [winner, setWinner] = useState(null)

  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ]
    for (let line of lines) {
      const [a, b, c] = line
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a]
      }
    }
    return null
  }

  const handleBlockClick = (index) => {
    if (board[index] || winner) return
    
    const newBoard = [...board]
    newBoard[index] = isXNext ? 'X' : 'O'
    setBoard(newBoard)
    
    const gameWinner = calculateWinner(newBoard)
    if (gameWinner) {
      setWinner(gameWinner)
    }
    
    setIsXNext(!isXNext)
  }

  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setIsXNext(true)
    setWinner(null)
  }

  const isBoardFull = board.every(square => square !== null)
  const gameStatus = winner ? `Winner: ${winner}` : isBoardFull ? "It's a Draw!" : `Current Player: ${isXNext ? 'X' : 'O'}`

  return (
    <div className="GameContainer">
      <h1>Tic Tac Toe</h1>
      <div className="GameStatus">{gameStatus}</div>
      <div className="Board">
        {board.map((value, index) => (
          <Block
            key={index}
            value={value}
            onClick={() => handleBlockClick(index)}
          />
        ))}
      </div>
      <button className="ResetButton" onClick={resetGame}>Reset Game</button>
    </div>
  )
}

export default App
