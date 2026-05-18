import React, { useState } from 'react'
import ReactModal from 'react-modal'
import { IoCloseCircle } from 'react-icons/io5'

export default function CartItems({ isSideBarOpen, setIsSideBarOpen, cartItems, setCartItems }) {

    const [isSending, setIsSending] = useState(false)


    // Compute totals
    const subtotal = cartItems.reduce((s, i) => s + Number(i.price || 0), 0)
    const shipping = 0 // took as an example, will make it dynamic afterwards
    const tax = +(subtotal * 0.05).toFixed(2)
    const total = +(subtotal + shipping + tax).toFixed(2)

    return (
        <ReactModal isOpen={isSideBarOpen}
            style={{
                overlay: { backgroundColor: "rgba(255,255,255,0.75)" },
                content: {
                    position: 'absolute',
                    top: '0',
                    left: 'auto',
                    right: '0',
                    bottom: '0',
                    border: '1px solid #ccc',
                    background: 'gray',
                    overflow: 'auto',
                    WebkitOverflowScrolling: 'touch',
                    borderRadius: '4px',
                    outline: 'none',
                    padding: '20px',
                    width: '30%'
                }
            }}
        >

            {/* Styling the top part of modal */}
            <div className='flex items-center justify-between mb-4'>
                <h2 className='text-xl font-bold'>Your Cart</h2>
                <button onClick={() => setIsSideBarOpen(false)} className='text-gray-600'>
                    <IoCloseCircle size={28} />
                </button>
            </div>


            <div>
                {cartItems.length === 0 ? (
                    <p>Cart is empty</p>
                ) : (
                    cartItems.map((item, index) => (
                        <div>
                            <img src={item.image} alt={item.title} />
                            <div>
                                <div>{item.title}</div>
                                <div>Qty: 1</div>
                            </div>
                            <div>${Number(item.price).toFixed(2)}</div>
                        </div>
                    ))
                )}
            </div>


            {/* Container showing order summary with subtotal, shipping , total amount etc... */}
            <div>
                <div className='flex justify-between text-gray-700 mb-2'>
                    <div>Subtotal</div>
                    <div>₹{subtotal.toFixed(2)}</div>
                </div>
                <div className='flex justify-between text-gray-700 mb-2'>
                    <div>Shipping</div>
                    <div>₹{shipping.toFixed(2)}</div>
                </div>
                <div className='flex justify-between text-gray-700 mb-2'>
                    <div>Taxes</div>
                    <div>₹{tax.toFixed(2)}</div>
                </div>
                <div className='flex justify-between text-gray-700 mb-2'>
                    <div>Order Total</div>
                    <div>₹{total.toFixed(2)}</div>
                </div>

                <button>
                    {isSending ? 'Placing order...' : 'Buy Now'}
                </button>
            </div>

        </ReactModal>
    )
}