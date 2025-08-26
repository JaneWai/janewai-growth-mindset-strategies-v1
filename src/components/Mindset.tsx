import React from 'react'
import { Shield, Heart, Handshake, Users, Zap, Target } from 'lucide-react'

const qualities = [
  {
    icon: Shield,
    title: "Integrity",
    description: "Building trust through consistent, honest actions and transparent communication in all professional relationships.",
    color: "blue"
  },
  {
    icon: Heart,
    title: "Sincerity",
    description: "Authentic engagement with genuine care for others' success and meaningful contribution to team goals.",
    color: "rose"
  },
  {
    icon: Handshake,
    title: "Respect",
    description: "Valuing diverse perspectives, treating colleagues with dignity, and fostering inclusive collaboration.",
    color: "green"
  },
  {
    icon: Users,
    title: "Humility",
    description: "Embracing continuous learning, acknowledging mistakes, and recognizing others' contributions to success.",
    color: "purple"
  },
  {
    icon: Zap,
    title: "Bravery",
    description: "Taking calculated risks, speaking up for what's right, and stepping outside comfort zones for growth.",
    color: "orange"
  },
  {
    icon: Target,
    title: "Hunger to Thrive",
    description: "Maintaining relentless pursuit of excellence, continuous improvement, and meaningful impact.",
    color: "cyan"
  }
]

const Mindset = () => {
  return (
    <section className="relative py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-xl max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              The Mindset & Qualities for Any Workplace
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              To thrive in either corporate or startup environments, these 6 qualities are essential for success.
            </p>
            
            {/* Swimming Pool Analogy */}
            <div className="backdrop-blur-md bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-2xl p-6 border border-white/30">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">🏊‍♂️ The Swimming Pool Analogy</h3>
              <p className="text-gray-700 leading-relaxed">
                <strong>Without these qualities, don't jump straight into the ocean (startup world)—you'll drown.</strong><br/>
                Start in the swimming pool (corporate world), where structure helps you "learn to swim." 
                Once ready, the ocean will be where you can truly explore and push limits.
              </p>
            </div>
          </div>
        </div>
        
        {/* Qualities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {qualities.map((quality, index) => {
            const Icon = quality.icon
            const colorClasses = {
              blue: "bg-blue-500/20 text-blue-600 border-blue-500/30",
              rose: "bg-rose-500/20 text-rose-600 border-rose-500/30",
              green: "bg-green-500/20 text-green-600 border-green-500/30",
              purple: "bg-purple-500/20 text-purple-600 border-purple-500/30",
              orange: "bg-orange-500/20 text-orange-600 border-orange-500/30",
              cyan: "bg-cyan-500/20 text-cyan-600 border-cyan-500/30"
            }
            
            return (
              <div 
                key={index}
                className="group backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 border ${colorClasses[quality.color as keyof typeof colorClasses]}`}>
                  <Icon className="w-8 h-8" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-800 mb-4">{quality.title}</h3>
                <p className="text-gray-600 leading-relaxed">{quality.description}</p>
                
                {/* Hover Effect */}
                <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="h-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent rounded-full"></div>
                </div>
              </div>
            )
          })}
        </div>
        
        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-xl max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Ready to Develop These Qualities?</h3>
            <p className="text-gray-600 mb-6">
              These foundational qualities will serve you whether you choose the structured path of corporate life 
              or the dynamic journey of startup innovation.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="backdrop-blur-md bg-blue-500/20 text-blue-700 px-4 py-2 rounded-full text-sm font-medium border border-blue-500/30">
                Corporate Ready
              </span>
              <span className="backdrop-blur-md bg-cyan-500/20 text-cyan-700 px-4 py-2 rounded-full text-sm font-medium border border-cyan-500/30">
                Startup Ready
              </span>
              <span className="backdrop-blur-md bg-teal-500/20 text-teal-700 px-4 py-2 rounded-full text-sm font-medium border border-teal-500/30">
                Future Ready
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Mindset
