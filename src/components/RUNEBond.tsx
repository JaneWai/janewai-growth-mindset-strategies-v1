import React from 'react'
import { TrendingUp, Clock, DollarSign, Users, ArrowRight } from 'lucide-react'

const RUNEBond = () => {
  return (
    <section className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-xl">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              RUNEBond: A Success Story
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              One example that shows the power of ChatAndBuild's model in action—from community problem to million-dollar solution.
            </p>
          </div>
        </div>
        
        {/* Success Story Timeline */}
        <div className="relative mb-16">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500/30 via-cyan-500/30 to-teal-500/30 rounded-full"></div>
          
          <div className="space-y-12">
            {/* Step 1 */}
            <div className="flex items-center justify-center">
              <div className="flex-1 text-right pr-8">
                <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-6 border border-white/20 shadow-xl">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Community Problem Identified</h3>
                  <p className="text-gray-600">A real need emerged from our community discussions and feedback.</p>
                </div>
              </div>
              <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center border-4 border-white/30 backdrop-blur-md z-10">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1 pl-8"></div>
            </div>
            
            {/* Step 2 */}
            <div className="flex items-center justify-center">
              <div className="flex-1 pr-8"></div>
              <div className="w-12 h-12 bg-cyan-500/20 rounded-full flex items-center justify-center border-4 border-white/30 backdrop-blur-md z-10">
                <ArrowRight className="w-6 h-6 text-cyan-600" />
              </div>
              <div className="flex-1 text-left pl-8">
                <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-6 border border-white/20 shadow-xl">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Rapid Prototyping</h3>
                  <p className="text-gray-600">We quickly prototyped a solution using our community-driven approach.</p>
                </div>
              </div>
            </div>
            
            {/* Step 3 */}
            <div className="flex items-center justify-center">
              <div className="flex-1 text-right pr-8">
                <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-6 border border-white/20 shadow-xl">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Community Development</h3>
                  <p className="text-gray-600">Community developers took the prototype and enhanced it further.</p>
                </div>
              </div>
              <div className="w-12 h-12 bg-teal-500/20 rounded-full flex items-center justify-center border-4 border-white/30 backdrop-blur-md z-10">
                <TrendingUp className="w-6 h-6 text-teal-600" />
              </div>
              <div className="flex-1 pl-8"></div>
            </div>
          </div>
        </div>
        
        {/* Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Timeline Achievement */}
          <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center">
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-gray-800">2 Weeks</h3>
                <p className="text-gray-600">From Concept to Live</p>
              </div>
            </div>
            <p className="text-gray-700 leading-relaxed">
              In just 2 weeks, RUNEBond went from a community-identified problem to a fully functional, 
              live solution. This demonstrates the incredible speed of our collaborative development model.
            </p>
          </div>
          
          {/* Financial Achievement */}
          <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-green-500/20 rounded-2xl flex items-center justify-center">
                <DollarSign className="w-8 h-8 text-green-600" />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-gray-800">$1M+</h3>
                <p className="text-gray-600">Tokens Bonded</p>
              </div>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Within months, RUNEBond successfully bonded over US$1M worth of tokens, 
              proving the market demand and the effectiveness of our community-driven solution.
            </p>
          </div>
        </div>
        
        {/* Success Formula */}
        <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-xl">
          <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">The Success Formula</h3>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-800">Community Spirit</h4>
            </div>
            
            <div className="text-2xl font-bold text-gray-400">+</div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-cyan-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-cyan-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-800">Rapid Building</h4>
            </div>
            
            <div className="text-2xl font-bold text-gray-400">+</div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <ArrowRight className="w-8 h-8 text-teal-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-800">Ownership Mindset</h4>
            </div>
            
            <div className="text-2xl font-bold text-gray-400">=</div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <DollarSign className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-800">Million Dollar Success</h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default RUNEBond
