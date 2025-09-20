import React, { useEffect, useState } from 'react'
import SingleProduct from './SingleProduct'

const Ecommerce = () => {
    let api = 'https://dummyjson.com/products'
    const [products, setProducts] = useState( [] )
    const productData = async () => {
        let response = await fetch( api )
        let data = await response.json()
        setProducts( data?.products )
        console.log( data )
    }


    useEffect( () => {
        productData()
    }, [] )

    return (
        <>
            <h2 className="text-4xl text-center">
                My Store
            </h2>

            <div className="container grid gap-4 mx-auto grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                {products?.map( ( p, i ) => {
                    return <SingleProduct {...p} key={i} />
                } )}
            </div>


        </>
    )
}

export default Ecommerce