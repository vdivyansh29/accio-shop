import React from 'react'
import { toast, Slide } from 'react-toastify'

export default function AddToCart({ setCartItems, item, cartItems }) {

    console.log(cartItems, 'cart-items in addtoCart compo')
    return (
        <button onClick={() => {
            console.log("this item needs to be added to cart", item)

            toast.success('🦄 Item added to Cart!', {
                position: "top-right",
                autoClose: 1000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                transition: Slide,
            });

            setCartItems((prev) => {

                const previousRecords = [...prev]
                previousRecords.push(item)

                return previousRecords
            })
        }} className='bg-transparent hover:bg-blue-500 text-blue-700 font-semibold hover:text-white py-2 px-4 border border-blue-500 hover:border-transparent rounded w-full'>Add To Cart</button>
    )
}