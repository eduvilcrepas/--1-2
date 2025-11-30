import { useState } from 'react'
import './index.css'
import LandingPage from './components/LandingPage'
import FileUpload from './components/FileUpload'
import AnalysisResult from './components/AnalysisResult'
import LoadingScreen from './components/LoadingScreen'

function App() {
  const [step, setStep] = useState('landing') // landing, upload, loading, result
  const [analysisData, setAnalysisData] = useState(null)

  const handleStart = () => {
    setStep('upload')
  }

  const handleFileUpload = (file) => {
    setStep('loading')
    // 분석 시뮬레이션 (실제로는 API 호출)
    setTimeout(() => {
      const mockAnalysis = generateMockAnalysis()
      setAnalysisData(mockAnalysis)
      setStep('result')
    }, 3000)
  }

  const handleReset = () => {
    setStep('landing')
    setAnalysisData(null)
  }

  return (
    <div className="min-h-screen">
      {step === 'landing' && <LandingPage onStart={handleStart} />}
      {step === 'upload' && <FileUpload onUpload={handleFileUpload} onBack={() => setStep('landing')} />}
      {step === 'loading' && <LoadingScreen />}
      {step === 'result' && <AnalysisResult data={analysisData} onReset={handleReset} />}
    </div>
  )
}

// 데모용 목업 데이터 생성
function generateMockAnalysis() {
  return {
    goal: {
      title: "소프트웨어 엔지니어",
      description: "창의적 문제해결 능력을 바탕으로 사용자 중심의 소프트웨어를 개발하는 개발자",
      icon: "💻"
    },
    competencies: [
      {
        id: 1,
        name: "프로그래밍 역량",
        description: "다양한 프로그래밍 언어와 개발 도구를 활용하는 능력",
        level: 85,
        color: "#8b5cf6"
      },
      {
        id: 2,
        name: "문제해결 능력",
        description: "복잡한 문제를 분석하고 해결책을 도출하는 능력",
        level: 70,
        color: "#06b6d4"
      },
      {
        id: 3,
        name: "협업 능력",
        description: "팀원들과 효과적으로 소통하고 협력하는 능력",
        level: 90,
        color: "#10b981"
      },
      {
        id: 4,
        name: "창의적 사고",
        description: "새로운 아이디어를 발상하고 구현하는 능력",
        level: 75,
        color: "#f59e0b"
      }
    ],
    activityFlow: {
      completed: [
        {
          id: 1,
          title: "프로그래밍 동아리 활동",
          grade: "1학년",
          semester: "1학기",
          competency: "프로그래밍 역량",
          description: "Python 기초 학습 및 간단한 프로젝트 수행",
          status: "completed"
        },
        {
          id: 2,
          title: "교내 해커톤 참가",
          grade: "1학년",
          semester: "2학기",
          competency: "문제해결 능력",
          description: "24시간 동안 웹 서비스 기획 및 개발",
          status: "completed"
        },
        {
          id: 3,
          title: "학급 반장 활동",
          grade: "2학년",
          semester: "1학기",
          competency: "협업 능력",
          description: "학급 자치 활동 및 학교 행사 기획",
          status: "completed"
        },
        {
          id: 4,
          title: "과학 탐구 보고서",
          grade: "2학년",
          semester: "2학기",
          competency: "창의적 사고",
          description: "AI 윤리에 관한 탐구 보고서 작성",
          status: "completed"
        }
      ],
      missing: [
        {
          id: 5,
          title: "오픈소스 프로젝트 기여",
          grade: "3학년",
          semester: "1학기",
          competency: "프로그래밍 역량",
          description: "GitHub 오픈소스 프로젝트에 코드 기여 활동",
          status: "missing",
          reason: "심화 개발 경험 부족"
        },
        {
          id: 6,
          title: "멘토링 봉사활동",
          grade: "3학년",
          semester: "1학기",
          competency: "협업 능력",
          description: "후배 학생들에게 프로그래밍 멘토링",
          status: "missing",
          reason: "리더십 경험 확장 필요"
        }
      ],
      gapStages: [
        {
          stage: 2,
          title: "알고리즘 대회 참가",
          competency: "문제해결 능력",
          description: "정보올림피아드 또는 코딩 대회 참가",
          insertAfter: 2
        }
      ]
    },
    summary: {
      totalActivities: 4,
      completedStages: 4,
      missingStages: 2,
      gapStages: 1,
      overallProgress: 65
    }
  }
}

export default App
