import React from 'react'
import { Building2, Rocket, Heart, Brain, ArrowRight } from 'lucide-react'

const Guidance = () => {
  return (
    <section className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-xl">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Final Guidance for Students
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose your path wisely, but remember: it's about building your character and mindset first, then your career.
            </p>
          </div>
        </div>
        
        {/* Path Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Corporate Path */}
          <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center">
                <Building2 className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800">Corporate Jobs</h3>
                <p className="text-gray-600">Structure & Foundation</p>
              </div>
            </div>
            
            <p className="text-gray-700 leading-relaxed mb-6">
              Corporate jobs give structure—great for learning discipline and teamwork. 
              This path provides a solid foundation with established processes, mentorship, and clear career progression.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Structured Learning Environment</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Established Mentorship Programs</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Clear Career Progression</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Professional Discipline & Teamwork</span>
              </div>
            </div>
          </div>
          
          {/* Startup Path */}
          <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-cyan-500/20 rounded-2xl flex items-center justify-center">
                <Rocket className="w-8 h-8 text-cyan-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800">Startup Culture</h3>
                <p className="text-gray-600">Freedom & Innovation</p>
              </div>
            </div>
            
            <p className="text-gray-700 leading-relaxed mb-6">
              Startup culture gives freedom—great for testing courage and creativity. 
              This path offers dynamic challenges, rapid growth opportunities, and the chance to make significant impact.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Dynamic & Fast-Paced Environment</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Creative Problem Solving</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Rapid Growth Opportunities</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                <span className="text-sm text-gray-600">High Impact & Ownership</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Core Message */}
        <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-xl mb-12">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-10 h-10 text-purple-600" />
            </div>
            <h3 className="text-3xl font-bold text-gray-800 mb-4">The Universal Truth</h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Whichever path you choose, remember: <strong>it's about building your character and mindset first, then your career.</strong>
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="backdrop-blur-md bg-white/15 rounded-2xl p-6 border border-white/20">
              <div className="flex items-center gap-3 mb-3">
                <Brain className="w-6 h-6 text-blue-600" />
                <h4 className="text-lg font-semibold text-gray-800">Character First</h4>
              </div>
              <p className="text-gray-600">
                Develop integrity, sincerity, respect, humility, bravery, and hunger to thrive. 
                These qualities will serve you regardless of your chosen path.
              </p>
            </div>
            
            <div className="backdrop-blur-md bg-white/15 rounded-2xl p-6 border border-white/20">
              <div className="flex items-center gap-3 mb-3">
                <ArrowRight className="w-6 h-6 text-cyan-600" />
                <h4 className="text-lg font-semibold text-gray-800">Career Second</h4>
              </div>
              <p className="text-gray-600">
                With strong character and the right mindset, career success becomes a natural outcome 
                rather than a struggle.
              </p>
            </div>
          </div>
        </div>
        
        {/* Closing Message */}
        <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-xl text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Giving Back to the Community</h3>
          <p className="text-gray-600 mb-6 max-w-3xl mx-auto leading-relaxed">
            I see this as giving back to the community. My hope is that you walk away not just with career tips, 
            but with clarity on how to prepare yourself mentally and emotionally for the workforce.
          </p>
          
          <div className="backdrop-blur-md bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-2xl p-6 border border-white/30">
            <p className="text-gray-700 font-medium">
              And if you're curious and ready to test yourself in the "ocean," 
              <span className="text-blue-600 font-semibold"> ChatAndBuild's Campus OGs is waiting.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Guidance
