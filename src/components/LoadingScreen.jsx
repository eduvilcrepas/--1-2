import { useState, useEffect } from 'react'

function LoadingScreen() {
  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)

  const steps = [
    { icon: '📄', text: '학생부 읽는 중...' },
    { icon: '🔍', text: '활동 분석 중...' },
    { icon: '🎯', text: '목표 탐색 중...' },
    { icon: '🗺️', text: '로드맵 생성 중...' },
  ]

  useEffect(() => {
    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % steps.length)
    }, 800)

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) return prev
        return prev + Math.random() * 10
      })
    }, 300)

    return () => {
      clearInterval(stepInterval)
      clearInterval(progressInterval)
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="text-center">
        {/* Animated loader */}
        <div className="relative mb-8">
          <div className="w-32 h-32 mx-auto relative">
            {/* Spinning outer ring */}
            <div className="absolute inset-0 border-4 border-white/20 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-transparent border-t-white rounded-full animate-spin"></div>

            {/* Inner icon */}
            <div className="absolute inset-4 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
              <span className="text-4xl animate-pulse">{steps[currentStep].icon}</span>
            </div>
          </div>

          {/* Orbiting dots */}
          <div className="absolute inset-0 animate-spin" style={{ animationDuration: '3s' }}>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-yellow-400 rounded-full shadow-lg"></div>
          </div>
          <div className="absolute inset-0 animate-spin" style={{ animationDuration: '4s', animationDirection: 'reverse' }}>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-pink-400 rounded-full shadow-lg"></div>
          </div>
        </div>

        {/* Loading text */}
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
          AI가 분석하고 있어요
        </h2>
        <p className="text-white/80 text-lg mb-8 transition-all duration-300">
          {steps[currentStep].text}
        </p>

        {/* Progress bar */}
        <div className="w-64 mx-auto">
          <div className="h-2 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-white/60 text-sm mt-2">{Math.round(progress)}%</p>
        </div>

        {/* Fun facts */}
        <div className="mt-12 glass-card p-6 max-w-md mx-auto">
          <p className="text-gray-700 text-sm">
            <span className="font-semibold">💡 알고 계셨나요?</span><br/>
            학생부에 기록된 활동들의 연결고리를 찾으면<br/>
            나만의 스토리가 완성됩니다!
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoadingScreen
