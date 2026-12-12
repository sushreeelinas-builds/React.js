import React from 'react'

function Map() {
    const data = ["Google", "Microsoft", "Apple", "Facebook"];

  return (
    <div>
        {data.map((element, index) =>(
            <div key={Math.random}>
                <h1>{element}</h1>
                </div>
        ))}
      
    </div>
  )
}

export default Map
