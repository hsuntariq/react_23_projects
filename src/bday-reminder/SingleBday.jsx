import React from 'react'
import { FaTrash } from 'react-icons/fa'

const SingleBday = ( { id, name, image, age, remove } ) => {
    return (
        <>
            <div className="flex justify-between my-3 items-center">
                <div className="flex gap-3 items-center">
                    <img src={image} className='w-[60px] object-cover h-[60px] rounded-full' alt="" />
                    <div className="">
                        <h4 className="text-xl">
                            {name}
                        </h4>
                        <p className="text-gray-500">
                            {age} years old
                        </p>
                    </div>
                </div>


                <button onClick={() => remove( id )} className="bg-red-500 hover:bg-red-600 p-3 text-white rounded-md active:scale-95 cursor-pointer">
                    <FaTrash />
                </button>


            </div>
        </>
    )
}

export default SingleBday