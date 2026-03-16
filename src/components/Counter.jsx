import React, { useState } from 'react'
import './Counter.css'

const Counter = () => {
    const [count,setCount] = useState(0);
  return (
    <div className='counter-container'>
      <p id='counter-value'>You have clicked {count} times</p>
      <button id='counter-button' onClick={() => {setCount(count + 5)}}>Click me</button>
    </div>
  )
}

export default Counter
