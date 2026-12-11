import React from 'react'
import { useState } from 'react';

const UseState = () => {
    // let counter =0;
    const [counter,setcounter] = useState(0)


    const increase = () =>{
        // counter++;
        // console.log("Increaseing ",counter)
        setcounter(counter+1)
    }
    const decrease = () =>{
        // counter--;
        // console.log("Decreasing ",counter);
        setcounter(counter-1)
    }
  return (
    <>
      <h1>UseState Hook</h1>
      <h1>Counter = {counter}</h1>
      <button onClick={increase}>increase</button>
      <button onClick={decrease}>decrease</button>

    </>
  )
}

export default UseState
