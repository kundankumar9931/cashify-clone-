import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Services from './Components/Services'
import Stores from './Components/Stores'
import Questions from './Components/Questions'
import Article from './Components/Article'
import Scroll from './Components/Scroll'
import MobileDetails from './Components/MobileDetails'
import Login from './Components/Login'
import SignUp from './Components/SignUp'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<><Scroll/><Services/><Stores/><Questions/><Article/></>} />
        <Route path="/home" element={<><Scroll/><Services/><Stores/><Questions/><Article/></>} />
        <Route path="/details" element={<MobileDetails />} />
        <Route path="/mobiledetails" element={<MobileDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
