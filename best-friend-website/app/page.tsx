"use client"

import { useState } from 'react'

export default function Home() {
  const [showMessage, setShowMessage] = useState(false)
  const [flowerGiven, setFlowerGiven] = useState(false)

  const handleGiveFlower = () => {
    setFlowerGiven(true)
    setTimeout(() => {
      setShowMessage(true)
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 overflow-hidden relative">
      {/* Floating white flowers background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${15 + Math.random() * 10}s`,
            }}
          >
            <div className="text-4xl opacity-70">🌸</div>
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        {/* Friend's name in the middle */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-7xl md:text-9xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4 drop-shadow-lg">
            [Your Friend's Name]
          </h1>
          <div className="flex justify-center gap-4 my-8">
            <span className="text-6xl animate-bounce" style={{ animationDelay: '0s' }}>🌸</span>
            <span className="text-6xl animate-bounce" style={{ animationDelay: '0.2s' }}>🌸</span>
            <span className="text-6xl animate-bounce" style={{ animationDelay: '0.4s' }}>🌸</span>
          </div>
        </div>

        {/* Give flower button */}
        {!flowerGiven && (
          <button
            onClick={handleGiveFlower}
            className="group relative px-12 py-6 bg-gradient-to-r from-pink-400 to-purple-400 text-white text-2xl font-bold rounded-full shadow-2xl hover:shadow-pink-300 hover:scale-110 transition-all duration-300 animate-pulse-slow"
          >
            <span className="flex items-center gap-3">
              <span className="text-4xl group-hover:scale-125 transition-transform">🌹</span>
              <span>Give a Flower</span>
              <span className="text-4xl group-hover:scale-125 transition-transform">🌹</span>
            </span>
          </button>
        )}

        {/* Flower giving animation */}
        {flowerGiven && !showMessage && (
          <div className="animate-flower-rise">
            <div className="text-9xl animate-spin-slow">🌹</div>
          </div>
        )}

        {/* Best friend message */}
        {showMessage && (
          <div className="animate-fade-in-up text-center max-w-2xl">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border-4 border-pink-200">
              <div className="text-6xl mb-6">💐</div>
              <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text mb-6">
                Will You Be My
              </h2>
              <h3 className="text-5xl md:text-6xl font-extrabold text-transparent bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text mb-6">
                Best Friend Forever?
              </h3>
              <div className="flex justify-center gap-4 text-5xl my-6">
                <span className="animate-bounce" style={{ animationDelay: '0s' }}>💕</span>
                <span className="animate-bounce" style={{ animationDelay: '0.1s' }}>✨</span>
                <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>💕</span>
                <span className="animate-bounce" style={{ animationDelay: '0.3s' }}>✨</span>
                <span className="animate-bounce" style={{ animationDelay: '0.4s' }}>💕</span>
              </div>
              <p className="text-xl text-gray-700 leading-relaxed">
                You mean the world to me, and I can't imagine my life without you. 
                Let's make beautiful memories together forever! 🌸
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Decorative corner flowers */}
      <div className="fixed top-0 left-0 text-8xl opacity-50 pointer-events-none">🌸</div>
      <div className="fixed top-0 right-0 text-8xl opacity-50 pointer-events-none">🌸</div>
      <div className="fixed bottom-0 left-0 text-8xl opacity-50 pointer-events-none">🌸</div>
      <div className="fixed bottom-0 right-0 text-8xl opacity-50 pointer-events-none">🌸</div>
    </div>
  )
}
