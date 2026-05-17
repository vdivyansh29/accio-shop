import React from 'react'
import { FaShoppingCart } from "react-icons/fa";


export default function Header({ cartItems, setIsSideBarOpen }) {
    return (
        <div className='flex justify-between bg-slate-500 p-5'>
            <h3 className='text-3xl font-bold'>Accio - Shop</h3>

            <div className='relative cursor-pointer' onClick={() => setIsSideBarOpen(true)} >
                <FaShoppingCart size={40} />
                <span className='font-bold text-xl text-white absolute top-0 right-0'>{cartItems.length}</span>
            </div>

        </div>
    )   
}