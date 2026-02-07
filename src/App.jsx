import React from 'react'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Home from './Components/HomePage/Home'

const App = () => {
  return (
    <>
    <div className='bg-black'>
      <Navbar/>
        <Home/>
      <Footer/>
      </div>
    </>
  )
}

export default App