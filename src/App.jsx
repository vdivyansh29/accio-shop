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
import CartItems from './components/CartItems'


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


      <CartItems isSideBarOpen={isSideBarOpen} setIsSideBarOpen={setIsSideBarOpen} cartItems={cartItems} setCartItems={setCartItems} />
      <ToastContainer />
    </div>
  )
}

export default App
