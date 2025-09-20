import React from 'react'

const SingleUser = ( { avatar_url, login, id } ) => {
    return (
        <>
            <div className="shadow-2xl my-3 p-5 rounded-xl shadow-amber-400">
                <img src={avatar_url} className='w-full' alt="" />
                <div className="flex">
                    <h4 className="text-xl capitalize text-center text-gray-600">
                        {id}.{login}
                    </h4>
                </div>
            </div>
        </>
    )
}

export default SingleUser