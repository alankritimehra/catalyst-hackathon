import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="container">
      <span className="status">● Running</span>
      <h1>Catalyst Hackathon</h1>
      <p>Frontend is up and running.</p>
      <button type="button" onClick={() => setCount((c) => c + 1)}>
        Clicks: {count}
      </button>
    </main>
  )
}

export default App
