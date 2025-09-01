import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from 'react'
import StopWatch from './StopWatch'
import './App.css';
import Timer from './Timer';
import FootBar from "./navigation/Footer";

function App() {

  return (
    <BrowserRouter>

      <Routes>
        <Route path="/" element={<StopWatch/>}/>
        <Route path="/Timer" element={<Timer/>}/>
 
      </Routes>
      <FootBar />
    </BrowserRouter>
  
  )
}

export default App
