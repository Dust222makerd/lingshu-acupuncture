import { useState } from 'react'
import { User, Heart, BookOpen, Settings, Moon, Trash2, MessageSquare, ChevronRight, Star, Award, Target, Calendar, LogOut, Bell, Shield, HelpCircle, Info } from 'lucide-react'
import { useUserStore } from '@/store/useUserStore'
import { useAcupointStore } from '@/store/useAcupointStore'

export default function Profile() {
  const { user, totalPoints, streakDays, favorites } = useUserStore()
  const { getAcupointById, getMeridianById } = useAcupointStore()
  const [darkMode, setDarkMode] = useState(false)
  const [showSettings, setShowSettings] = useState(false)

  const menuItems = [
    { icon: Heart, label: '我的收藏', value: `${favorites.length}个穴位`, color: 'text-cinnabar-500', bg: 'bg-cinnabar-50' },
    { icon: BookOpen, label: '学习笔记', value: '2篇', color: 'text-bamboo-500', bg: 'bg-bamboo-50' },
    { icon: Award, label: '我的成就', value: '3枚勋章', color: 'text-amber-500', bg: 'bg-amber-50' },
    { icon: Target, label: '学习计划', value: '每日10穴', color: 'text-purple-500', bg: 'bg-purple-50' },
  ]

  const settingsItems = [
    { icon: Bell, label: '消息通知', desc: '学习提醒、社区消息' },
    { icon: Moon, label: '夜间模式', desc: '保护视力', toggle: true },
    { icon: Shield, label: '隐私设置', desc: '个人信息、数据同步' },
    { icon: Trash2, label: '清理缓存', desc: '已用 23.5 MB' },
    { icon: HelpCircle, label: '帮助与反馈', desc: '意见反馈、常见问题' },
    { icon: Info, label: '关于我们', desc: '版本 v1.0.0' },
  ]

  const favoriteAcupoints = favorites.slice(0, 5).map((id) => getAcupointById(id)).filter(Boolean)

  const roleLabels: Record<string, string> = {
    student: '医学生',
    therapist: '康复师',
    enthusiast: '爱好者',
  }

  return (
    <div className="min-h-full pb-4">
      {/* 顶部用户信息 */}
      <div className="bg-gradient-to-b from-cinnabar-500 to-cinnabar-600 text-white px-5 pt-10 pb-20 rounded-b-3xl">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-2xl font-bold border-2 border-white/30">
            {user.nickname.charAt(0)}
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-bold font-song">{user.nickname}</h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded-full text-xs">
                {roleLabels[user.role]}
              </span>
              <span className="text-white/70 text-xs">ID: {user.id}</span>
            </div>
          </div>
          <button
            onClick={() => setShowSettings(true)}
            className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
          >
            <Settings size={20} />
          </button>
        </div>
      </div>

      {/* 学习数据卡片 */}
      <div className="px-5 -mt-12">
        <div className="bg-white rounded-2xl card-shadow p-4">
          <div className="grid grid-cols-4 gap-2">
            <div className="text-center">
              <p className="text-xl font-bold text-ink-800">{user.studyDays}</p>
              <p className="text-xs text-ink-500 mt-0.5">学习天数</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold text-ink-800">{totalPoints}</p>
              <p className="text-xs text-ink-500 mt-0.5">累计积分</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold text-ink-800">{user.masteredAcupoints.length}</p>
              <p className="text-xs text-ink-500 mt-0.5">掌握穴位</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold text-ink-800">{streakDays}</p>
              <p className="text-xs text-ink-500 mt-0.5">连续打卡</p>
            </div>
          </div>
        </div>
      </div>

      {/* 学习进度 */}
      <div className="px-5 mt-5">
        <div className="bg-white rounded-2xl card-shadow p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium text-ink-800 flex items-center gap-2">
              <Calendar size={18} className="text-cinnabar-500" />
              学习进度
            </h3>
            <span className="text-sm text-cinnabar-600">3/14 经络</span>
          </div>
          <div className="space-y-3">
            {[
              { name: '手太阴肺经', progress: 100, color: 'bg-cinnabar-500' },
              { name: '手阳明大肠经', progress: 75, color: 'bg-bamboo-500' },
              { name: '足阳明胃经', progress: 20, color: 'bg-amber-500' },
            ].map((item, index) => (
              <div key={index}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-ink-600">{item.name}</span>
                  <span className="text-ink-400">{item.progress}%</span>
                </div>
                <div className="h-2 bg-ink-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${item.color} rounded-full transition-all`}
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 功能菜单 */}
      <div className="px-5 mt-5">
        <div className="bg-white rounded-2xl card-shadow overflow-hidden">
          {menuItems.map((item, index) => {
            const Icon = item.icon
            return (
              <button
                key={index}
                className="w-full flex items-center gap-4 p-4 border-b border-ink-50 last:border-b-0 hover:bg-ink-50 transition-colors"
              >
                <div className={`w-10 h-10 ${item.bg} rounded-xl flex items-center justify-center`}>
                  <Icon size={20} className={item.color} />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-ink-800 text-sm font-medium">{item.label}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-ink-500">{item.value}</span>
                  <ChevronRight size={16} className="text-ink-400" />
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* 收藏的穴位 */}
      <div className="px-5 mt-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-medium text-ink-800 flex items-center gap-2">
            <Star size={18} className="text-amber-500" />
            收藏的穴位
          </h3>
          <ChevronRight size={18} className="text-ink-400" />
        </div>
        <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 -mx-5 px-5">
          {favoriteAcupoints.map((ap) => {
            if (!ap) return null
            const meridian = getMeridianById(ap.meridianId)
            return (
              <div
                key={ap.id}
                className="flex-shrink-0 w-24 bg-white rounded-xl card-shadow p-3 text-center"
              >
                <div
                  className="w-full aspect-square rounded-lg flex items-center justify-center mb-2"
                  style={{ backgroundColor: `${meridian?.color}15` }}
                >
                  <span
                    className="text-2xl font-bold font-song"
                    style={{ color: meridian?.color }}
                  >
                    {ap.name.charAt(0)}
                  </span>
                </div>
                <p className="text-sm font-medium text-ink-800">{ap.name}</p>
                <p className="text-xs text-ink-400">{ap.code}</p>
              </div>
            )
          })}
        </div>
      </div>

      {/* 退出登录 */}
      <div className="px-5 mt-5 mb-4">
        <button className="w-full py-3.5 bg-white rounded-2xl card-shadow text-red-500 font-medium text-sm flex items-center justify-center gap-2">
          <LogOut size={18} />
          退出登录
        </button>
      </div>

      {/* 设置弹窗 */}
      {showSettings && (
        <div
          className="fixed inset-0 bg-black/30 z-50 flex items-end"
          onClick={() => setShowSettings(false)}
        >
          <div
            className="w-full bg-white rounded-t-3xl max-h-[80vh] overflow-hidden animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-ink-100 flex items-center justify-between">
              <h3 className="font-bold text-ink-800 text-lg">设置</h3>
              <button
                onClick={() => setShowSettings(false)}
                className="w-8 h-8 bg-ink-50 rounded-full flex items-center justify-center"
              >
                <svg className="w-4 h-4 text-ink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-4 overflow-y-auto max-h-[70vh]">
              {settingsItems.map((item, index) => {
                const Icon = item.icon
                return (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-4 border-b border-ink-50 last:border-b-0"
                  >
                    <div className="w-10 h-10 bg-ink-50 rounded-xl flex items-center justify-center">
                      <Icon size={20} className="text-ink-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-ink-800 text-sm font-medium">{item.label}</p>
                      <p className="text-ink-500 text-xs mt-0.5">{item.desc}</p>
                    </div>
                    {item.toggle ? (
                      <button
                        onClick={() => setDarkMode(!darkMode)}
                        className={`w-12 h-7 rounded-full transition-colors relative ${
                          darkMode ? 'bg-cinnabar-500' : 'bg-ink-200'
                        }`}
                      >
                        <div
                          className={`absolute top-0.5 w-6 h-6 bg-white rounded-full shadow transition-transform ${
                            darkMode ? 'translate-x-5' : 'translate-x-0.5'
                          }`}
                        />
                      </button>
                    ) : (
                      <ChevronRight size={16} className="text-ink-400" />
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
