import React from 'react'
import {Link,BrowserRouter, Route, Routes} from 'react-router-dom'
import { useState } from 'react'
import Home from './home'
import About from './About'
import Project from './Project'
import Message from './Message'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/message" element={<Message/>} />
        <Route path="/project" element={<Project />} />
      </Routes>
    </BrowserRouter>
  )
    
  
}

export default App
