import { useState } from 'react';

const Counter = () => {
  const [count, setcount] = useState(0); 
  const [text, settext] = useState("");
  
  return (
    <>
      <h2>{count}</h2>
      <div>
      <button onClick={() => {setcount(count + 1)}}>{count} + 1</button>
      <button onClick={() => {setcount(count -1)}}>{count} - 1</button> 
      <button onClick={() => {setcount(0)}}>0</button>
      </div>
      
      <div>
        <input type="text" onChange={(e) => {settext(e.target.value)}} />
      <p>{text}</p>
      </div>
    </>
  )
}

export default Counter;