import React, { useState } from 'react'
import { IoIosArrowDropdownCircle, IoMdArrowDropdown } from 'react-icons/io'

const SingleAccordian = ({ id, question, answers }) => {

    const [dikhao, setDikhao] = useState(false)

    return (
        <>
            <div onClick={() => setDikhao(!dikhao)} className="p-4 shadow-xl rounded-md">
                <div className="flex justify-between items-center gap-10">

                    <h5 className="font-semibold ">
                        {question}
                    </h5>
                    <IoMdArrowDropdown className={`transition-all duration-400 ${dikhao ? 'rotate-180' : 'rotate-0'}`} />
                </div>
                <p className={`text-gray-500 transition-all duration-400 ${dikhao ? 'h-[80px] mt-4' : 'h-0'}  overflow-hidden`}>
                    {answers}
                </p>
            </div>
        </>
    )
}

export default SingleAccordian