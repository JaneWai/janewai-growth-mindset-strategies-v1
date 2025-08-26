import React from 'react'
import { GraduationCap, Users, Code, ArrowRight, Star, Target } from 'lucide-react'

const opportunities = [
  {
    title: "Campus OGs Program",
    subtitle: "Your First Step",
    description: "Your first step into our builder community. Experience the journey firsthand, not just hear about it.",
    icon: GraduationCap,
    color: "blue",
    features: ["Community Access", "Mentorship", "Real Projects", "Networking"]
  },
  {
    title: "Fellow Pathway",
    subtitle: "Leadership Track",
    description: "A progression track where you grow into community leaders and shape the future of innovation.",
    icon: Users,
    color: "cyan",
    features: ["Leadership Training", "Advanced Projects", "Team Management", "Strategic Planning"]
  },
  {
    title: "Community Developer Roles",
    subtitle: "Professional Experience",
    description: "Opportunities to work on real client projects, supporting end-to-end success in professional environments.",
    icon: Code,
    color: "teal",
    features: ["Client Projects", "Professional Mentoring", "Industry Experience", "Portfolio Building"]
  }
]

const Opportunities = () => {
  return (
    <section className="relative py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-xl max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Opportunities for Students
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              We want students to experience this journey, not just hear about it. 
              These are pathways to hands-on experience, credibility, and future opportunities.
            </p>
            
            <div className="backdrop-blur-md bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-2xl p-6 border border-white/30">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">🚀 More Than Internships</h3>
              <p className="text-gray-700">
                This is a pathway to hands-on experience, credibility, and future opportunities that go beyond traditional internship programs.
              </p>
            </div>
          </div>
        </div>
        
        {/* Opportunities Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {opportunities.map((opportunity, index) => {
            const Icon = opportunity.icon
            const colorClasses = {
              blue: "bg-blue-500/20 text-blue-600 border-blue-500/30",
              cyan: "bg-cyan-500/20 text-cyan-600 border-cyan-500/30",
              teal: "bg-teal-500/20 text-teal-600 border-teal-500/30"
            }
            
            return (
              <div 
                key={index}
                className="group backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 border ${colorClasses[opportunity.color as keyof typeof colorClasses]}`}>
                  <Icon className="w-8 h-8" />
                </div>
                
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{opportunity.title}</h3>
                  <p className="text-sm font-medium text-gray-500 mb-4">{opportunity.subtitle}</p>
                  <p className="text-gray-600 leading-relaxed">{opportunity.description}</p>
                </div>
                
                <div className="space-y-3">
                  {opportunity.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>
                
                {/* Hover Effect */}
                <div className="mt-6 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="flex items-center gap-2 text-blue-600 font-medium">
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        
        {/* Progression Path */}
        <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-xl">
          <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">Your Journey Progression</h3>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Step 1 */}
            <div className="flex-1 text-center">
              <div className="w-20 h-20 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-500/30">
                <GraduationCap className="w-10 h-10 text-blue-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-800 mb-2">Start</h4>
              <p className="text-gray-600 text-sm">Campus OGs Program</p>
            </div>
            
            <ArrowRight className="w-8 h-8 text-gray-400 rotate-90 md:rotate-0" />
            
            {/* Step 2 */}
            <div className="flex-1 text-center">
              <div className="w-20 h-20 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-cyan-500/30">
                <Users className="w-10 h-10 text-cyan-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-800 mb-2">Grow</h4>
              <p className="text-gray-600 text-sm">Fellow Pathway</p>
            </div>
            
            <ArrowRight className="w-8 h-8 text-gray-400 rotate-90 md:rotate-0" />
            
            {/* Step 3 */}
            <div className="flex-1 text-center">
              <div className="w-20 h-20 bg-teal-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-teal-500/30">
                <Code className="w-10 h-10 text-teal-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-800 mb-2">Excel</h4>
              <p className="text-gray-600 text-sm">Community Developer</p>
            </div>
            
            <ArrowRight className="w-8 h-8 text-gray-400 rotate-90 md:rotate-0" />
            
            {/* Step 4 */}
            <div className="flex-1 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-yellow-500/30">
                <Star className="w-10 h-10 text-yellow-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-800 mb-2">Lead</h4>
              <p className="text-gray-600 text-sm">Industry Impact</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Opportunities
