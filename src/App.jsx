import { useState } from 'react'
import './App.css'
import Homepage from "./pages/Homepage/Homepage.jsx";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Homepage></Homepage>
    </>
  )
}

export default App
