export interface Acupoint {
  id: string
  name: string
  pinyin: string
  code: string
  meridianId: string
  meridianName: string
  position: {
    x: number
    y: number
    z: number
  }
  location: string
  indications: string[]
  compatibility: string[]
  operation: string
  category: string
  bodyRegion: string
}

export interface Meridian {
  id: string
  name: string
  pinyin: string
  code: string
  type: 'normal' | 'ren' | 'du'
  color: string
  acupoints: string[]
  path: { x: number; y: number; z: number }[]
  description: string
}

export interface User {
  id: string
  nickname: string
  avatar: string
  role: 'student' | 'therapist' | 'enthusiast'
  totalPoints: number
  level: number
  streakDays: number
  masteredAcupoints: string[]
  favoriteAcupoints: string[]
  studyDays: number
  createdAt: string
}

export interface Question {
  id: string
  type: 'identify' | 'effect' | 'compatibility'
  difficulty: 'easy' | 'medium' | 'hard'
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
  acupointId?: string
}

export interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  points: number
  condition: string
  unlocked: boolean
}

export interface Note {
  id: string
  acupointId?: string
  title: string
  content: string
  createdAt: string
  updatedAt: string
}

export interface StudyRecord {
  id: string
  date: string
  flashcardCount: number
  quizScore: number
  dailyChallenge: {
    completed: boolean
    score: number
    time: number
  }
  wrongQuestions: string[]
}

export type TabType = 'home' | 'study' | 'growth' | 'community' | 'profile'
