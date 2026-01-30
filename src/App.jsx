import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">
          <span className="wave">👋</span> Hello World!
        </h1>
        <p className="subtitle">
          Welcome to your beautiful React app built with Vite
        </p>
        
        <div className="card">
          <button 
            className="button" 
            onClick={() => setCount(count + 1)}
          >
            Clicked {count} {count === 1 ? 'time' : 'times'}
          </button>
        </div>

        <div className="info">
          <p>Edit <code>src/App.jsx</code> and save to test hot module replacement</p>
        </div>

        <div className="links">
          <a href="https://react.dev" target="_blank" rel="noopener noreferrer">
            Learn React
          </a>
          <a href="https://vitejs.dev" target="_blank" rel="noopener noreferrer">
            Vite Docs
          </a>
        </div>
      </div>
    </div>
  )
}

export default App
