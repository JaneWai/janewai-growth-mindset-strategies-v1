import React from 'react'
import { Building2, Users, MessageSquare, TrendingUp } from 'lucide-react'

const About = () => {
  return (
    <section className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-xl">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              About Myself & My Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Currently Head of Community at ChatAndBuild and NFA, with a unique journey 
              from corporate structure to community-driven innovation.
            </p>
          </div>
        </div>
        
        {/* Journey Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Left Column - Corporate Background */}
          <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center">
                <Building2 className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800">Corporate Foundation</h3>
                <p className="text-gray-600">IBM & Structured Environment</p>
              </div>
            </div>
            <p className="text-gray-700 leading-relaxed mb-6">
              My career began in corporate life at IBM, where structure and discipline shaped my early years. 
              This environment provided the essential foundation of professional rigor and systematic thinking.
            </p>
            <div className="backdrop-blur-md bg-white/15 rounded-2xl p-4 border border-white/20">
              <p className="text-sm text-gray-600 italic">
                "Four pieces of advice from managers became the turning points that guided how I behave, interact, and grow."
              </p>
            </div>
          </div>
          
          {/* Right Column - Current Role */}
          <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-cyan-500/20 rounded-2xl flex items-center justify-center">
                <Users className="w-8 h-8 text-cyan-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800">Community Leadership</h3>
                <p className="text-gray-600">ChatAndBuild & NFA</p>
              </div>
            </div>
            <p className="text-gray-700 leading-relaxed mb-6">
              Now as Head of Community, I bridge the gap between innovators, developers, and real-world needs. 
              This transition taught me the power of combining structure with innovation.
            </p>
            <div className="backdrop-blur-md bg-white/15 rounded-2xl p-4 border border-white/20">
              <p className="text-sm text-gray-600 italic">
                "The foundation gave me discipline; the transition gave me the courage to explore and push limits."
              </p>
            </div>
          </div>
        </div>
        
        {/* Key Insights */}
        <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-xl">
          <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">Key Transformation Insights</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-teal-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <MessageSquare className="w-6 h-6 text-teal-600" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-2">Managerial Wisdom</h4>
                <p className="text-gray-600">Four pivotal pieces of advice that shaped my professional behavior and growth mindset.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-2">Career Evolution</h4>
                <p className="text-gray-600">From structured corporate environment to dynamic community-driven innovation leadership.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
