import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './component/Home'
import Bollywood from './component/Bollywood'
import Hollywood from './component/Hollywood'
import Fitness from './component/Fitness'
import Food from './component/Food'
import './App.css'
import Navbar from './component/Navbar'

const App = () => {
  return (
    <div>
      <BrowserRouter>
      
      <Navbar/>

      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/bollywood" element={<Bollywood/>}/>
        <Route path="/hollywood" element={<Hollywood/>}/>
        <Route path="/fitness" element={<Fitness/>}/>
        <Route path="/food" element={<Food/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
