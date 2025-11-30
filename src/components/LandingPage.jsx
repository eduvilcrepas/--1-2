import { useState, useEffect } from 'react'

function LandingPage({ onStart }) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-400/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>

        {/* Floating icons */}
        <div className="absolute top-20 left-10 text-4xl animate-float opacity-50">📚</div>
        <div className="absolute top-40 right-20 text-4xl animate-float opacity-50" style={{ animationDelay: '0.5s' }}>🎯</div>
        <div className="absolute bottom-40 left-20 text-4xl animate-float opacity-50" style={{ animationDelay: '1s' }}>🚀</div>
        <div className="absolute bottom-20 right-10 text-4xl animate-float opacity-50" style={{ animationDelay: '1.5s' }}>⭐</div>
      </div>

      {/* Main content */}
      <div className={`text-center z-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        {/* Logo/Icon */}
        <div className="mb-8 relative inline-block">
          <div className="w-32 h-32 mx-auto bg-white/20 backdrop-blur-lg rounded-3xl flex items-center justify-center shadow-2xl transform hover:rotate-6 transition-transform duration-300">
            <span className="text-6xl">🎓</span>
          </div>
          <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-400 rounded-full flex items-center justify-center shadow-lg animate-bounce-slow">
            <span className="text-white text-sm">✓</span>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-lg">
          학생부 <span className="gradient-text">분석기</span>
        </h1>

        <p className="text-xl md:text-2xl text-white/90 mb-2 font-medium">
          나의 꿈을 향한 로드맵
        </p>

        <p className="text-white/70 mb-12 max-w-md mx-auto leading-relaxed">
          학교생활기록부를 업로드하면 AI가 분석하여<br/>
          <strong className="text-white">목표 달성을 위한 활동 방향</strong>을 제시해 드립니다
        </p>

        {/* CTA Button */}
        <button
          onClick={onStart}
          className="group relative inline-flex items-center gap-3 bg-white text-purple-600 font-bold text-lg py-4 px-10 rounded-full shadow-2xl hover:shadow-white/25 transform hover:scale-105 transition-all duration-300"
        >
          <span>시작하기</span>
          <svg
            className="w-6 h-6 transform group-hover:translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
          <span className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 opacity-0 group-hover:opacity-20 transition-opacity"></span>
        </button>

        {/* Features */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <FeatureCard
            icon="🎯"
            title="목표 발견"
            description="학생부 분석을 통해 최종 목표를 찾아드립니다"
            delay="0s"
          />
          <FeatureCard
            icon="📊"
            title="역량 분석"
            description="필요한 역량과 현재 수준을 파악합니다"
            delay="0.1s"
          />
          <FeatureCard
            icon="🗺️"
            title="활동 로드맵"
            description="빠진 활동을 찾아 추천해 드립니다"
            delay="0.2s"
          />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </div>
  )
}

function FeatureCard({ icon, title, description, delay }) {
  return (
    <div
      className="glass-card p-6 hover-lift"
      style={{ animationDelay: delay }}
    >
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-lg font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  )
}

export default LandingPage
