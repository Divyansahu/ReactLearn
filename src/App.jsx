import { useState } from 'react'
import Button from "./components/Button"
import './App.css'

function App() {
  const [count,setCount] = useState(0);

  function handleClick(){
    setCount(count + 5);
  }

  return (
    <div className="container">
      <Button incrementCount={handleClick} text="Click me">
        <h4>{count}</h4>
      </Button>
    </div>
  )
}

export default App
