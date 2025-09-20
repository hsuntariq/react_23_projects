import React from 'react'
import SingleAccordian from './SingleAccordian'
import { questions } from './questions'

const Accordians = () => {
    return (
        <>

            <div className="container mx-auto shadow-2xl p-5 w-1/2">
                <h2 className="text-2xl text-center">
                    Accordians
                </h2>
                {questions.map((item, index) => {
                    return <SingleAccordian {...item} key={index} />
                })}


            </div>

        </>
    )
}

export default Accordians