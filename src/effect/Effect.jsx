import React, { useEffect, useState } from 'react'

const Effect = () => {
    const [count, setCount] = useState( 0 )
    const [count2, setCount2] = useState( 0 )


    useEffect( () => {

        document.title = `(${count},${count2}) new messages`

    }, [count2, count] )




    return (
        <>
            <div className="container text-center">
                <h1 className="text-9xl">
                    {count}
                </h1>
                <button onClick={() => setCount2( count2 + 1 )} className="bg-green-500 p-3 text-white fw-semibold cursor-pointer my-3 rounded-md hover:bg-green-600 active:scale-95">
                    Increment
                </button>
            </div>
            <div className="container text-center">
                <h1 className="text-9xl">
                    {count2}
                </h1>
                <button onClick={() => setCount( count + 1 )} className="bg-green-500 p-3 text-white fw-semibold cursor-pointer my-3 rounded-md hover:bg-green-600 active:scale-95">
                    Increment 2
                </button>
            </div>
        </>
    )
}

export default Effect