import React from 'react'

const Items = () => {
    const age = 2;
    const adhar = false;
    const gmail = true;
    return (
        <>
            <div>
                {/* {
                (age >= 18) ? (<>
                    <h1>You can drive</h1>
                </>) : (<>
                    <h1>you are not eligible to drive</h1>     ternary operator
                </>)
            } */}

            </div>

            {adhar && <h1>You can open bank account</h1>}
            {gmail && <h1>You can open bank account</h1>}




        </>

    )
}

export default Items
