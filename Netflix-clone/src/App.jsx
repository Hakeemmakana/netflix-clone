import React, { createContext, useEffect,useState } from 'react'
import Home from './pages/Home/Home'
import Login from './pages/Login/Login'
import './index.css'  
import { Route, Routes, useNavigate } from 'react-router-dom'
import Player from './pages/Player/Player'
import { auth } from './firebase'
import { onAuthStateChanged } from 'firebase/auth'
import { ToastContainer, } from 'react-toastify';
import Wishlist from './components/Context/WislistPage'
import { WishlistProvider } from './components/Context/WishlistContext'
import w3 from './components/Context/w3'






const App = () => {
  const navigate = useNavigate()
  useEffect(() => {
    onAuthStateChanged(auth, async (user) => {
      if (user) {
       
        console.log('logged In')
        navigate('/')
      } else {
    
        console.log('sing out')
        navigate('/login')
      }
    })
  }, [])
  return (
    <div>

      <ToastContainer theme='dark' />
      <WishlistProvider>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route path='/player/:id' element={<Player />} />
          <Route path='/wishlist' element={<Wishlist />} />
        </Routes>
      </WishlistProvider>
     
    
    </div>

  )
}

export default App
