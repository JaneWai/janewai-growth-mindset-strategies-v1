import React from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Mindset from './components/Mindset'
import ChatAndBuild from './components/ChatAndBuild'
import RUNEBond from './components/RUNEBond'
import Opportunities from './components/Opportunities'
import Guidance from './components/Guidance'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 font-inter">
      <div className="relative">
        {/* Background Pattern */}
        <div className="fixed inset-0 opacity-30">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 via-cyan-400/20 to-teal-400/20"></div>
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
                             radial-gradient(circle at 75% 75%, rgba(6, 182, 212, 0.1) 0%, transparent 50%)`
          }}></div>
        </div>
        
        <Hero />
        <About />
        <Mindset />
        <ChatAndBuild />
        <RUNEBond />
        <Opportunities />
        <Guidance />
        <Footer />
      </div>
    </div>
  )
}

export default App
