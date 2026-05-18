import React from 'react'
import data from '../utils/data.json'
import { RiStarSFill } from "react-icons/ri";
import AddToCart from './AddToCart';


function JewelleryCategory({ setCartItems, cartItems }) {


    const jewelleryCategoryItems = data.filter((item) => item.category == 'jewelery')

    console.log(jewelleryCategoryItems)

    return (
        <section className='px-2 md:px-6 lg:px-8 py-4'>
            <h2 className='font-extrabold text-3xl mb-6 text-gray-800'>Jewellery's Category</h2>

            <div className='grid grid-cols-1 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2'>
                {jewelleryCategoryItems.map((item) => {

                    return <div key={item.id} className='relative w-fit font-bold text=l'>

                        <img src={item.image} alt="jewellery category" className='h-90 w-60' />

                        <div className='absolute bottom-0 bg-white/50 w-full'>
                            <h4 className='text-center'>{item.title}</h4>

                            <div className='flex justify-between'>

                                <span>{item.price}</span>
                                <span className='flex gap-1'>
                                    <RiStarSFill /> {item.rating.rate} ({item.rating.count})
                                </span>
                            </div>

                            <AddToCart setCartItems={setCartItems} item={item} cartItems={cartItems} />

                        </div>
                    </div>
                })}

            </div>
        </section>
    )
}

export default JewelleryCategory