import React from 'react'
import { ArrowDown, Users, Target, Lightbulb } from 'lucide-react'

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-6xl mx-auto text-center">
        {/* Glass Container */}
        <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 md:p-12 border border-white/20 shadow-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 backdrop-blur-md bg-white/20 rounded-full px-4 py-2 border border-white/30 mb-8">
            <Users className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-gray-700">University Talk Series</span>
          </div>
          
          {/* Main Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-800 mb-6 leading-tight">
            Growth Mindset
            <span className="block bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent">
              Strategies Career
            </span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
            Discover the essential mindset and qualities that will transform your career journey, 
            from corporate foundations to startup innovation and community building.
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="backdrop-blur-md bg-white/15 rounded-2xl p-6 border border-white/20">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-500/20 rounded-xl mb-4 mx-auto">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">6 Core</h3>
              <p className="text-gray-600">Essential Qualities</p>
            </div>
            
            <div className="backdrop-blur-md bg-white/15 rounded-2xl p-6 border border-white/20">
              <div className="flex items-center justify-center w-12 h-12 bg-cyan-500/20 rounded-xl mb-4 mx-auto">
                <Lightbulb className="w-6 h-6 text-cyan-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Real</h3>
              <p className="text-gray-600">Success Stories</p>
            </div>
            
            <div className="backdrop-blur-md bg-white/15 rounded-2xl p-6 border border-white/20">
              <div className="flex items-center justify-center w-12 h-12 bg-teal-500/20 rounded-xl mb-4 mx-auto">
                <Users className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Hands-on</h3>
              <p className="text-gray-600">Opportunities</p>
            </div>
          </div>
          
          {/* CTA Button */}
          <button className="group inline-flex items-center gap-3 backdrop-blur-md bg-gradient-to-r from-blue-500/80 to-cyan-500/80 hover:from-blue-600/90 hover:to-cyan-600/90 text-white px-8 py-4 rounded-2xl font-semibold text-lg border border-white/20 shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105">
            Explore the Journey
            <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform duration-300" />
          </button>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-400/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-cyan-400/20 rounded-full blur-xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-teal-400/20 rounded-full blur-xl animate-pulse delay-500"></div>
      </div>
    </section>
  )
}

export default Hero
