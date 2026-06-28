import { create } from 'zustand'
import type { Acupoint, Meridian, TabType } from '@/types'
import { acupoints } from '@/data/acupoints'
import { meridians } from '@/data/meridians'

interface AcupointState {
  acupoints: Acupoint[]
  meridians: Meridian[]
  selectedMeridianId: string | null
  selectedAcupointId: string | null
  searchQuery: string
  searchType: 'meridian' | 'body' | 'symptom'
  searchResults: Acupoint[]
  setSelectedMeridian: (id: string | null) => void
  setSelectedAcupoint: (id: string | null) => void
  setSearchQuery: (query: string) => void
  setSearchType: (type: 'meridian' | 'body' | 'symptom') => void
  searchAcupoints: () => void
  getAcupointsByMeridian: (meridianId: string) => Acupoint[]
  getAcupointById: (id: string) => Acupoint | undefined
  getMeridianById: (id: string) => Meridian | undefined
}

export const useAcupointStore = create<AcupointState>((set, get) => ({
  acupoints,
  meridians,
  selectedMeridianId: null,
  selectedAcupointId: null,
  searchQuery: '',
  searchType: 'meridian',
  searchResults: [],

  setSelectedMeridian: (id) => set({ selectedMeridianId: id }),
  setSelectedAcupoint: (id) => set({ selectedAcupointId: id }),
  setSearchQuery: (query) => {
    set({ searchQuery: query })
    if (query) {
      get().searchAcupoints()
    } else {
      set({ searchResults: [] })
    }
  },
  setSearchType: (type) => set({ searchType: type }),

  searchAcupoints: () => {
    const { acupoints, searchQuery, searchType } = get()
    const query = searchQuery.toLowerCase()

    let results = acupoints.filter((ap) => {
      if (searchType === 'meridian') {
        return (
          ap.name.toLowerCase().includes(query) ||
          ap.pinyin.toLowerCase().includes(query) ||
          ap.code.toLowerCase().includes(query) ||
          ap.meridianName.includes(query)
        )
      } else if (searchType === 'body') {
        return ap.bodyRegion.includes(query) || ap.location.includes(query)
      } else {
        return ap.indications.some((ind) => ind.includes(query))
      }
    })

    set({ searchResults: results })
  },

  getAcupointsByMeridian: (meridianId) => {
    return get().acupoints.filter((ap) => ap.meridianId === meridianId)
  },

  getAcupointById: (id) => {
    return get().acupoints.find((ap) => ap.id === id)
  },

  getMeridianById: (id) => {
    return get().meridians.find((m) => m.id === id)
  },
}))

interface UIState {
  activeTab: TabType
  setActiveTab: (tab: TabType) => void
  darkMode: boolean
  toggleDarkMode: () => void
  showAcupointDetail: boolean
  setShowAcupointDetail: (show: boolean) => void
}

export const useUIStore = create<UIState>((set) => ({
  activeTab: 'home',
  setActiveTab: (tab) => set({ activeTab: tab }),
  darkMode: false,
  toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
  showAcupointDetail: false,
  setShowAcupointDetail: (show) => set({ showAcupointDetail: show }),
}))
