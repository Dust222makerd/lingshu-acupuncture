import { useState } from 'react'
import { Trophy, Medal, Crown, Star, Flame, Target, BookOpen, Award, TrendingUp, Users, Zap, Calendar, ChevronRight } from 'lucide-react'
import { useUserStore } from '@/store/useUserStore'
import { achievements } from '@/data/achievements'

export default function Growth() {
  const { user, totalPoints, streakDays, achievements: userAchievements } = useUserStore()
  const [activeRankTab, setActiveRankTab] = useState<'friends' | 'national'>('friends')

  const level = Math.floor(totalPoints / 100) + 1
  const levelProgress = (totalPoints % 100) / 100 * 100
  const nextLevelPoints = level * 100

  const stats = [
    { label: '总积分', value: totalPoints, icon: Star, color: 'text-amber-500', bg: 'bg-amber-50' },
    { label: '学习天数', value: user.studyDays, icon: Calendar, color: 'text-bamboo-500', bg: 'bg-bamboo-50' },
    { label: '连续打卡', value: streakDays, icon: Flame, color: 'text-cinnabar-500', bg: 'bg-cinnabar-50' },
    { label: '已掌握', value: user.masteredAcupoints.length, icon: Target, color: 'text-purple-500', bg: 'bg-purple-50' },
  ]

  const rankList = [
    { rank: 1, name: '杏林高手', points: 2580, avatar: 'A' },
    { rank: 2, name: '针灸达人', points: 2340, avatar: 'B' },
    { rank: 3, name: '医道求索', points: 2100, avatar: 'C' },
    { rank: 4, name: '初学医者', points: totalPoints, avatar: '我', isMe: true },
    { rank: 5, name: '经络探索', points: 95, avatar: 'D' },
    { rank: 6, name: '穴位爱好者', points: 80, avatar: 'E' },
    { rank: 7, name: '养生达人', points: 65, avatar: 'F' },
  ]

  const unlockedCount = userAchievements.filter((a) => a.unlocked).length

  return (
    <div className="min-h-full pb-4">
      {/* 顶部成就区 */}
      <div className="bg-gradient-to-b from-cinnabar-500 to-cinnabar-600 text-white px-5 pt-10 pb-20 rounded-b-3xl">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-2xl font-bold">
            {user.nickname.charAt(0)}
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-bold font-song">{user.nickname}</h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="bg-amber-400/30 backdrop-blur-sm px-2 py-0.5 rounded-full text-xs flex items-center gap-1">
                <Crown size={12} />
                Lv.{level}
              </span>
              <span className="text-white/70 text-xs">
                {user.role === 'student' ? '医学生' : user.role === 'therapist' ? '康复师' : '爱好者'}
              </span>
            </div>
          </div>
        </div>

        {/* 等级进度 */}
        <div className="mt-5">
          <div className="flex justify-between text-sm mb-1.5">
            <span className="text-white/80">距 Lv.{level + 1}</span>
            <span className="text-white/80">{totalPoints} / {nextLevelPoints}</span>
          </div>
          <div className="h-2.5 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-300 to-amber-500 rounded-full transition-all"
              style={{ width: `${levelProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* 数据统计 */}
      <div className="px-5 -mt-10">
        <div className="grid grid-cols-4 gap-3">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="bg-white rounded-2xl p-3 card-shadow text-center">
                <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center mx-auto mb-2`}>
                  <Icon size={20} className={stat.color} />
                </div>
                <p className="text-lg font-bold text-ink-800">{stat.value}</p>
                <p className="text-xs text-ink-500 mt-0.5">{stat.label}</p>
              </div>
            )
          })}
        </div>
      </div>

      {/* 成就徽章 */}
      <div className="px-5 mt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold font-song text-ink-800 flex items-center gap-2">
            <Award size={20} className="text-amber-500" />
            成就勋章
          </h2>
          <span className="text-sm text-ink-500">
            {unlockedCount} / {userAchievements.length}
          </span>
        </div>

        <div className="grid grid-cols-4 gap-3">
          {userAchievements.slice(0, 8).map((achievement) => {
            const Icon = getAchievementIcon(achievement.icon)
            return (
              <div
                key={achievement.id}
                className={`flex flex-col items-center p-3 rounded-2xl ${
                  achievement.unlocked
                    ? 'bg-white card-shadow'
                    : 'bg-ink-50 opacity-50'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-2 ${
                    achievement.unlocked
                      ? 'bg-gradient-to-br from-amber-400 to-orange-500 text-white'
                      : 'bg-ink-100 text-ink-400'
                  }`}
                >
                  <Icon size={22} />
                </div>
                <p className="text-xs font-medium text-ink-700 text-center leading-tight">
                  {achievement.name}
                </p>
              </div>
            )
          })}
        </div>

        <button className="w-full mt-3 py-2.5 bg-ink-50 text-ink-600 rounded-xl text-sm font-medium flex items-center justify-center gap-1">
          查看全部成就
          <ChevronRight size={16} />
        </button>
      </div>

      {/* 排行榜 */}
      <div className="px-5 mt-6">
        <h2 className="text-lg font-bold font-song text-ink-800 mb-3 flex items-center gap-2">
          <Trophy size={20} className="text-cinnabar-500" />
          学习排行
        </h2>

        {/* Tab切换 */}
        <div className="flex bg-ink-50 rounded-xl p-1 mb-4">
          <button
            onClick={() => setActiveRankTab('friends')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
              activeRankTab === 'friends'
                ? 'bg-white text-cinnabar-600 shadow-sm'
                : 'text-ink-500'
            }`}
          >
            好友排行
          </button>
          <button
            onClick={() => setActiveRankTab('national')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
              activeRankTab === 'national'
                ? 'bg-white text-cinnabar-600 shadow-sm'
                : 'text-ink-500'
            }`}
          >
            全国榜单
          </button>
        </div>

        {/* 前三名 */}
        <div className="flex items-end justify-center gap-4 mb-5">
          {/* 第二名 */}
          <div className="flex flex-col items-center">
            <div className="w-14 h-14 rounded-full bg-slate-200 flex items-center justify-center text-xl font-bold text-slate-600 mb-2">
              {rankList[1].avatar}
            </div>
            <div className="bg-slate-100 rounded-t-xl px-4 py-3 text-center w-20">
              <p className="text-sm font-bold text-slate-700">{rankList[1].points}</p>
              <p className="text-xs text-slate-500 mt-0.5">积分</p>
            </div>
            <div className="bg-slate-400 text-white text-sm font-bold w-20 py-2 text-center">
              2
            </div>
          </div>

          {/* 第一名 */}
          <div className="flex flex-col items-center -mt-4">
            <div className="relative">
              <Crown size={28} className="text-amber-500 absolute -top-6 left-1/2 -translate-x-1/2" />
              <div className="w-16 h-16 rounded-full bg-amber-200 flex items-center justify-center text-xl font-bold text-amber-700 mb-2 ring-4 ring-amber-100">
                {rankList[0].avatar}
              </div>
            </div>
            <div className="bg-amber-50 rounded-t-xl px-4 py-3 text-center w-20">
              <p className="text-sm font-bold text-amber-700">{rankList[0].points}</p>
              <p className="text-xs text-amber-500 mt-0.5">积分</p>
            </div>
            <div className="bg-gradient-to-b from-amber-500 to-amber-600 text-white text-sm font-bold w-20 py-2 text-center">
              1
            </div>
          </div>

          {/* 第三名 */}
          <div className="flex flex-col items-center">
            <div className="w-14 h-14 rounded-full bg-orange-200 flex items-center justify-center text-xl font-bold text-orange-700 mb-2">
              {rankList[2].avatar}
            </div>
            <div className="bg-orange-50 rounded-t-xl px-4 py-3 text-center w-20">
              <p className="text-sm font-bold text-orange-700">{rankList[2].points}</p>
              <p className="text-xs text-orange-500 mt-0.5">积分</p>
            </div>
            <div className="bg-orange-400 text-white text-sm font-bold w-20 py-2 text-center">
              3
            </div>
          </div>
        </div>

        {/* 排行列表 */}
        <div className="bg-white rounded-2xl card-shadow overflow-hidden">
          {rankList.slice(3).map((item) => (
            <div
              key={item.rank}
              className={`flex items-center gap-3 p-4 border-b border-ink-50 last:border-b-0 ${
                item.isMe ? 'bg-cinnabar-50/50' : ''
              }`}
            >
              <span className={`w-6 text-center font-bold text-sm ${
                item.isMe ? 'text-cinnabar-600' : 'text-ink-400'
              }`}>
                {item.rank}
              </span>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                item.isMe ? 'bg-cinnabar-500 text-white' : 'bg-ink-100 text-ink-600'
              }`}>
                {item.avatar}
              </div>
              <div className="flex-1">
                <p className={`text-sm font-medium ${
                  item.isMe ? 'text-cinnabar-700' : 'text-ink-700'
                }`}>
                  {item.name}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <Star size={14} className="text-amber-500" fill="currentColor" />
                <span className="text-sm font-bold text-ink-700">{item.points}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 学习趋势 */}
      <div className="px-5 mt-6">
        <h2 className="text-lg font-bold font-song text-ink-800 mb-3 flex items-center gap-2">
          <TrendingUp size={20} className="text-bamboo-500" />
          学习趋势
        </h2>
        <div className="bg-white rounded-2xl card-shadow p-4">
          <div className="flex items-end justify-between h-32 gap-2">
            {[65, 80, 45, 90, 70, 55, 100].map((height, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full bg-gradient-to-t from-cinnabar-500 to-cinnabar-400 rounded-t-lg transition-all"
                  style={{ height: `${height}%` }}
                />
                <span className="text-xs text-ink-400">
                  {['一', '二', '三', '四', '五', '六', '日'][index]}
                </span>
              </div>
            ))}
          </div>
          <p className="text-xs text-ink-500 text-center mt-3">
            本周累计学习 450 分钟，较上周 ↑ 15%
          </p>
        </div>
      </div>
    </div>
  )
}

function getAchievementIcon(iconName: string) {
  const iconMap: Record<string, typeof Trophy> = {
    'book-open': BookOpen,
    'flame': Flame,
    'calendar': Calendar,
    'heart': Zap,
    'activity': Target,
    'layers': Award,
    'sword': Trophy,
    'zap': Zap,
    'star': Star,
    'pen-tool': BookOpen,
    'camera': Zap,
    'award': Award,
  }
  return iconMap[iconName] || Award
}
