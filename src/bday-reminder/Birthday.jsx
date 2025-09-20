import React, { useState } from 'react'
import SingleBday from './SingleBday'
import { bdays } from './data'
import { FaTrash } from 'react-icons/fa'

const Birthday = () => {
    const [data, setData] = useState( bdays )



    const removeData = ( id ) => {
        let newPeople = data.filter( ( item, index ) => {
            return item.id !== id
        } )

        setData( newPeople )


    }




    return (
        <>
            <div className="w-[90%] mx-auto shadow-green-300 sm:w-[70%] md:w-[60%] lg:w-[35%] shadow-2xl rounded-md p-5 my-5">
                <h3 className="text-center text-3xl">
                    {data.length} Birthdays Today
                </h3>

                {data.map( ( item, index ) => {
                    return <SingleBday remove={removeData} {...item} key={index} />
                } )}

                <button onClick={
                    data.length == 0 ? () => setData( bdays ) : () => setData( [] )
                } className={`${data.length == 0 ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'} w-full my-4  p-3 text-white rounded-md active:scale-95 cursor-pointer`}>

                    {data.length == 0 ? 'Refresh All' : 'Remove All'}

                </button>



            </div>
        </>
    )
}

export default Birthday