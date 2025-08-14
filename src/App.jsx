import React, { useState } from "react"
import { Toaster } from 'react-hot-toast';
import Nav from "./views/Nav"
import Home from "./views/Home"
import About from "./views/About"
import Skills from "./views/Skills"
import Projet from "./views/Projet"
import Contact from "./views/Contact"
import './I18n';
function App() {
  const [th, setTh] = useState("")
  return (
    <>
      <div className="portfolio-container">
        <Nav ths={setTh} />
        <Home ths={th} />
        <About />
        <Skills />
        <Projet />
        <Contact />
      </div>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
        }}
      />
    </>
  )
}

export default App
