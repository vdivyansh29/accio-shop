import './App.css'
import Header from './components/Header'
import heroImg from './assets/hero.png'
import viteLogo from './assets/vite.svg'
import reactLogo from './assets/react.svg'
import ReactModal from 'react-modal'
import MensCategory from './components/MensCategory'
import { useState } from 'react'
import { IoCloseCircle } from "react-icons/io5";
import { ToastContainer } from 'react-toastify'
import JewelleryCategory from './components/JewelleryCategory'

 
function App() {

  const [cartItems, setCartItems] = useState([])
  const [isSideBarOpen, setIsSideBarOpen] = useState(false)

  // console.log(cartItems, 'cart items in app')

  return (
    <div className='min-h-screen bg-gray-50'>
      <Header cartItems={cartItems} setIsSideBarOpen={setIsSideBarOpen} />

      <main className='max-w-7xl mx-auto px-4 py-8'>
        <MensCategory setCartItems={setCartItems} cartItems={cartItems} />
        <JewelleryCategory setCartItems={setCartItems} cartItems={cartItems} />
      </main>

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
        <IoCloseCircle size={40} onClick={() => setIsSideBarOpen(false)} />

        {cartItems.map((item) => {
          return <p>
            {item.title} --- ₹{item.price}
          </p>
        })}

        <div>
          <span className='text-2xl font-bold'>
            Total Amount : ₹{cartItems.reduce((a, b) => {
              return a + b.price
            }, 0).toFixed(2)}
          </span>
        </div>

        <div>
          <button class="bg-orange-400 hover:bg-orange-500 text-white font-bold py-2 px-4 rounded">
            Order Now
          </button>
        </div>

      </ReactModal>

      <ToastContainer />
    </div>
  )
}

export default App
