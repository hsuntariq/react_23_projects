import React, { useState } from 'react'
import './styles.css'
const Counter = () => {
    const [count, setCount] = useState(0)

    const handleCount = (e) => {
        if (e.target.innerText == 'Increase') {
            setCount(count + 1)
        } else if (e.target.innerText == 'Decrease') {
            setCount(count - 1)
        } else if (e.target.innerText == 'Increase 2') {
            setCount(count + 2)
        }
        else {
            setCount(0)
        }
    }

    return (
        <>
            <div className="container mx-auto text-center">
                <h1 className={`text-9xl ${count >= 10 && 'my-blue'} ${count > 0 ? 'text-green-500' : count < 0 ? 'text-red-500' : 'text-yellow-500'}  `}>
                    {count}
                </h1>
                <button onClick={handleCount} className="bg-gradient-to-r hover:bg-gradient-to-l active:scale-95 cursor-pointer from-red-500 to-blue-600 text-white font-semibold px-4 py-2 rounded-md mx-3">Decrease</button>
                <button onClick={handleCount} className="bg-gradient-to-r hover:bg-gradient-to-l active:scale-95 cursor-pointer from-yellow-500 to-pink-600 text-white font-semibold px-4 py-2 rounded-md mx-3">Reset</button>
                <button onClick={handleCount} className="bg-gradient-to-r hover:bg-gradient-to-l active:scale-95 cursor-pointer from-green-500 to-teal-600 text-white font-semibold px-4 py-2 rounded-md mx-3">Increase</button>

            </div>
        </>
    )
}

export default Counter