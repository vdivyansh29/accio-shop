import React from 'react'
import data from '../utils/data.json'
import { RiStarSFill } from "react-icons/ri";
import AddToCart from './AddToCart';


export default function MensCategory({ setCartItems, cartItems }) {

    // console.log(data, 'json data in mens-category')
    const mensCategoryItems = data.filter((item) => item.category == 'mens-clothing')

    // console.log(mensCategoryItems, 'mens-clothing filter-data onlyy')

    return (
        <section className='px-2 md:px-6 lg:px-8 py-4'>
            <h2 className='font-extrabold text-3xl mb-6 text-gray-800'>Men's Category</h2>

            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
                {mensCategoryItems.map((item) => {

                    return <div key={item.id} className='relative w-fit font-bold text-l'>        {/* Want the div to take only the content width you can use any of these two attributes inside className -> 1. 'w-fit' or 2. 'inline-block */}

                        <img src={item.image} alt="men's clothing category" className='h-90 w-60' />        {/* Since the image link is not working we have used a static value here but this is how it should be done for dynamic => src={item.image} */}

                        <div className='absolute bottom-0 bg-white/50 w-full'>      {/* To acheive the blur effect I have used "bg-white/50" which means 50% of the bg will give transparent blur effect */}
                            <h4 className='text-center'>{item.title}</h4>

                            <div className='flex justify-between'>

                                <span>{item.price}</span>        {/* To get the "₹" sign => Ctrl + Alt + 4 */}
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
