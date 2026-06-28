import { Home, BookOpen, Trophy, Users, User } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useUIStore } from '@/store/useAcupointStore'
import type { TabType } from '@/types'

const tabs: { key: TabType; path: string; label: string; icon: typeof Home }[] = [
  { key: 'home', path: '/', label: '首页', icon: Home },
  { key: 'study', path: '/study', label: '学习', icon: BookOpen },
  { key: 'growth', path: '/growth', label: '成长', icon: Trophy },
  { key: 'community', path: '/community', label: '社区', icon: Users },
  { key: 'profile', path: '/profile', label: '我的', icon: User },
]

export default function BottomNav() {
  const navigate = useNavigate()
  const location = useLocation()
  const { activeTab, setActiveTab } = useUIStore()

  const handleTabClick = (tab: typeof tabs[0]) => {
    setActiveTab(tab.key)
    navigate(tab.path)
  }

  const getActiveTab = (): TabType => {
    const path = location.pathname
    if (path === '/' || path === '/home') return 'home'
    if (path.startsWith('/study')) return 'study'
    if (path.startsWith('/growth')) return 'growth'
    if (path.startsWith('/community')) return 'community'
    if (path.startsWith('/profile')) return 'profile'
    return activeTab
  }

  const currentTab = getActiveTab()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-ink-100 safe-bottom">
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto">
        {tabs.map((tab) => {
          const isActive = currentTab === tab.key
          const Icon = tab.icon
          return (
            <button
              key={tab.key}
              onClick={() => handleTabClick(tab)}
              className="flex flex-col items-center justify-center w-full h-full btn-press transition-colors"
            >
              <Icon
                size={22}
                strokeWidth={isActive ? 2.2 : 1.8}
                className={`transition-colors ${isActive ? 'text-cinnabar-500' : 'text-ink-400'}`}
              />
              <span
                className={`text-xs mt-0.5 font-medium transition-colors ${
                  isActive ? 'text-cinnabar-500' : 'text-ink-400'
                }`}
              >
                {tab.label}
              </span>
              {isActive && (
                <div className="absolute -top-0.5 w-12 h-0.5 bg-cinnabar-500 rounded-full" />
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
