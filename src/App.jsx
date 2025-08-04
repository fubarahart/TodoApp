//Video 069

import React from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Home from './Home.jsx'
import ContactPage from './Pages/ContactPage.jsx'
import Services from './Pages/Services.jsx'

const App = () => {
  return (
    <div>
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/contact" element={<ContactPage />}/>
                <Route path="/services" element={<Services />}/>
            </Routes>
        </Router>
    </div> 
  )
}

export default App 