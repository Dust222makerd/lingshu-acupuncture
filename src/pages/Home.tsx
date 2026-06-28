import { useState } from 'react'
import { Search, Scan, MapPin, Stethoscope, Brain, ChevronRight, Sparkles, Camera, Hand } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAcupointStore } from '@/store/useAcupointStore'
import { useUserStore } from '@/store/useUserStore'

type SearchType = 'meridian' | 'body' | 'symptom'

export default function Home() {
  const navigate = useNavigate()
  const { searchQuery, searchType, setSearchQuery, setSearchType, searchResults, getMeridianById } = useAcupointStore()
  const { user, streakDays, totalPoints } = useUserStore()
  const [searchTab, setSearchTab] = useState<SearchType>('meridian')

  const searchTabs: { key: SearchType; label: string; icon: typeof MapPin }[] = [
    { key: 'meridian', label: '经络', icon: MapPin },
    { key: 'body', label: '部位', icon: Stethoscope },
    { key: 'symptom', label: '病症', icon: Brain },
  ]

  const functionCards = [
    {
      title: '经络穴位',
      desc: '十四经穴全解析',
      gradient: 'from-cinnabar-500 to-cinnabar-700',
      icon: MapPin,
      onClick: () => navigate('/acupoint-3d'),
    },
    {
      title: '身体部位',
      desc: '按部位找穴位',
      gradient: 'from-bamboo-500 to-bamboo-700',
      icon: Stethoscope,
      onClick: () => {
        setSearchTab('body')
        setSearchType('body')
      },
    },
    {
      title: '病症检索',
      desc: '对症找穴',
      gradient: 'from-amber-500 to-orange-600',
      icon: Brain,
      onClick: () => {
        setSearchTab('symptom')
        setSearchType('symptom')
      },
    },
    {
      title: 'AI识穴',
      desc: '拍照智能识别',
      gradient: 'from-purple-500 to-purple-700',
      icon: Scan,
      onClick: () => navigate('/acupoint-3d'),
    },
  ]

  const recommendAcupoints = ['li4', 'lu7', 'li11', 'li20', 'lu5', 'lu9']

  const handleSearchTabChange = (type: SearchType) => {
    setSearchTab(type)
    setSearchType(type)
  }

  return (
    <div className="min-h-full pb-4">
      {/* 顶部欢迎区 */}
      <div className="bg-gradient-cinnabar text-white px-5 pt-10 pb-16 rounded-b-3xl">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-white/70 text-sm">你好，{user.nickname}</p>
            <h1 className="text-2xl font-bold font-song mt-1">灵枢 · 针灸学习</h1>
          </div>
          <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full">
            <Sparkles size={14} className="text-amber-300" />
            <span className="text-sm font-medium">{totalPoints} 积分</span>
          </div>
        </div>
        <div className="flex gap-4 mt-5">
          <div className="bg-white/15 backdrop-blur-sm rounded-xl px-4 py-2.5 flex-1">
            <p className="text-white/70 text-xs">连续学习</p>
            <p className="text-xl font-bold mt-0.5">{streakDays} 天</p>
          </div>
          <div className="bg-white/15 backdrop-blur-sm rounded-xl px-4 py-2.5 flex-1">
            <p className="text-white/70 text-xs">已掌握穴位</p>
            <p className="text-xl font-bold mt-0.5">{user.masteredAcupoints.length} 个</p>
          </div>
          <div className="bg-white/15 backdrop-blur-sm rounded-xl px-4 py-2.5 flex-1">
            <p className="text-white/70 text-xs">学习天数</p>
            <p className="text-xl font-bold mt-0.5">{user.studyDays} 天</p>
          </div>
        </div>
      </div>

      {/* 搜索区 */}
      <div className="px-5 -mt-10">
        <div className="bg-white rounded-2xl card-shadow p-2">
          {/* 搜索类型切换 */}
          <div className="flex gap-1 mb-2 px-1">
            {searchTabs.map((tab) => {
              const Icon = tab.icon
              const isActive = searchTab === tab.key
              return (
                <button
                  key={tab.key}
                  onClick={() => handleSearchTabChange(tab.key)}
                  className={`flex-1 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-1 ${
                    isActive
                      ? 'bg-cinnabar-50 text-cinnabar-600'
                      : 'text-ink-500 hover:bg-ink-50'
                  }`}
                >
                  <Icon size={14} />
                  {tab.label}
                </button>
              )
            })}
          </div>

          {/* 搜索框 */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-400" size={18} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                searchTab === 'meridian'
                  ? '搜索穴位名称、经络...'
                  : searchTab === 'body'
                  ? '搜索身体部位...'
                  : '搜索病症，如头痛、咳嗽...'
              }
              className="w-full pl-11 pr-4 py-3 bg-ink-50 rounded-xl text-ink-700 placeholder-ink-400 focus:outline-none focus:ring-2 focus:ring-cinnabar-500/30 transition-all"
            />
          </div>

          {/* 搜索结果 */}
          {searchQuery && searchResults.length > 0 && (
            <div className="mt-3 max-h-64 overflow-y-auto">
              {searchResults.slice(0, 6).map((ap) => (
                <div
                  key={ap.id}
                  onClick={() => {
                    navigate('/acupoint-3d')
                    setTimeout(() => {
                      useAcupointStore.getState().setSelectedAcupoint(ap.id)
                      useAcupointStore.getState().setSelectedMeridian(ap.meridianId)
                    }, 100)
                  }}
                  className="flex items-center justify-between p-3 hover:bg-ink-50 rounded-xl cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                      style={{ backgroundColor: getMeridianById(ap.meridianId)?.color || '#C41E3A' }}
                    >
                      {ap.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium text-ink-800">{ap.name}</p>
                      <p className="text-xs text-ink-500">{ap.meridianName} · {ap.code}</p>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-ink-400" />
                </div>
              ))}
            </div>
          )}

          {searchQuery && searchResults.length === 0 && (
            <div className="py-6 text-center text-ink-400 text-sm">
              未找到相关穴位
            </div>
          )}
        </div>
      </div>

      {/* 功能入口 */}
      <div className="px-5 mt-6">
        <h2 className="text-lg font-bold font-song text-ink-800 mb-3">功能入口</h2>
        <div className="grid grid-cols-2 gap-3">
          {functionCards.map((card, index) => {
            const Icon = card.icon
            return (
              <button
                key={index}
                onClick={card.onClick}
                className={`bg-gradient-to-br ${card.gradient} text-white rounded-2xl p-4 text-left btn-press transition-transform card-shadow`}
              >
                <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-3">
                  <Icon size={20} />
                </div>
                <p className="font-bold text-base">{card.title}</p>
                <p className="text-white/70 text-xs mt-1">{card.desc}</p>
              </button>
            )
          })}
        </div>
      </div>

      {/* AI识穴入口 */}
      <div className="px-5 mt-6">
        <div
          onClick={() => navigate('/acupoint-3d')}
          className="bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 rounded-2xl p-5 text-white cursor-pointer card-shadow btn-press transition-transform relative overflow-hidden"
        >
          <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute right-8 bottom-0 w-20 h-20 bg-white/10 rounded-full translate-y-1/2" />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Camera size={20} />
              <h3 className="font-bold text-lg">AI 智能识穴</h3>
            </div>
            <p className="text-white/80 text-sm mb-3">拍照或点选，AI帮你找穴位</p>
            <div className="flex gap-2">
              <span className="bg-white/20 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs flex items-center gap-1">
                <Camera size={12} />
                拍照识穴
              </span>
              <span className="bg-white/20 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs flex items-center gap-1">
                <Hand size={12} />
                手动点选
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 推荐穴位 */}
      <div className="px-5 mt-6">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-lg font-bold font-song text-ink-800">常用穴位</h2>
          <button
            onClick={() => navigate('/acupoint-3d')}
            className="text-cinnabar-500 text-sm flex items-center gap-0.5"
          >
            查看更多
            <ChevronRight size={14} />
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 -mx-5 px-5">
          {recommendAcupoints.map((id) => {
            const ap = useAcupointStore.getState().getAcupointById(id)
            const meridian = ap ? getMeridianById(ap.meridianId) : null
            if (!ap) return null
            return (
              <div
                key={id}
                onClick={() => {
                  navigate('/acupoint-3d')
                  setTimeout(() => {
                    useAcupointStore.getState().setSelectedAcupoint(ap.id)
                    useAcupointStore.getState().setSelectedMeridian(ap.meridianId)
                  }, 100)
                }}
                className="flex-shrink-0 w-28 bg-white rounded-xl card-shadow p-3 cursor-pointer btn-press transition-transform"
              >
                <div
                  className="w-full aspect-square rounded-lg flex items-center justify-center mb-2"
                  style={{ backgroundColor: `${meridian?.color}15` }}
                >
                  <span
                    className="text-3xl font-bold font-song"
                    style={{ color: meridian?.color }}
                  >
                    {ap.name.charAt(0)}
                  </span>
                </div>
                <p className="font-medium text-ink-800 text-sm text-center">{ap.name}</p>
                <p className="text-xs text-ink-400 text-center mt-0.5 truncate">{ap.code}</p>
              </div>
            )
          })}
        </div>
      </div>

      {/* 每日一穴 */}
      <div className="px-5 mt-6">
        <h2 className="text-lg font-bold font-song text-ink-800 mb-3">每日一穴</h2>
        <div className="bg-white rounded-2xl card-shadow overflow-hidden">
          <div className="h-28 bg-gradient-to-r from-bamboo-400 to-bamboo-600 flex items-center justify-center relative">
            <span className="text-6xl font-bold font-song text-white/30 absolute">合谷</span>
            <div className="text-center text-white relative z-10">
              <p className="text-4xl font-bold font-song">合谷</p>
              <p className="text-sm text-white/80 mt-1">LI4 · 原穴</p>
            </div>
          </div>
          <div className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-bamboo-100 text-bamboo-700 text-xs px-2 py-0.5 rounded">手阳明大肠经</span>
              <span className="bg-amber-100 text-amber-700 text-xs px-2 py-0.5 rounded">四总穴</span>
            </div>
            <p className="text-sm text-ink-600 leading-relaxed">
              <span className="font-medium text-ink-800">定位：</span>
              在手背，第1、2掌骨间，当第二掌骨桡侧的中点处。
            </p>
            <p className="text-sm text-ink-600 leading-relaxed mt-1">
              <span className="font-medium text-ink-800">主治：</span>
              头痛、齿痛、目赤肿痛、咽喉肿痛、口眼歪斜、热病、经闭、滞产。
            </p>
            <button
              onClick={() => navigate('/acupoint-3d')}
              className="w-full mt-3 py-2.5 bg-bamboo-50 text-bamboo-600 rounded-xl font-medium text-sm flex items-center justify-center gap-1 btn-press transition-colors"
            >
              查看详情
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
