import React, { useState } from 'react'

const State = () => {


    const [cheeze, setCheeze] = useState('Salaaaam')





    const handleClick = () => {
        if (cheeze == 'Salaaaam') {
            setCheeze('wa laikum salam')
        } else {
            setCheeze('Salaaaam')
        }
    }


    return (
        <>
            <div className="container mx-auto text-center">
                <h1 className="text-5xl">
                    {cheeze}
                </h1>
                <button onClick={handleClick} className="px-5 my-4 hover:bg-green-700 cursor-pointer active:scale-95 text-white py-2 rounded-md bg-green-500">
                    Change Title
                </button>
            </div>
        </>
    )
}



export default State