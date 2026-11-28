import React from 'react'

const Events = () => {
    const showAlert = () =>{
        alert("This is my brand new alert with event")
    }
    const bg_light = () =>{
        document.body.style.backgroundColor = "white";
        document.body.style.color = "black"
    }
    const bg_dark = () =>{
        document.body.style.backgroundColor = "black";
        document.body.style.color = "white"
    }
  return (
    <>
     <h1> Events</h1>
     <button onClick={showAlert}>Click</button>
     <div>
        <button onClick={bg_light}>Change_to_light</button>
        <button onClick={bg_dark}>Change_to_Dark</button>
     </div>
    </>
  )
}

export default Events
