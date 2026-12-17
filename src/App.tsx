import { useState } from 'react'
import Header from './Header/Header'
import About from './About/About'
import IEP from './IEP/IEP';
import './App.css'

function App() {

  return (
    <>
      <div className="App">
        <Header></Header>
        <About></About>
        <IEP></IEP>
      </div>
    </>
  )
}

export default App
