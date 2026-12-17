import { useState } from 'react'
import Header from './Header/Header'
import About from './About/About'
import IEP from './IEP/IEP';
import Services from './Services/Services'
import Footer from './Footer/Footer'
import './App.css'

function App() {

  return (
    <>
      <div className="App">
        <Header></Header>
        <About></About>
        <IEP></IEP>
        <Services></Services>
        <Footer></Footer>
      </div>
    </>
  )
}

export default App
