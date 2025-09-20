import React, { useEffect, useState } from 'react'
import SingleUser from './SingleUser'
import { PacmanLoader } from 'react-spinners'

const Api = () => {

    let url = 'https://api.github.com/users'
    const [users, setUsers] = useState( [] )
    const [loading, setLoading] = useState( false )
    const getData = async () => {
        setLoading( true )
        let response = await fetch( url )
        let data = await response.json()
        setUsers( data )
        setLoading( false )
        console.log( data )
    }



    useEffect( () => {
        getData()
    }, [] )


    if ( loading ) {
        return <div className="flex min-h-screen justify-center items-center">

            <PacmanLoader color='orange' />
        </div>
    }

    return (
        <>





            <h1 className="text-center text-4xl my-4">
                User Data
            </h1>


            <div className="container grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mx-auto">
                {users?.map( ( u, idex ) => {
                    return <SingleUser {...u} key={idex} />
                } )}
            </div>



        </>
    )
}

export default Api