import { useState } from 'react'
import Header from './Header/Header'
import About from './About/About'
import IEP from './IEP/IEP';
import Services from './Services/Services'
import Contact from './Contact/Contact'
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
        <Contact></Contact>
        <Footer></Footer>
      </div>
    </>
  )
}

export default App
