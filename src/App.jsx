import { useState } from 'react'
import './App.css'
import LoginForm from './components/Hero'
import Headers from './components/Headers'
import Home from './pages/Home'
function App() {


  return (
    <>
      <div>
        <Headers />
        <Home />
      </div >
    </>
  )
}

export default App
