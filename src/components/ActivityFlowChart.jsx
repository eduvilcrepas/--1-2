import { useState } from 'react'

function ActivityFlowChart({ data }) {
  const [selectedActivity, setSelectedActivity] = useState(null)

  // 활동을 학년/학기순으로 정렬하여 흐름 생성
  const allActivities = buildActivityFlow(data)

  return (
    <div className="space-y-6">
      {/* Legend */}
      <div className="glass-card p-4">
        <h3 className="text-lg font-bold text-gray-800 mb-4">활동 로드맵</h3>
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-gradient-to-br from-green-400 to-emerald-500"></div>
            <span className="text-gray-600">완료된 활동</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 animate-pulse"></div>
            <span className="text-gray-600">빠진 활동 (추천)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded border-2 border-dashed border-blue-400 bg-blue-50"></div>
            <span className="text-gray-600">중간 단계 (빈칸)</span>
          </div>
        </div>
      </div>

      {/* Flow Chart */}
      <div className="glass-card p-6 overflow-x-auto">
        <div className="min-w-max">
          {/* Timeline header */}
          <div className="flex items-center gap-4 mb-8 pb-4 border-b-2 border-gray-100">
            <div className="w-48 text-right pr-4">
              <span className="text-sm font-semibold text-gray-500">시간순</span>
            </div>
            <div className="flex-1 flex items-center gap-2">
              <div className="h-1 flex-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
              <span className="text-lg">🎯</span>
            </div>
          </div>

          {/* Activity nodes */}
          <div className="relative space-y-6">
            {allActivities.map((activity, index) => (
              <div key={activity.id} className="relative">
                {/* Connection line to next */}
                {index < allActivities.length - 1 && (
                  <div className="absolute left-[12rem] top-16 w-0.5 h-12 ml-8">
                    <svg className="w-full h-full" viewBox="0 0 2 48">
                      <line
                        x1="1"
                        y1="0"
                        x2="1"
                        y2="48"
                        stroke={activity.status === 'gap' ? '#60a5fa' : '#a855f7'}
                        strokeWidth="2"
                        strokeDasharray={activity.status === 'gap' ? '6,4' : 'none'}
                        className={activity.status !== 'gap' ? 'flow-line' : ''}
                      />
                    </svg>
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2">
                      <svg className="w-4 h-4 text-purple-500" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M8 12l-4-4h8l-4 4z" />
                      </svg>
                    </div>
                  </div>
                )}

                <ActivityNode
                  activity={activity}
                  isSelected={selectedActivity?.id === activity.id}
                  onClick={() => setSelectedActivity(
                    selectedActivity?.id === activity.id ? null : activity
                  )}
                />
              </div>
            ))}

            {/* Goal node */}
            <div className="flex items-center gap-4">
              <div className="w-48 text-right pr-4">
                <span className="text-sm font-semibold text-gray-500">최종 목표</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg ring-4 ring-purple-200">
                  <span className="text-3xl">{data.goal.icon}</span>
                </div>
                <div className="glass-card px-6 py-3 bg-gradient-to-r from-purple-50 to-pink-50">
                  <span className="font-bold text-purple-600">{data.goal.title}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Selected activity detail */}
      {selectedActivity && (
        <ActivityDetailModal
          activity={selectedActivity}
          onClose={() => setSelectedActivity(null)}
        />
      )}

      {/* Recommendations */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Missing activities */}
        <div className="glass-card p-6">
          <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="text-2xl">⚠️</span>
            추천 활동
          </h4>
          <div className="space-y-3">
            {data.activityFlow.missing.map((activity) => (
              <div
                key={activity.id}
                className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl border border-yellow-200 hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => setSelectedActivity(activity)}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h5 className="font-semibold text-gray-800">{activity.title}</h5>
                    <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                  </div>
                  <span className="px-2 py-1 bg-yellow-200 text-yellow-700 text-xs font-medium rounded-full">
                    추천
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                  <span>📍 {activity.grade} {activity.semester}</span>
                  <span>•</span>
                  <span>💪 {activity.competency}</span>
                </div>
                <p className="mt-2 text-xs text-orange-600 bg-orange-100 px-2 py-1 rounded inline-block">
                  💡 {activity.reason}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Gap stage activities */}
        <div className="glass-card p-6">
          <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="text-2xl">🔗</span>
            빠진 중간 단계
          </h4>
          <div className="space-y-3">
            {data.activityFlow.gapStages.map((gap, index) => (
              <div
                key={index}
                className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border-2 border-dashed border-blue-300"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg border-2 border-dashed border-blue-400 bg-white flex items-center justify-center">
                    <span className="text-blue-400 font-bold">?</span>
                  </div>
                  <div>
                    <span className="text-xs text-blue-500 font-medium">
                      {gap.stage}단계에 추가 필요
                    </span>
                    <h5 className="font-semibold text-gray-800">{gap.title}</h5>
                  </div>
                </div>
                <p className="text-sm text-gray-600">{gap.description}</p>
                <div className="mt-3 flex items-center gap-2 text-xs text-gray-500">
                  <span>💪 {gap.competency}</span>
                </div>
                <button className="mt-3 w-full py-2 bg-blue-100 hover:bg-blue-200 text-blue-600 font-medium rounded-lg transition-colors text-sm">
                  이 활동 계획하기
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function ActivityNode({ activity, isSelected, onClick }) {
  const getNodeStyle = () => {
    switch (activity.status) {
      case 'completed':
        return {
          bg: 'bg-gradient-to-br from-green-400 to-emerald-500',
          ring: 'ring-green-200',
          icon: '✓',
          label: '완료',
          labelBg: 'bg-green-100 text-green-600',
        }
      case 'missing':
        return {
          bg: 'bg-gradient-to-br from-yellow-400 to-orange-500 animate-pulse',
          ring: 'ring-yellow-200',
          icon: '!',
          label: '추천',
          labelBg: 'bg-yellow-100 text-yellow-600',
        }
      case 'gap':
        return {
          bg: 'bg-white border-2 border-dashed border-blue-400',
          ring: 'ring-blue-100',
          icon: '?',
          label: '빈칸',
          labelBg: 'bg-blue-100 text-blue-600',
        }
      default:
        return {
          bg: 'bg-gray-300',
          ring: 'ring-gray-200',
          icon: '•',
          label: '',
          labelBg: '',
        }
    }
  }

  const style = getNodeStyle()

  return (
    <div
      className={`flex items-center gap-4 cursor-pointer group ${isSelected ? 'scale-105' : ''} transition-transform`}
      onClick={onClick}
    >
      {/* Time label */}
      <div className="w-48 text-right pr-4">
        <span className="text-sm font-medium text-gray-500">
          {activity.grade} {activity.semester}
        </span>
      </div>

      {/* Node */}
      <div className="relative">
        <div
          className={`w-16 h-16 rounded-full ${style.bg} flex items-center justify-center shadow-lg ring-4 ${style.ring} group-hover:scale-110 transition-transform`}
        >
          <span className={`text-2xl font-bold ${activity.status === 'gap' ? 'text-blue-400' : 'text-white'}`}>
            {style.icon}
          </span>
        </div>
        {style.label && (
          <span className={`absolute -top-2 -right-2 px-2 py-0.5 text-xs font-medium rounded-full ${style.labelBg}`}>
            {style.label}
          </span>
        )}
      </div>

      {/* Content */}
      <div
        className={`
          flex-1 max-w-md p-4 rounded-xl transition-all
          ${activity.status === 'completed' ? 'bg-green-50 border border-green-200' : ''}
          ${activity.status === 'missing' ? 'bg-yellow-50 border border-yellow-200' : ''}
          ${activity.status === 'gap' ? 'bg-blue-50 border-2 border-dashed border-blue-300' : ''}
          ${isSelected ? 'shadow-lg' : 'group-hover:shadow-md'}
        `}
      >
        <h4 className="font-semibold text-gray-800">{activity.title}</h4>
        <p className="text-sm text-gray-600 mt-1 line-clamp-2">{activity.description}</p>
        <div className="mt-2 flex items-center gap-2">
          <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
            {activity.competency}
          </span>
        </div>
      </div>
    </div>
  )
}

function ActivityDetailModal({ activity, onClose }) {
  const getStatusInfo = () => {
    switch (activity.status) {
      case 'completed':
        return { icon: '✅', title: '완료된 활동', color: 'text-green-600', bg: 'from-green-400 to-emerald-500' }
      case 'missing':
        return { icon: '💡', title: '추천 활동', color: 'text-yellow-600', bg: 'from-yellow-400 to-orange-500' }
      case 'gap':
        return { icon: '🔗', title: '빈 중간 단계', color: 'text-blue-600', bg: 'from-blue-400 to-cyan-500' }
      default:
        return { icon: '📋', title: '활동', color: 'text-gray-600', bg: 'from-gray-400 to-gray-500' }
    }
  }

  const status = getStatusInfo()

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="glass-card p-6 max-w-lg w-full" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${status.bg} flex items-center justify-center`}>
              <span className="text-2xl">{status.icon}</span>
            </div>
            <div>
              <span className={`text-sm font-medium ${status.color}`}>{status.title}</span>
              <h3 className="text-xl font-bold text-gray-800">{activity.title}</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
          >
            <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-1">활동 설명</h4>
            <p className="text-gray-700">{activity.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-sm font-medium text-gray-500 mb-1">시기</h4>
              <p className="text-gray-700">{activity.grade} {activity.semester}</p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-500 mb-1">관련 역량</h4>
              <p className="text-gray-700">{activity.competency}</p>
            </div>
          </div>

          {activity.reason && (
            <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
              <h4 className="text-sm font-medium text-yellow-700 mb-1">추천 이유</h4>
              <p className="text-yellow-600 text-sm">{activity.reason}</p>
            </div>
          )}

          {activity.status !== 'completed' && (
            <button className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl hover:shadow-lg transition-shadow">
              활동 계획에 추가하기
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

// Helper function to build the activity flow
function buildActivityFlow(data) {
  const activities = []

  // Add completed activities
  data.activityFlow.completed.forEach((activity) => {
    activities.push({ ...activity, status: 'completed' })
  })

  // Add gap stages as placeholders
  data.activityFlow.gapStages.forEach((gap, index) => {
    activities.push({
      id: `gap-${index}`,
      title: gap.title,
      grade: `${gap.stage}단계`,
      semester: '',
      competency: gap.competency,
      description: gap.description,
      status: 'gap',
      insertAfter: gap.insertAfter,
    })
  })

  // Add missing activities
  data.activityFlow.missing.forEach((activity) => {
    activities.push({ ...activity, status: 'missing' })
  })

  // Sort by grade and semester
  const gradeOrder = { '1학년': 1, '2학년': 2, '3학년': 3, '1단계': 0.5, '2단계': 1.5, '3단계': 2.5 }
  const semesterOrder = { '1학기': 1, '2학기': 2, '': 1.5 }

  activities.sort((a, b) => {
    const gradeA = gradeOrder[a.grade] || 0
    const gradeB = gradeOrder[b.grade] || 0
    if (gradeA !== gradeB) return gradeA - gradeB

    const semA = semesterOrder[a.semester] || 0
    const semB = semesterOrder[b.semester] || 0
    return semA - semB
  })

  return activities
}

export default ActivityFlowChart
