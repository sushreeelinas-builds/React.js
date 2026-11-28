import React from 'react'
import Product from "./components/Product";
import Items from "./components/Items"

const App = () => {
  const obj = {
    ram:'4gb',
    rom:'128bg',
    chip:'intel i -9'
  }
  return (
   <>
   <Product 
   name="Iphone - 16"
   price={70000}
   color="blue" data={obj}/>
   <Items />


   </>
  )
}

export default App;
