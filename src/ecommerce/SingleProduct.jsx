import React from 'react'

const SingleProduct = ( { images, title, price, brand, dimensions } ) => {
    return (
        <>
            <div className="p-5 shadow-2xl my-3 shadow-black">
                <img src={images[0]} alt="" />
                <h2 className="">
                    {title}
                </h2>
                <p className="text-green-600 font-semibold">
                    ${price}
                </p>
                <div className="font-semibold text-sm text-gray-600">
                    {brand}
                </div>

                <p className="text-xs text-gray-500 ">
                    {dimensions.depth} cm x {dimensions.height} cm x {dimensions.width} cm
                </p>
            </div>
        </>
    )
}

export default SingleProduct