import { create } from 'zustand'
import type { User, Note, StudyRecord } from '@/types'
import { achievements } from '@/data/achievements'
import type { Achievement } from '@/types'

interface UserState {
  user: User
  isLoggedIn: boolean
  favorites: string[]
  notes: Note[]
  studyRecords: StudyRecord[]
  achievements: Achievement[]
  wrongQuestionIds: string[]
  flashcardIndex: number
  quizScore: number
  quizCurrent: number
  dailyCompleted: boolean
  dailyScore: number
  login: (role: 'student' | 'therapist' | 'enthusiast', nickname: string) => void
  logout: () => void
  toggleFavorite: (acupointId: string) => void
  addNote: (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => void
  addStudyPoints: (points: number) => void
  addWrongQuestion: (questionId: string) => void
  incrementFlashcard: () => void
  setQuizScore: (score: number) => void
  setQuizCurrent: (current: number) => void
  completeDaily: (score: number) => void
  resetQuiz: () => void
  streakDays: number
  totalPoints: number
}

const defaultUser: User = {
  id: 'user-001',
  nickname: '初学医者',
  avatar: '',
  role: 'enthusiast',
  totalPoints: 120,
  level: 2,
  streakDays: 3,
  masteredAcupoints: ['lu11', 'li4', 'li20'],
  favoriteAcupoints: ['li4', 'lu7', 'li11'],
  studyDays: 15,
  createdAt: new Date().toISOString(),
}

const initialNotes: Note[] = [
  {
    id: 'note-1',
    acupointId: 'li4',
    title: '合谷穴取穴心得',
    content: '合谷取穴时，以一手的拇指指骨关节横纹，放在另一手拇、食指之间的指蹼缘上，当拇指尖下是穴。俗称"虎口"。主治头面一切疾病，"面口合谷收"。孕妇慎用。',
    createdAt: '2024-01-10T10:00:00Z',
    updatedAt: '2024-01-10T10:00:00Z',
  },
  {
    id: 'note-2',
    acupointId: 'lu7',
    title: '列缺穴找法',
    content: '列缺穴找法：两手虎口自然平直交叉，一手食指按在另一手桡骨茎突上，指尖下凹陷中是穴。为八脉交会穴，通任脉。',
    createdAt: '2024-01-12T14:30:00Z',
    updatedAt: '2024-01-12T14:30:00Z',
  },
]

export const useUserStore = create<UserState>((set, get) => ({
  user: defaultUser,
  isLoggedIn: true,
  favorites: defaultUser.favoriteAcupoints,
  notes: initialNotes,
  studyRecords: [],
  achievements: achievements.map((a, i) => ({ ...a, unlocked: i < 3 })),
  wrongQuestionIds: ['q3', 'q7'],
  flashcardIndex: 0,
  quizScore: 0,
  quizCurrent: 0,
  dailyCompleted: false,
  dailyScore: 0,
  streakDays: defaultUser.streakDays,
  totalPoints: defaultUser.totalPoints,

  login: (role, nickname) => {
    set({
      isLoggedIn: true,
      user: {
        ...defaultUser,
        role,
        nickname,
      },
    })
  },

  logout: () => {
    set({ isLoggedIn: false })
  },

  toggleFavorite: (acupointId) => {
    const { favorites } = get()
    const newFavorites = favorites.includes(acupointId)
      ? favorites.filter((id) => id !== acupointId)
      : [...favorites, acupointId]
    set({ favorites: newFavorites })
  },

  addNote: (note) => {
    const newNote: Note = {
      ...note,
      id: `note-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    set((state) => ({ notes: [newNote, ...state.notes] }))
  },

  addStudyPoints: (points) => {
    set((state) => ({
      totalPoints: state.totalPoints + points,
      user: {
        ...state.user,
        totalPoints: state.user.totalPoints + points,
      },
    }))
  },

  addWrongQuestion: (questionId) => {
    set((state) => ({
      wrongQuestionIds: state.wrongQuestionIds.includes(questionId)
        ? state.wrongQuestionIds
        : [...state.wrongQuestionIds, questionId],
    }))
  },

  incrementFlashcard: () => {
    set((state) => ({ flashcardIndex: state.flashcardIndex + 1 }))
  },

  setQuizScore: (score) => set({ quizScore: score }),
  setQuizCurrent: (current) => set({ quizCurrent: current }),

  completeDaily: (score) => {
    set({ dailyCompleted: true, dailyScore: score })
    get().addStudyPoints(score * 2)
  },

  resetQuiz: () => {
    set({ quizScore: 0, quizCurrent: 0 })
  },
}))
