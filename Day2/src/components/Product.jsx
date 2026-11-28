import React from 'react'

// const Product = (props) => {
//   return (
//     <div>
//       <h1>Brand - {props.name}</h1>
//       <h1>Price - {props.price}</h1>
//       <h1>Color - {props.color}</h1>
//     </div>
//   )
// }

const Product = ({ name, price, color, data }) => {

  const mystyle = {
    backgroundColor : 'yellow',
    color : 'red',
    padding : '10px',
    border : '2px',
    borderRadius : '10px',
  }
  return (
    
    <div
    //inline styling

      // style={{
      //   backgroundColor: 'red',
      //   padding: '10px',
      //   margin: '10px',
      //   border: '2px solid black',
      //   borderRadius: '10px'
      // }}

      //internal styling
      style={mystyle}

      //external styling
      className="container"


    >
        
      <h1>Brand - {name}</h1>
      <h1>Price - {price}</h1>
      <h1>Color - {color}</h1>

      {/* {data.ram && (
        <>
          <p>ram ={data.ram}</p>
          <p>rom ={data.rom}</p>
          <p>chip ={data.chip}</p>
        </>
      )} */}


    </div>
  )
}

export default Product;
