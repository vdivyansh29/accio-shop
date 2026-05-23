import React, { useRef, useState } from 'react'
import emailjs from '@emailjs/browser';
import { toast } from 'react-toastify'

export const Mail = () => {
    const form = useRef()
    const [loading, setLoading] = useState(false)

    const sendEmail = (e) => {
        e.preventDefault()
        setLoading(true)

        const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
        const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
        const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

        emailjs
            .sendForm(serviceID, templateID, form.current, publicKey)
            .then(
                () => {
                    toast.success('Email sent! We will reach out soon.')
                    setLoading(false)
                    form.current.reset()
                },
                (error) => {
                    console.error('Email send failed:', error)
                    toast.error('Failed to send email. Try again later.')
                    setLoading(false)
                }
            )
    }

    return (
        <form ref={form} onSubmit={sendEmail} className="max-w-md mx-auto space-y-3 bg-white p-4 rounded shadow">
            <label className='block text-sm font-medium'>Name</label>
            <input type="text" className='w-full border px-3 py-2 rounded' name='user_name' required />

            <label className='block text-sm font-medium'>Email</label>
            <input type="email" className='w-full border px-3 py-2 rounded' name='user_email' required />

            <label className='block text-sm font-medium'>Message</label>
            <textarea name="message" className='w-full border px-3 py-2 rounded' rows='4' required />

            <button disabled={loading} className={`w-full py-2 rounded text-white ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'}`}>
                {loading ? 'Sending...' : 'Send'}
            </button>
        </form>
    )
}