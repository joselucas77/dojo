"use client"

interface PageLoadingProps {
  title?: string
  subtitle?: string
}

export function PageLoading({ title = "Carregando", subtitle }: PageLoadingProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center space-y-6">
        {/* Simplified Loading Animation */}
        <div className="relative">
          <div className="w-20 h-20 mx-auto relative">
            <div className="absolute inset-0 border-4 border-red-200 rounded-full animate-spin border-t-red-600"></div>
            <div className="absolute inset-2 border-4 border-orange-200 rounded-full animate-spin-reverse border-r-orange-600"></div>
            <div className="absolute inset-4 bg-gradient-to-br from-red-600 to-orange-600 rounded-full flex items-center justify-center">
              <div className="w-6 h-6 bg-white rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
          {subtitle && <p className="text-gray-600">{subtitle}</p>}
        </div>
      </div>
    </div>
  )
}
