import React, { useState } from 'react'

const Circuits = () => {
    const [text, setText] = useState('0')
    let first = text && 'Salam'
    let second = text || 'Wa laikum salam'


    return (
        <>
            <div className="text-5xl">

                {
                    text ? 'True' : 'False'
                }
            </div>
        </>
    )
}

export default Circuits