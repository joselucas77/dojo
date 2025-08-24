"use client"

import { useEffect, useState } from "react"

interface DojoLoadingProps {
  message?: string
  showProgress?: boolean
}

export function DojoLoading({ message = "Carregando...", showProgress = false }: DojoLoadingProps) {
  const [progress, setProgress] = useState(0)
  const [currentMessage, setCurrentMessage] = useState(0)

  const loadingMessages = [
    "Preparando o tatame...",
    "Organizando as faixas...",
    "Aquecendo os músculos...",
    "Concentrando a energia...",
    "Alinhando o chakra...",
    "Finalizando os preparativos...",
  ]

  useEffect(() => {
    if (showProgress) {
      const progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(progressInterval)
            return 100
          }
          return prev + Math.random() * 15
        })
      }, 200)

      return () => clearInterval(progressInterval)
    }
  }, [showProgress])

  useEffect(() => {
    const messageInterval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % loadingMessages.length)
    }, 2000)

    return () => clearInterval(messageInterval)
  }, [loadingMessages.length])

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 flex items-center justify-center">
      <div className="text-center space-y-8 p-8">
        {/* Logo/Icon Area */}
        <div className="relative">
          <div className="w-32 h-32 mx-auto relative">
            {/* Outer Ring - Rotating */}
            <div className="absolute inset-0 border-4 border-red-200 rounded-full animate-spin border-t-red-600"></div>

            {/* Middle Ring - Counter Rotating */}
            <div className="absolute inset-2 border-4 border-orange-200 rounded-full animate-spin-reverse border-r-orange-600"></div>

            {/* Inner Circle with Martial Arts Figure */}
            <div className="absolute inset-4 bg-gradient-to-br from-red-600 to-orange-600 rounded-full flex items-center justify-center shadow-lg">
              {/* Martial Arts Figure Animation */}
              <div className="relative">
                <div className="w-12 h-12 relative animate-pulse">
                  {/* Head */}
                  <div className="w-3 h-3 bg-white rounded-full mx-auto mb-1"></div>

                  {/* Body */}
                  <div className="w-1 h-6 bg-white mx-auto relative">
                    {/* Arms - Animated */}
                    <div className="absolute -left-2 top-1 w-4 h-1 bg-white rounded transform rotate-45 animate-bounce origin-left"></div>
                    <div className="absolute -right-2 top-1 w-4 h-1 bg-white rounded transform -rotate-45 animate-bounce origin-right"></div>

                    {/* Legs - Animated */}
                    <div className="absolute -left-1 bottom-0 w-3 h-1 bg-white rounded transform rotate-12 animate-pulse"></div>
                    <div className="absolute -right-1 bottom-0 w-3 h-1 bg-white rounded transform -rotate-12 animate-pulse"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Belt Elements */}
          <div className="absolute -top-4 -left-4 w-8 h-2 bg-yellow-400 rounded-full animate-float"></div>
          <div className="absolute -top-2 -right-6 w-6 h-2 bg-green-400 rounded-full animate-float-delayed"></div>
          <div className="absolute -bottom-4 -left-6 w-7 h-2 bg-blue-400 rounded-full animate-float"></div>
          <div className="absolute -bottom-2 -right-4 w-5 h-2 bg-purple-400 rounded-full animate-float-delayed"></div>
        </div>

        {/* Loading Text */}
        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
            <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
              Dojô System
            </span>
          </h2>

          <div className="h-6">
            <p className="text-lg text-gray-600 animate-fade-in-out">
              {showProgress ? loadingMessages[currentMessage] : message}
            </p>
          </div>

          {/* Progress Bar */}
          {showProgress && (
            <div className="w-64 mx-auto space-y-2">
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-red-500 to-orange-500 rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${Math.min(progress, 100)}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-500">{Math.round(Math.min(progress, 100))}%</p>
            </div>
          )}
        </div>

        {/* Motivational Quote */}
        <div className="max-w-md mx-auto">
          <blockquote className="text-sm text-gray-500 italic">
            "A jornada de mil milhas começa com um único passo"
          </blockquote>
          <cite className="text-xs text-gray-400 block mt-1">- Lao Tzu</cite>
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-red-300 rounded-full animate-float opacity-60"></div>
          <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-orange-300 rounded-full animate-float-delayed opacity-60"></div>
          <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-yellow-300 rounded-full animate-float opacity-40"></div>
          <div className="absolute bottom-1/3 right-1/3 w-2 h-2 bg-red-200 rounded-full animate-float-delayed opacity-50"></div>
        </div>
      </div>
    </div>
  )
}
