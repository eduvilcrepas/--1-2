import { useState, useEffect } from 'react'
import ActivityFlowChart from './ActivityFlowChart'

function AnalysisResult({ data, onReset }) {
  const [activeTab, setActiveTab] = useState('overview')
  const [showConfetti, setShowConfetti] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 3000)
    return () => clearTimeout(timer)
  }, [])

  const tabs = [
    { id: 'overview', label: '종합 분석', icon: '📊' },
    { id: 'goal', label: '최종 목표', icon: '🎯' },
    { id: 'competencies', label: '필요 역량', icon: '💪' },
    { id: 'flowchart', label: '활동 로드맵', icon: '🗺️' },
  ]

  return (
    <div className="min-h-screen p-4 md:p-8">
      {/* Confetti effect */}
      {showConfetti && <Confetti />}

      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="glass-card p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-3xl">✅</span>
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                  분석이 완료되었습니다!
                </h1>
                <p className="text-gray-600">
                  나의 학생부에서 {data.summary.totalActivities}개의 활동이 발견되었어요
                </p>
              </div>
            </div>
            <button
              onClick={onReset}
              className="btn-secondary text-sm"
            >
              새로 분석하기
            </button>
          </div>
        </div>
      </div>

      {/* Tab navigation */}
      <div className="max-w-6xl mx-auto mb-6">
        <div className="flex flex-wrap gap-2 justify-center md:justify-start">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all duration-300
                ${activeTab === tab.id
                  ? 'bg-white text-purple-600 shadow-lg scale-105'
                  : 'bg-white/50 text-gray-600 hover:bg-white/80'
                }
              `}
            >
              <span>{tab.icon}</span>
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div className="max-w-6xl mx-auto">
        {activeTab === 'overview' && <OverviewTab data={data} />}
        {activeTab === 'goal' && <GoalTab data={data} />}
        {activeTab === 'competencies' && <CompetenciesTab data={data} />}
        {activeTab === 'flowchart' && <ActivityFlowChart data={data} />}
      </div>
    </div>
  )
}

function Confetti() {
  const colors = ['#8b5cf6', '#ec4899', '#10b981', '#f59e0b', '#06b6d4']
  const confettiPieces = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 2}s`,
    duration: `${2 + Math.random() * 2}s`,
    color: colors[Math.floor(Math.random() * colors.length)],
    size: 8 + Math.random() * 8,
  }))

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {confettiPieces.map((piece) => (
        <div
          key={piece.id}
          className="absolute -top-4"
          style={{
            left: piece.left,
            animation: `confetti-fall ${piece.duration} ease-out ${piece.delay} forwards`,
          }}
        >
          <div
            style={{
              width: piece.size,
              height: piece.size,
              backgroundColor: piece.color,
              borderRadius: Math.random() > 0.5 ? '50%' : '0',
            }}
          ></div>
        </div>
      ))}
    </div>
  )
}

function OverviewTab({ data }) {
  const stats = [
    { label: '완료된 활동', value: data.summary.completedStages, icon: '✅', color: 'from-green-400 to-emerald-500' },
    { label: '빠진 활동', value: data.summary.missingStages, icon: '⚠️', color: 'from-yellow-400 to-orange-500' },
    { label: '중간 단계', value: data.summary.gapStages, icon: '🔗', color: 'from-blue-400 to-cyan-500' },
    { label: '전체 진행률', value: `${data.summary.overallProgress}%`, icon: '📈', color: 'from-purple-400 to-pink-500' },
  ]

  return (
    <div className="space-y-6">
      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="glass-card p-5 hover-lift text-center">
            <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} mb-3`}>
              <span className="text-2xl">{stat.icon}</span>
            </div>
            <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
            <div className="text-sm text-gray-600">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Progress overview */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">전체 진행 상황</h3>
        <div className="relative h-4 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-1000"
            style={{ width: `${data.summary.overallProgress}%` }}
          ></div>
        </div>
        <div className="flex justify-between mt-2 text-sm text-gray-600">
          <span>시작</span>
          <span className="font-semibold text-purple-600">{data.summary.overallProgress}% 완료</span>
          <span>목표 달성</span>
        </div>
      </div>

      {/* Quick insight */}
      <div className="glass-card p-6 border-l-4 border-purple-500">
        <div className="flex items-start gap-4">
          <span className="text-3xl">💡</span>
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">AI 인사이트</h3>
            <p className="text-gray-600 leading-relaxed">
              {data.goal.title}가 되기 위한 활동들이 잘 진행되고 있습니다!
              <strong className="text-purple-600"> {data.summary.missingStages}개의 추가 활동</strong>과
              <strong className="text-blue-600"> {data.summary.gapStages}개의 연결 활동</strong>을 통해
              더욱 완성도 있는 포트폴리오를 만들 수 있습니다.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function GoalTab({ data }) {
  return (
    <div className="space-y-6">
      <div className="glass-card p-8 text-center">
        <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl mb-6 shadow-xl">
          <span className="text-5xl">{data.goal.icon}</span>
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-3">
          {data.goal.title}
        </h2>
        <p className="text-gray-600 text-lg max-w-xl mx-auto leading-relaxed">
          {data.goal.description}
        </p>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
          <span>🎯</span> 목표 달성을 위한 핵심 요소
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: '전문 지식', desc: '해당 분야의 깊은 이해와 기술력', icon: '📚' },
            { title: '실무 경험', desc: '프로젝트와 활동을 통한 실전 경험', icon: '💼' },
            { title: '문제해결력', desc: '복잡한 문제를 창의적으로 해결', icon: '🧩' },
            { title: '소통 능력', desc: '팀원 및 이해관계자와의 협업', icon: '🤝' },
          ].map((item, index) => (
            <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
              <span className="text-2xl">{item.icon}</span>
              <div>
                <h4 className="font-semibold text-gray-800">{item.title}</h4>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function CompetenciesTab({ data }) {
  return (
    <div className="space-y-6">
      <div className="glass-card p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-6">필요 역량 분석</h3>
        <div className="space-y-6">
          {data.competencies.map((competency) => (
            <div key={competency.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: competency.color }}
                  ></div>
                  <span className="font-semibold text-gray-800">{competency.name}</span>
                </div>
                <span className="text-lg font-bold" style={{ color: competency.color }}>
                  {competency.level}%
                </span>
              </div>
              <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 rounded-full transition-all duration-1000"
                  style={{
                    width: `${competency.level}%`,
                    backgroundColor: competency.color,
                  }}
                ></div>
              </div>
              <p className="text-sm text-gray-600">{competency.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="glass-card p-6 border-l-4 border-green-500">
          <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
            <span>💪</span> 강점 역량
          </h4>
          <ul className="space-y-2">
            {data.competencies
              .filter((c) => c.level >= 80)
              .map((c) => (
                <li key={c.id} className="flex items-center gap-2 text-gray-600">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>
                  {c.name} ({c.level}%)
                </li>
              ))}
          </ul>
        </div>
        <div className="glass-card p-6 border-l-4 border-yellow-500">
          <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
            <span>📈</span> 발전 필요 역량
          </h4>
          <ul className="space-y-2">
            {data.competencies
              .filter((c) => c.level < 80)
              .map((c) => (
                <li key={c.id} className="flex items-center gap-2 text-gray-600">
                  <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                  {c.name} ({c.level}%)
                </li>
              ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default AnalysisResult
