import React from 'react'
import { Rocket, Users, Code, Lightbulb } from 'lucide-react'

const ChatAndBuild = () => {
  return (
    <section className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-xl">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              ChatAndBuild & Community Building
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Empowering rapid prototyping and bringing ideas to life through community-driven innovation.
            </p>
          </div>
        </div>
        
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Mission */}
          <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl flex items-center justify-center">
                <Rocket className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800">Our Mission</h3>
                <p className="text-gray-600">Rapid Prototyping & Innovation</p>
              </div>
            </div>
            <p className="text-gray-700 leading-relaxed mb-6">
              At ChatAndBuild, our mission is to empower rapid prototyping and let ideas come alive 
              through community builders. We believe in the power of collaborative innovation where 
              anyone can turn their vision into reality.
            </p>
            <div className="backdrop-blur-md bg-white/15 rounded-2xl p-4 border border-white/20">
              <p className="text-sm text-gray-600 italic">
                "Ideas without execution are just dreams. We make dreams executable."
              </p>
            </div>
          </div>
          
          {/* Role */}
          <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500/20 to-teal-500/20 rounded-2xl flex items-center justify-center">
                <Users className="w-8 h-8 text-cyan-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800">My Role</h3>
                <p className="text-gray-600">Head of Community</p>
              </div>
            </div>
            <p className="text-gray-700 leading-relaxed mb-6">
              My role as Head of Community is to bridge between innovators, developers, and real-world needs. 
              I facilitate connections, foster collaboration, and ensure our community thrives through 
              meaningful engagement and shared success.
            </p>
            <div className="backdrop-blur-md bg-white/15 rounded-2xl p-4 border border-white/20">
              <p className="text-sm text-gray-600 italic">
                "Community is the catalyst that transforms individual potential into collective impact."
              </p>
            </div>
          </div>
        </div>
        
        {/* Community Philosophy */}
        <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-xl">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-gray-800 mb-4">Community Philosophy</h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Community is not just about numbers—it's about creating spaces where people can build, fail, learn, and succeed together.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Code className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-800 mb-2">Build Together</h4>
              <p className="text-gray-600">Collaborative development where ideas become reality through shared expertise and passion.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-cyan-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="w-8 h-8 text-cyan-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-800 mb-2">Learn & Grow</h4>
              <p className="text-gray-600">Safe spaces for experimentation, learning from failures, and continuous improvement.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-teal-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-800 mb-2">Succeed as One</h4>
              <p className="text-gray-600">Celebrating collective achievements and supporting each member's journey to success.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ChatAndBuild
