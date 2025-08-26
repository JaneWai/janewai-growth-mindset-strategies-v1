import React from 'react'
import { Heart, Users, Code, Mail, ExternalLink } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="relative py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Main Footer Content */}
        <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* About Section */}
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Growth Mindset Strategies</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Empowering university students with the mindset and qualities needed for career success 
                in both corporate and startup environments.
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Heart className="w-4 h-4" />
                <span>Built with passion for student success</span>
              </div>
            </div>
            
            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-4">Key Topics</h4>
              <ul className="space-y-2">
                <li><a href="#about" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">About My Journey</a></li>
                <li><a href="#mindset" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">6 Essential Qualities</a></li>
                <li><a href="#chatandbuild" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">ChatAndBuild Mission</a></li>
                <li><a href="#runebond" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">RUNEBond Success</a></li>
                <li><a href="#opportunities" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">Student Opportunities</a></li>
              </ul>
            </div>
            
            {/* Contact & Programs */}
            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-4">Get Involved</h4>
              <div className="space-y-3">
                <div className="backdrop-blur-md bg-white/15 rounded-xl p-3 border border-white/20">
                  <div className="flex items-center gap-2 mb-1">
                    <Users className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-medium text-gray-800">Campus OGs Program</span>
                  </div>
                  <p className="text-xs text-gray-600">Your first step into our builder community</p>
                </div>
                
                <div className="backdrop-blur-md bg-white/15 rounded-xl p-3 border border-white/20">
                  <div className="flex items-center gap-2 mb-1">
                    <Code className="w-4 h-4 text-cyan-600" />
                    <span className="text-sm font-medium text-gray-800">Community Developer</span>
                  </div>
                  <p className="text-xs text-gray-600">Work on real client projects</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Bottom Section */}
          <div className="border-t border-white/20 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-lg flex items-center justify-center">
                    <Users className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="font-semibold text-gray-800">ChatAndBuild</span>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <a href="#" className="hover:text-blue-600 transition-colors duration-200 flex items-center gap-1">
                    <Mail className="w-4 h-4" />
                    Contact
                  </a>
                  <a href="#" className="hover:text-blue-600 transition-colors duration-200 flex items-center gap-1">
                    <ExternalLink className="w-4 h-4" />
                    Learn More
                  </a>
                </div>
              </div>
              
              <div className="text-sm text-gray-500">
                © 2024 Growth Mindset Strategies Career. Built with ChatAndBuild.
              </div>
            </div>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute bottom-10 left-10 w-16 h-16 bg-blue-400/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-cyan-400/10 rounded-full blur-xl animate-pulse delay-1000"></div>
      </div>
    </footer>
  )
}

export default Footer
