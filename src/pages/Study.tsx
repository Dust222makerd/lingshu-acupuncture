import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Layers, Target, XCircle, Zap, ChevronRight, Star, Check, X, RotateCcw, Trophy, Clock, BookOpen, Sparkles } from 'lucide-react'
import { useAcupointStore } from '@/store/useAcupointStore'
import { useUserStore } from '@/store/useUserStore'
import { questions } from '@/data/questions'
import type { Question } from '@/types'

type TabType = 'flashcard' | 'quiz' | 'wrong' | 'daily'

export default function Study() {
  const [activeTab, setActiveTab] = useState<TabType>('flashcard')

  const tabs = [
    { key: 'flashcard', label: '闪卡记忆', icon: Layers },
    { key: 'quiz', label: '闯关测试', icon: Target },
    { key: 'wrong', label: '错题本', icon: XCircle },
    { key: 'daily', label: '每日挑战', icon: Zap },
  ]

  return (
    <div className="min-h-full pb-4">
      {/* 顶部标题 */}
      <div className="px-5 pt-6 pb-4">
        <h1 className="text-2xl font-bold font-song text-ink-800">学习中心</h1>
        <p className="text-sm text-ink-500 mt-1">趣味学习，轻松掌握经络穴位</p>
      </div>

      {/* Tab切换 */}
      <div className="px-5 mb-4">
        <div className="flex bg-ink-50 rounded-xl p-1">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.key
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as TabType)}
                className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-1.5 ${
                  isActive
                    ? 'bg-white text-cinnabar-600 shadow-sm'
                    : 'text-ink-500 hover:text-ink-700'
                }`}
              >
                <Icon size={16} />
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.label.slice(0, 2)}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* 内容区 */}
      <div className="px-5">
        {activeTab === 'flashcard' && <FlashCardSection />}
        {activeTab === 'quiz' && <QuizSection />}
        {activeTab === 'wrong' && <WrongSection />}
        {activeTab === 'daily' && <DailySection />}
      </div>
    </div>
  )
}

function FlashCardSection() {
  const { acupoints, getMeridianById } = useAcupointStore()
  const { flashcardIndex, incrementFlashcard } = useUserStore()
  const [isFlipped, setIsFlipped] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  const visibleAcupoints = acupoints.slice(0, 15)
  const currentAp = visibleAcupoints[currentIndex]
  const meridian = currentAp ? getMeridianById(currentAp.meridianId) : null

  const handleSwipe = (dir: number) => {
    setDirection(dir)
    setIsFlipped(false)
    setTimeout(() => {
      if (dir === 1 && currentIndex < visibleAcupoints.length - 1) {
        setCurrentIndex(currentIndex + 1)
        incrementFlashcard()
      } else if (dir === -1 && currentIndex > 0) {
        setCurrentIndex(currentIndex - 1)
      }
      setDirection(0)
    }, 200)
  }

  if (!currentAp) return null

  return (
    <div className="flex flex-col items-center">
      {/* 进度 */}
      <div className="w-full mb-4">
        <div className="flex justify-between text-sm mb-1.5">
          <span className="text-ink-500">学习进度</span>
          <span className="text-cinnabar-600 font-medium">
            {currentIndex + 1} / {visibleAcupoints.length}
          </span>
        </div>
        <div className="h-2 bg-ink-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cinnabar-400 to-cinnabar-600 rounded-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / visibleAcupoints.length) * 100}%` }}
          />
        </div>
      </div>

      {/* 闪卡 */}
      <div
        className="w-full max-w-sm aspect-[3/4] cursor-pointer mb-6 perspective-1000"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <motion.div
          className="relative w-full h-full preserve-3d"
          animate={{
            rotateY: isFlipped ? 180 : 0,
            x: direction * 100,
            opacity: direction === 0 ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
        >
          {/* 正面 */}
          <div
            className="absolute inset-0 backface-hidden rounded-3xl bg-white card-shadow flex flex-col items-center justify-center p-6"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <div
              className="w-24 h-24 rounded-3xl flex items-center justify-center mb-6"
              style={{ backgroundColor: `${meridian?.color}15` }}
            >
              <span
                className="text-6xl font-bold font-song"
                style={{ color: meridian?.color }}
              >
                {currentAp.name.charAt(0)}
              </span>
            </div>
            <h2 className="text-3xl font-bold font-song text-ink-800 mb-2">{currentAp.name}</h2>
            <p className="text-ink-500">{currentAp.pinyin}</p>
            <div className="mt-4 flex gap-2">
              <span
                className="px-3 py-1 rounded-full text-xs font-medium"
                style={{ backgroundColor: `${meridian?.color}15`, color: meridian?.color }}
              >
                {currentAp.code}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700">
                点击翻面
              </span>
            </div>
          </div>

          {/* 背面 */}
          <div
            className="absolute inset-0 backface-hidden rounded-3xl bg-white card-shadow p-6 overflow-hidden"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-xl font-bold font-song text-ink-800">{currentAp.name}</h3>
              <span
                className="text-xs px-2 py-0.5 rounded-full"
                style={{ backgroundColor: `${meridian?.color}15`, color: meridian?.color }}
              >
                {currentAp.meridianName}
              </span>
            </div>

            <div className="space-y-3 overflow-y-auto max-h-full pb-4">
              <div>
                <p className="text-xs text-ink-400 mb-1">【定位】</p>
                <p className="text-sm text-ink-700 leading-relaxed">{currentAp.location}</p>
              </div>

              {currentAp.category && (
                <div>
                  <p className="text-xs text-ink-400 mb-1">【特定穴】</p>
                  <p className="text-sm text-amber-700">{currentAp.category}</p>
                </div>
              )}

              <div>
                <p className="text-xs text-ink-400 mb-1">【主治】</p>
                <div className="flex flex-wrap gap-1.5">
                  {currentAp.indications.slice(0, 5).map((ind, i) => (
                    <span
                      key={i}
                      className="text-xs bg-bamboo-50 text-bamboo-700 px-2 py-0.5 rounded-full"
                    >
                      {ind}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 操作按钮 */}
      <div className="flex items-center gap-6">
        <button
          onClick={() => handleSwipe(-1)}
          disabled={currentIndex === 0}
          className="w-14 h-14 rounded-full bg-white shadow-md flex items-center justify-center disabled:opacity-40 btn-press"
        >
          <ChevronRight size={24} className="text-ink-500 rotate-180" />
        </button>
        <button
          onClick={() => setIsFlipped(!isFlipped)}
          className="w-16 h-16 rounded-full bg-gradient-cinnabar shadow-lg flex items-center justify-center btn-press"
        >
          <RotateCcw size={24} className="text-white" />
        </button>
        <button
          onClick={() => handleSwipe(1)}
          disabled={currentIndex === visibleAcupoints.length - 1}
          className="w-14 h-14 rounded-full bg-white shadow-md flex items-center justify-center disabled:opacity-40 btn-press"
        >
          <ChevronRight size={24} className="text-ink-500" />
        </button>
      </div>

      <p className="text-xs text-ink-400 mt-4">← 左滑上一个 | 点击翻面 | 右滑下一个 →</p>
    </div>
  )
}

function QuizSection() {
  const { quizScore, quizCurrent, setQuizScore, setQuizCurrent, addWrongQuestion, addStudyPoints, resetQuiz } = useUserStore()
  const [started, setStarted] = useState(false)
  const [showResult, setShowResult] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [answered, setAnswered] = useState(false)

  const quizQuestions = questions.slice(0, 10)
  const currentQuestion = quizQuestions[quizCurrent]

  const startQuiz = () => {
    setStarted(true)
    setShowResult(false)
    resetQuiz()
  }

  const handleAnswer = (index: number) => {
    if (answered) return
    setSelectedAnswer(index)
    setAnswered(true)

    const isCorrect = index === currentQuestion.correctAnswer
    if (isCorrect) {
      setQuizScore(quizScore + 1)
    } else {
      addWrongQuestion(currentQuestion.id)
    }

    setTimeout(() => {
      if (quizCurrent < quizQuestions.length - 1) {
        setQuizCurrent(quizCurrent + 1)
        setSelectedAnswer(null)
        setAnswered(false)
      } else {
        setShowResult(true)
        addStudyPoints((quizScore + (isCorrect ? 1 : 0)) * 5)
      }
    }, 1500)
  }

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'easy':
        return 'bg-green-100 text-green-700'
      case 'medium':
        return 'bg-amber-100 text-amber-700'
      case 'hard':
        return 'bg-red-100 text-red-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  const getDifficultyLabel = (diff: string) => {
    switch (diff) {
      case 'easy':
        return '初级'
      case 'medium':
        return '中级'
      case 'hard':
        return '高级'
      default:
        return diff
    }
  }

  const getQuestionTypeLabel = (type: string) => {
    switch (type) {
      case 'identify':
        return '识图找穴'
      case 'effect':
        return '功效填空'
      case 'compatibility':
        return '配伍案例'
      default:
        return type
    }
  }

  if (!started) {
    return (
      <div className="flex flex-col items-center py-8">
        <div className="w-28 h-28 bg-gradient-to-br from-cinnabar-400 to-cinnabar-600 rounded-3xl flex items-center justify-center mb-6 shadow-lg">
          <Target size={56} className="text-white" />
        </div>
        <h2 className="text-xl font-bold font-song text-ink-800 mb-2">闯关测试</h2>
        <p className="text-sm text-ink-500 text-center mb-6">
          共 {quizQuestions.length} 道题，测试你的穴位知识
        </p>

        <div className="w-full space-y-3 mb-8">
          <div className="flex items-center justify-between p-3 bg-white rounded-xl card-shadow">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <Star size={20} className="text-green-600" />
              </div>
              <div>
                <p className="font-medium text-ink-800 text-sm">初级关卡</p>
                <p className="text-xs text-ink-500">基础穴位识别</p>
              </div>
            </div>
            <ChevronRight size={18} className="text-ink-400" />
          </div>
          <div className="flex items-center justify-between p-3 bg-white rounded-xl card-shadow">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
                <Trophy size={20} className="text-amber-600" />
              </div>
              <div>
                <p className="font-medium text-ink-800 text-sm">中级关卡</p>
                <p className="text-xs text-ink-500">功效与主治</p>
              </div>
            </div>
            <ChevronRight size={18} className="text-ink-400" />
          </div>
          <div className="flex items-center justify-between p-3 bg-white rounded-xl card-shadow">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                <Sparkles size={20} className="text-red-600" />
              </div>
              <div>
                <p className="font-medium text-ink-800 text-sm">高级关卡</p>
                <p className="text-xs text-ink-500">配伍与临床</p>
              </div>
            </div>
            <ChevronRight size={18} className="text-ink-400" />
          </div>
        </div>

        <button
          onClick={startQuiz}
          className="w-full py-4 bg-gradient-cinnabar text-white rounded-2xl font-bold text-base btn-press shadow-lg"
        >
          开始闯关
        </button>
      </div>
    )
  }

  if (showResult) {
    const percentage = Math.round((quizScore / quizQuestions.length) * 100)
    return (
      <div className="flex flex-col items-center py-8">
        <div className="w-32 h-32 relative mb-6">
          <svg className="w-full h-full -rotate-90">
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke="#f1f1f1"
              strokeWidth="10"
              fill="none"
            />
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke={percentage >= 60 ? '#C41E3A' : '#f87171'}
              strokeWidth="10"
              fill="none"
              strokeDasharray={`${percentage * 3.52} 352`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-ink-800">{percentage}%</span>
            <span className="text-xs text-ink-500">正确率</span>
          </div>
        </div>

        <h2 className="text-xl font-bold font-song text-ink-800 mb-2">
          {percentage >= 80 ? '太棒了！' : percentage >= 60 ? '继续加油！' : '还需努力！'}
        </h2>
        <p className="text-sm text-ink-500 mb-6">
          答对 {quizScore} / {quizQuestions.length} 题，获得 {quizScore * 5} 积分
        </p>

        <div className="w-full grid grid-cols-3 gap-3 mb-8">
          <div className="bg-white rounded-xl p-3 text-center card-shadow">
            <Trophy size={24} className="text-amber-500 mx-auto mb-1" />
            <p className="text-lg font-bold text-ink-800">{quizScore}</p>
            <p className="text-xs text-ink-500">正确</p>
          </div>
          <div className="bg-white rounded-xl p-3 text-center card-shadow">
            <XCircle size={24} className="text-red-500 mx-auto mb-1" />
            <p className="text-lg font-bold text-ink-800">{quizQuestions.length - quizScore}</p>
            <p className="text-xs text-ink-500">错误</p>
          </div>
          <div className="bg-white rounded-xl p-3 text-center card-shadow">
            <Star size={24} className="text-yellow-500 mx-auto mb-1" />
            <p className="text-lg font-bold text-ink-800">{quizScore * 5}</p>
            <p className="text-xs text-ink-500">积分</p>
          </div>
        </div>

        <button
          onClick={() => {
            setStarted(false)
            setShowResult(false)
            resetQuiz()
          }}
          className="w-full py-4 bg-gradient-cinnabar text-white rounded-2xl font-bold text-base btn-press shadow-lg"
        >
          再来一次
        </button>
      </div>
    )
  }

  return (
    <div>
      {/* 进度 */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-ink-500">第 {quizCurrent + 1} 题</span>
          <span className="text-sm text-ink-400">/ {quizQuestions.length}</span>
        </div>
        <div className="flex items-center gap-1.5 text-cinnabar-600">
          <Star size={16} fill="currentColor" />
          <span className="font-medium">{quizScore} 分</span>
        </div>
      </div>

      <div className="h-2 bg-ink-100 rounded-full mb-6 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-cinnabar-400 to-cinnabar-600 transition-all duration-300"
          style={{ width: `${((quizCurrent + 1) / quizQuestions.length) * 100}%` }}
        />
      </div>

      {/* 题目类型和难度 */}
      <div className="flex gap-2 mb-4">
        <span className="text-xs px-2.5 py-1 bg-ink-100 text-ink-600 rounded-full">
          {getQuestionTypeLabel(currentQuestion.type)}
        </span>
        <span className={`text-xs px-2.5 py-1 rounded-full ${getDifficultyColor(currentQuestion.difficulty)}`}>
          {getDifficultyLabel(currentQuestion.difficulty)}
        </span>
      </div>

      {/* 题目 */}
      <div className="bg-white rounded-2xl card-shadow p-5 mb-5">
        <p className="text-base text-ink-800 leading-relaxed font-medium">
          {currentQuestion.question}
        </p>
      </div>

      {/* 选项 */}
      <div className="space-y-3">
        {currentQuestion.options.map((option, index) => {
          const isSelected = selectedAnswer === index
          const isCorrect = index === currentQuestion.correctAnswer
          let bgClass = 'bg-white hover:bg-ink-50'
          let borderClass = 'border-transparent'
          let textClass = 'text-ink-700'

          if (answered) {
            if (isCorrect) {
              bgClass = 'bg-green-50'
              borderClass = 'border-green-500'
              textClass = 'text-green-700'
            } else if (isSelected && !isCorrect) {
              bgClass = 'bg-red-50'
              borderClass = 'border-red-500'
              textClass = 'text-red-700'
            }
          }

          return (
            <button
              key={index}
              onClick={() => handleAnswer(index)}
              disabled={answered}
              className={`w-full p-4 rounded-xl border-2 ${bgClass} ${borderClass} ${textClass} text-left transition-all flex items-center gap-3 btn-press`}
            >
              <span className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                answered && isCorrect ? 'bg-green-500 text-white' :
                answered && isSelected && !isCorrect ? 'bg-red-500 text-white' :
                'bg-ink-100 text-ink-600'
              }`}>
                {answered && isCorrect ? <Check size={14} /> :
                 answered && isSelected && !isCorrect ? <X size={14} /> :
                 String.fromCharCode(65 + index)}
              </span>
              <span className="text-sm">{option}</span>
            </button>
          )
        })}
      </div>

      {/* 解析 */}
      {answered && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-5 p-4 bg-bamboo-50 rounded-xl border border-bamboo-200"
        >
          <p className="text-sm font-medium text-bamboo-800 mb-1.5 flex items-center gap-1.5">
            <BookOpen size={14} />
            解析
          </p>
          <p className="text-sm text-bamboo-700 leading-relaxed">{currentQuestion.explanation}</p>
        </motion.div>
      )}
    </div>
  )
}

function WrongSection() {
  const { wrongQuestionIds } = useUserStore()
  const wrongQuestions = questions.filter((q) => wrongQuestionIds.includes(q.id))

  if (wrongQuestions.length === 0) {
    return (
      <div className="flex flex-col items-center py-16">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-4">
          <Check size={48} className="text-green-600" />
        </div>
        <h3 className="text-lg font-bold text-ink-800 mb-1">暂无错题</h3>
        <p className="text-sm text-ink-500">继续保持，你很棒！</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-2">
        <p className="text-sm text-ink-500">共 {wrongQuestions.length} 道错题</p>
        <button className="text-sm text-cinnabar-600">清空错题</button>
      </div>
      {wrongQuestions.map((q, index) => (
        <div key={q.id} className="bg-white rounded-xl card-shadow p-4">
          <div className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-xs font-bold flex-shrink-0">
              {index + 1}
            </span>
            <div className="flex-1">
              <p className="text-sm text-ink-800 mb-2">{q.question}</p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs px-2 py-0.5 bg-green-50 text-green-700 rounded">
                  正确: {q.options[q.correctAnswer]}
                </span>
              </div>
              <p className="text-xs text-ink-500 mt-2 leading-relaxed">{q.explanation}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

function DailySection() {
  const { dailyCompleted, dailyScore, completeDaily, addWrongQuestion } = useUserStore()
  const [started, setStarted] = useState(false)
  const [showResult, setShowResult] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(120)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [answered, setAnswered] = useState(false)
  const timerRef = useRef<number | null>(null)

  const dailyQuestions = questions.slice(0, 10).sort(() => Math.random() - 0.5)
  const currentQuestion = dailyQuestions[currentIndex]

  const startChallenge = () => {
    setStarted(true)
    setShowResult(false)
    setCurrentIndex(0)
    setScore(0)
    setTimeLeft(120)

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current)
          setShowResult(true)
          completeDaily(score)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const handleAnswer = (index: number) => {
    if (answered) return
    setSelectedAnswer(index)
    setAnswered(true)

    const isCorrect = index === currentQuestion.correctAnswer
    if (isCorrect) {
      setScore(score + 1)
    } else {
      addWrongQuestion(currentQuestion.id)
    }

    setTimeout(() => {
      if (currentIndex < dailyQuestions.length - 1) {
        setCurrentIndex(currentIndex + 1)
        setSelectedAnswer(null)
        setAnswered(false)
      } else {
        if (timerRef.current) clearInterval(timerRef.current)
        setShowResult(true)
        completeDaily(score + (isCorrect ? 1 : 0))
      }
    }, 800)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (!started && !dailyCompleted) {
    return (
      <div className="flex flex-col items-center py-8">
        <div className="w-28 h-28 bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl flex items-center justify-center mb-6 shadow-lg animate-pulse">
          <Zap size={56} className="text-white" />
        </div>
        <h2 className="text-xl font-bold font-song text-ink-800 mb-2">每日挑战</h2>
        <p className="text-sm text-ink-500 text-center mb-6">
          每天 10 道题，限时 2 分钟<br />
          挑战你的知识极限！
        </p>

        <div className="w-full bg-white rounded-2xl card-shadow p-5 mb-8">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-ink-600">今日奖励</span>
            <span className="text-sm font-bold text-amber-600">双倍积分</span>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div>
              <p className="text-2xl font-bold text-ink-800">10</p>
              <p className="text-xs text-ink-500">题目数量</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-ink-800">2:00</p>
              <p className="text-xs text-ink-500">限时</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-amber-600">×2</p>
              <p className="text-xs text-ink-500">积分倍率</p>
            </div>
          </div>
        </div>

        <button
          onClick={startChallenge}
          className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-2xl font-bold text-base btn-press shadow-lg"
        >
          开始挑战
        </button>
      </div>
    )
  }

  if (dailyCompleted && !started) {
    return (
      <div className="flex flex-col items-center py-8">
        <div className="w-28 h-28 bg-gradient-to-br from-green-400 to-green-600 rounded-3xl flex items-center justify-center mb-6 shadow-lg">
          <Check size={56} className="text-white" />
        </div>
        <h2 className="text-xl font-bold font-song text-ink-800 mb-2">今日已完成</h2>
        <p className="text-sm text-ink-500 text-center mb-6">
          今日得分：{dailyScore} 分<br />
          获得 {dailyScore * 2 * 5} 积分
        </p>

        <div className="w-full bg-white rounded-2xl card-shadow p-5 mb-8">
          <p className="text-sm text-ink-600 mb-3">明日继续，保持学习节奏！</p>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5, 6, 7].map((day) => (
              <div
                key={day}
                className={`flex-1 h-10 rounded-lg flex items-center justify-center text-xs ${
                  day <= 3 ? 'bg-cinnabar-100 text-cinnabar-600' : 'bg-ink-50 text-ink-400'
                }`}
              >
                {day <= 3 ? <Check size={14} /> : `D${day}`}
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={startChallenge}
          className="w-full py-3 bg-ink-50 text-ink-600 rounded-2xl font-medium text-base btn-press"
        >
          再玩一次（不计入每日）
        </button>
      </div>
    )
  }

  if (showResult) {
    const percentage = Math.round((score / dailyQuestions.length) * 100)
    return (
      <div className="flex flex-col items-center py-8">
        <div className="w-32 h-32 relative mb-6">
          <svg className="w-full h-full -rotate-90">
            <circle cx="64" cy="64" r="56" stroke="#f1f1f1" strokeWidth="10" fill="none" />
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke="#f59e0b"
              strokeWidth="10"
              fill="none"
              strokeDasharray={`${percentage * 3.52} 352`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-ink-800">{score}</span>
            <span className="text-xs text-ink-500">正确数</span>
          </div>
        </div>

        <h2 className="text-xl font-bold font-song text-ink-800 mb-2">
          {percentage >= 80 ? '挑战成功！' : '时间到！'}
        </h2>
        <p className="text-sm text-ink-500 mb-6">
          获得 {score * 2 * 5} 积分（每日双倍）
        </p>

        <button
          onClick={() => {
            setStarted(false)
            setShowResult(false)
          }}
          className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-2xl font-bold text-base btn-press shadow-lg"
        >
          完成
        </button>
      </div>
    )
  }

  return (
    <div>
      {/* 计时器 */}
      <div className="flex items-center justify-between mb-4">
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${
          timeLeft <= 30 ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'
        }`}>
          <Clock size={16} />
          <span className="font-bold font-mono">{formatTime(timeLeft)}</span>
        </div>
        <div className="text-sm text-ink-500">
          {currentIndex + 1} / {dailyQuestions.length}
        </div>
      </div>

      {/* 题目 */}
      <div className="bg-white rounded-2xl card-shadow p-5 mb-5">
        <p className="text-base text-ink-800 leading-relaxed font-medium">
          {currentQuestion.question}
        </p>
      </div>

      {/* 选项 */}
      <div className="space-y-3">
        {currentQuestion.options.map((option, index) => {
          const isSelected = selectedAnswer === index
          const isCorrect = index === currentQuestion.correctAnswer
          let bgClass = 'bg-white hover:bg-ink-50'
          let borderClass = 'border-ink-100'

          if (answered) {
            if (isCorrect) {
              bgClass = 'bg-green-50'
              borderClass = 'border-green-500'
            } else if (isSelected && !isCorrect) {
              bgClass = 'bg-red-50'
              borderClass = 'border-red-500'
            }
          }

          return (
            <button
              key={index}
              onClick={() => handleAnswer(index)}
              disabled={answered}
              className={`w-full p-4 rounded-xl border-2 ${bgClass} ${borderClass} text-left transition-all btn-press`}
            >
              <span className="text-sm text-ink-700">{option}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
