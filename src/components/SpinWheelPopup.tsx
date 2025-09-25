"use client"

import { useState, useEffect } from 'react'
import { X } from 'lucide-react'

export function SpinWheelPopup() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')

  useEffect(() => {
    setIsMounted(true)
    // Show popup after component mounts to avoid hydration mismatch
    const timer = setTimeout(() => setIsOpen(true), 3000)
    return () => clearTimeout(timer)
  }, [])

  // Don't render anything until component is mounted
  if (!isMounted || !isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-pink-400 via-purple-500 to-pink-600 rounded-lg p-8 max-w-4xl w-full relative">
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 text-white hover:text-gray-200"
        >
          <X size={24} />
        </button>

        <div className="flex flex-col lg:flex-row items-center gap-8">
          {/* Wheel */}
          <div className="relative">
            <div className="w-80 h-80 rounded-full border-8 border-white relative overflow-hidden">
              {/* Wheel segments */}
              <div className="absolute inset-0">
                <svg viewBox="0 0 400 400" className="w-full h-full">
                  {/* Different colored segments */}
                  <path d="M 200,200 L 200,0 A 200,200 0 0,1 341.42,58.58 Z" fill="#FF69B4" />
                  <path d="M 200,200 L 341.42,58.58 A 200,200 0 0,1 400,200 Z" fill="#8A2BE2" />
                  <path d="M 200,200 L 400,200 A 200,200 0 0,1 341.42,341.42 Z" fill="#FF1493" />
                  <path d="M 200,200 L 341.42,341.42 A 200,200 0 0,1 200,400 Z" fill="#9932CC" />
                  <path d="M 200,200 L 200,400 A 200,200 0 0,1 58.58,341.42 Z" fill="#FF69B4" />
                  <path d="M 200,200 L 58.58,341.42 A 200,200 0 0,1 0,200 Z" fill="#8A2BE2" />
                  <path d="M 200,200 L 0,200 A 200,200 0 0,1 58.58,58.58 Z" fill="#FF1493" />
                  <path d="M 200,200 L 58.58,58.58 A 200,200 0 0,1 200,0 Z" fill="#9932CC" />
                </svg>

                {/* Wheel text labels */}
                <div className="absolute inset-0 text-white text-sm font-bold">
                  <div className="absolute top-16 left-1/2 transform -translate-x-1/2 -rotate-45">15% OFF</div>
                  <div className="absolute top-1/2 right-16 transform -translate-y-1/2 rotate-45">Almost Won</div>
                  <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 rotate-45">100% OFF</div>
                  <div className="absolute top-1/2 left-16 transform -translate-y-1/2 -rotate-45">5% OFF</div>
                  <div className="absolute top-20 right-20 transform rotate-12">Sorry</div>
                  <div className="absolute bottom-20 right-20 transform -rotate-12">Better Luck for Next Time!</div>
                </div>
              </div>

              {/* Center circle */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-yellow-400 rounded-full border-4 border-white flex items-center justify-center">
                <div className="w-8 h-8 bg-green-500 rounded-full"></div>
              </div>
            </div>

            {/* Pointer */}
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-b-8 border-l-transparent border-r-transparent border-b-white"></div>
          </div>

          {/* Content */}
          <div className="text-white text-center lg:text-left">
            <h2 className="text-3xl font-bold mb-4">
              Special offer for our The Dalles customers—Spin the wheel to win free orders and exclusive discounts!
            </h2>
            <p className="mb-6">
              Enter your full name and valid email to <span className="font-bold">spin the wheel</span> for a chance to win.
            </p>

            <div className="space-y-4 max-w-md">
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 rounded text-gray-800"
              />
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 rounded text-gray-800"
              />

              <label className="flex items-start space-x-2 text-sm">
                <input type="checkbox" className="mt-1" />
                <span>I agree to my personal data being stored and used to receive the newsletter</span>
              </label>

              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded transition-colors">
                Try Your Luck!!
              </button>

              <p className="text-xs">Powered by OptinSpins</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
