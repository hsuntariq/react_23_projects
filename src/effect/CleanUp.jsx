import React, { useEffect, useState } from 'react'

const CleanUp = () => {
    const [size, setSize] = useState( window.innerWidth )

    const handleSize = () => {
        setSize( window.innerWidth )
    }


    useEffect( () => {
        window.addEventListener( 'resize', handleSize )


        return () => {
            window.removeEventListener( 'resize', handleSize )
        }

    } )



    return (
        <>

            <h1 className='text-5xl my-5 text-center'>
                Window Size: {size} px
            </h1>

        </>
    )
}

export default CleanUp