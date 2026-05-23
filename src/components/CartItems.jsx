import React, { useState } from 'react'
import ReactModal from 'react-modal'
import { IoCloseCircle } from 'react-icons/io5'
import { toast } from 'react-toastify'
import emailjs from '@emailjs/browser'

export default function CartItems({ isSideBarOpen, setIsSideBarOpen, cartItems, setCartItems }) {

    const [isSending, setIsSending] = useState(false)

    // Compute totals
    const subtotal = cartItems.reduce((s, i) => s + Number(i.price || 0), 0)
    const shipping = 0                              // took as an example, will make it dynamic afterwards
    const tax = +(subtotal * 0.05).toFixed(2)       // +(value.toFixed(2)) -> This is uniary operator, that converts a value into a Number. Rather than using the traditional "Number(value.toFixed(2))" or "parseFloat(value.toFixed(2))" 
    const total = +(subtotal + shipping + tax).toFixed(2)

    const handleBuyNow = async () => {
        if (cartItems.length === 0) {
            toast.info('Your cart is empty')
            return
        }

        setIsSending(true)

        const serviceID = 'service_cj8fn58'
        const templateID = 'template_src3z8b'
        const publicKey = '4nxE3Xuix76oDCY81'

        const templateParams = {
            order_id: Math.floor(100000 + Math.random() * 900000).toString(),
            orders_html: buildOrdersHtml(cartItems),
            cost_shipping: shipping.toFixed(2),
            cost_tax: tax.toFixed(2),
            cost_total: total.toFixed(2),
            email: 'verma.divyansh0@gmail.com',
            name: 'Customer'
        }

        try {
            await emailjs.send(serviceID, templateID, templateParams, publicKey)
            toast.success('Order placed! Confimation email sent.')
            setCartItems([])                                                        // Clear cart after success
            setIsSideBarOpen(false)
        } catch (err) {
            console.error('Order email failed:', err)
            toast.error('Failed to send order email. Please try again.')
        } finally {
            setIsSending(false)
        }
    }

    // Build HTML list for orders
    const buildOrdersHtml = (items) => {
        if (!items || items.length === 0) return '<p>No items</p>';
        return items.map(it => `
            <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid #eee;">
                <div style="display:flex;gap:12px;align-items:center">
                <img src="${it.image}" style="width:60px;height:60px;object-fit:contain;border-radius:6px" />
                <div>
                    <div style="font-weight:600">${it.title}</div>
                    <div style="font-size:12px;color:#666">QTY: 1</div>
                </div>
                </div>
                <div style="font-weight:700;padding-left:12px">${Number(it.price).toFixed(2)}</div>
            </div>`).join('');
    }

    return (
        <ReactModal
            isOpen={isSideBarOpen}
            onRequestClose={() => setIsSideBarOpen(false)}
            overlayClassName='fixed inset-0 bg-black/40 z-40'
            className='absolute right-0 top-0 bottom-0 w-full sm:w-96 bg-gray-400 shadow-xl p-6 overflow-auto outline-none z-50'
        >

            {/* Styling the top part of modal */}
            <div className='flex items-center justify-between mb-4'>
                <h2 className='text-xl font-bold'>Your Cart</h2>
                <button onClick={() => setIsSideBarOpen(false)} className='text-gray-600'>
                    <IoCloseCircle size={28} />
                </button>
            </div>

            <div className='space-y-3'>
                {cartItems.length === 0 ? (
                    <p className='text-gray-500'>Cart is empty</p>
                ) : (
                    cartItems.map((item, index) => (
                        <div key={`${item.id}-${index}`} className='flex items-center gap-3 border rounded p-3 bg-gray-300'>
                            <img src={item.image} alt={item.title} className='h-30 w-20' />
                            <div className='flex-1'>
                                <div className='font-bold'>{item.title}</div>
                                <div className='text-sm text-gray-500'>Qty: 1</div>
                            </div>
                            <div className='font-bold'>₹{Number(item.price).toFixed(2)}</div>
                        </div>
                    ))
                )}
            </div>

            {/* Container showing order summary with subtotal, shipping , total amount etc only when the is something added to cart otherwise it is hidden*/}
            {cartItems.length > 0 && (
                <div className='mt-6 border-t pt-4'>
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
                    <div className='flex justify-between text-lg font-bold mt-4'>
                        <div>Order Total</div>
                        <div>₹{total.toFixed(2)}</div>
                    </div>

                    <button
                        onClick={handleBuyNow}
                        disabled={isSending}
                        className={`mt-5 w-full py-3 text-white font-semibold rounded ${isSending ? 'bg-gray-400 cursor-not-allowed' : 'bg-orange-500 hover:bg-orange-600'}`}>
                        {isSending ? 'Placing order...' : 'Buy Now'}
                    </button>
                </div>
            )}

        </ReactModal>
    )
}