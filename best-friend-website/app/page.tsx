"use client"

import { useState } from 'react'

export default function Home() {
  const [noCount, setNoCount] = useState(0)
  const [yesPressed, setYesPressed] = useState(false)
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 })

  const noMessages = [
    "No",
    "Are you sure?",
    "Really sure?",
    "Think again!",
    "Don't be silly!",
    "Just give it a try!",
    "You'll regret this!",
    "Please reconsider!",
    "Are you certain?",
    "This is your last chance!",
    "Okay, but think twice!",
    "You're breaking my heart 💔",
    "I'm gonna cry... 😢",
    "Please... 🥺",
    "I'll be sad forever 😭"
  ]

  const handleNoClick = () => {
    setNoCount(noCount + 1)
    // Move the No button to a random position
    const maxX = window.innerWidth - 200
    const maxY = window.innerHeight - 100
    const randomX = Math.random() * maxX
    const randomY = Math.random() * maxY
    setNoButtonPosition({ x: randomX, y: randomY })
  }

  const handleNoHover = () => {
    // Move button away on hover too
    const maxX = window.innerWidth - 200
    const maxY = window.innerHeight - 100
    const randomX = Math.random() * maxX
    const randomY = Math.random() * maxY
    setNoButtonPosition({ x: randomX, y: randomY })
  }

  const getNoButtonText = () => {
    return noMessages[Math.min(noCount, noMessages.length - 1)]
  }

  const getYesButtonSize = () => {
    const baseSize = 1 + noCount * 0.3
    return Math.min(baseSize, 4)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 overflow-hidden relative">
      {/* Floating flowers background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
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
            <div className="text-4xl opacity-60">🌸</div>
          </div>
        ))}
      </div>

      {/* Main content */}
      {!yesPressed ? (
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
          <div className="text-center animate-fade-in">
            {/* Main question */}
            <div className="mb-8">
              <div className="text-7xl mb-6">🥺</div>
              <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-4">
                Will you be my
              </h1>
              <h2 className="text-6xl md:text-8xl font-extrabold bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 bg-clip-text text-transparent">
                Best Friend?
              </h2>
            </div>

            {/* Buttons container */}
            <div className="flex items-center justify-center gap-8 mt-12 relative">
              {/* Yes button - grows with each No click */}
              <button
                onClick={() => setYesPressed(true)}
                className="px-8 py-4 bg-gradient-to-r from-green-400 to-green-500 text-white font-bold rounded-full shadow-2xl hover:shadow-green-300 hover:scale-110 transition-all duration-300 z-20"
                style={{
                  transform: `scale(${getYesButtonSize()})`,
                  fontSize: `${1 + noCount * 0.1}rem`
                }}
              >
                Yes! 💚
              </button>

              {/* No button - moves away */}
              <button
                onClick={handleNoClick}
                onMouseEnter={handleNoHover}
                className="px-8 py-4 bg-gradient-to-r from-gray-400 to-gray-500 text-white font-bold rounded-full shadow-lg hover:shadow-gray-300 transition-all duration-300"
                style={{
                  position: noCount > 0 ? 'fixed' : 'relative',
                  left: noCount > 0 ? `${noButtonPosition.x}px` : 'auto',
                  top: noCount > 0 ? `${noButtonPosition.y}px` : 'auto',
                  transition: 'all 0.3s ease'
                }}
              >
                {getNoButtonText()}
              </button>
            </div>

            {/* Encouragement text */}
            {noCount > 3 && (
              <div className="mt-8 animate-fade-in">
                <p className="text-2xl text-purple-600 font-semibold">
                  The "Yes" button is getting bigger! 😊
                </p>
              </div>
            )}
          </div>
        </div>
      ) : (
        // Success screen
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
          <div className="animate-fade-in-up text-center max-w-3xl">
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border-4 border-pink-300">
              <div className="text-8xl mb-6 animate-bounce">🎉</div>
              <h1 className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-6">
                Yaaay! 🥳
              </h1>
              <div className="flex justify-center gap-3 text-6xl my-8">
                <span className="animate-bounce" style={{ animationDelay: '0s' }}>💕</span>
                <span className="animate-bounce" style={{ animationDelay: '0.1s' }}>✨</span>
                <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>🌸</span>
                <span className="animate-bounce" style={{ animationDelay: '0.3s' }}>✨</span>
                <span className="animate-bounce" style={{ animationDelay: '0.4s' }}>💕</span>
              </div>
              <p className="text-2xl md:text-3xl text-gray-800 font-semibold mb-6">
                We're Best Friends Forever! 🎊
              </p>
              <p className="text-xl text-gray-700 leading-relaxed">
                You mean the world to me! Let's create amazing memories together,
                share countless laughs, and be there for each other always! 🌈✨
              </p>
              <div className="mt-8 text-6xl">
                <span className="inline-block animate-pulse-slow">💝</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Decorative corner flowers */}
      <div className="fixed top-0 left-0 text-7xl opacity-40 pointer-events-none">🌸</div>
      <div className="fixed top-0 right-0 text-7xl opacity-40 pointer-events-none">🌸</div>
      <div className="fixed bottom-0 left-0 text-7xl opacity-40 pointer-events-none">🌸</div>
      <div className="fixed bottom-0 right-0 text-7xl opacity-40 pointer-events-none">🌸</div>
    </div>
  )
}
