import type { Achievement } from '@/types'

export const achievements: Achievement[] = [
  {
    id: 'ach1',
    name: '初入医门',
    description: '完成首次学习打卡',
    icon: 'book-open',
    points: 10,
    condition: 'first_study',
    unlocked: false
  },
  {
    id: 'ach2',
    name: '坚持不懈',
    description: '连续学习7天',
    icon: 'flame',
    points: 50,
    condition: 'streak_7',
    unlocked: false
  },
  {
    id: 'ach3',
    name: '百日筑基',
    description: '累计学习100天',
    icon: 'calendar',
    points: 200,
    condition: 'days_100',
    unlocked: false
  },
  {
    id: 'ach4',
    name: '肺经达人',
    description: '掌握手太阴肺经全部穴位',
    icon: 'heart',
    points: 100,
    condition: 'meridian_lu',
    unlocked: false
  },
  {
    id: 'ach5',
    name: '大肠精通',
    description: '掌握手阳明大肠经全部穴位',
    icon: 'activity',
    points: 150,
    condition: 'meridian_li',
    unlocked: false
  },
  {
    id: 'ach6',
    name: '闪卡高手',
    description: '累计闪卡学习100次',
    icon: 'layers',
    points: 80,
    condition: 'flashcard_100',
    unlocked: false
  },
  {
    id: 'ach7',
    name: '闯关勇士',
    description: '通过初级全部关卡',
    icon: 'sword',
    points: 120,
    condition: 'quiz_easy',
    unlocked: false
  },
  {
    id: 'ach8',
    name: '每日达人',
    description: '完成30次每日挑战',
    icon: 'zap',
    points: 150,
    condition: 'daily_30',
    unlocked: false
  },
  {
    id: 'ach9',
    name: '收藏达人',
    description: '收藏50个穴位',
    icon: 'star',
    points: 60,
    condition: 'favorite_50',
    unlocked: false
  },
  {
    id: 'ach10',
    name: '笔记学者',
    description: '创建20篇学习笔记',
    icon: 'pen-tool',
    points: 80,
    condition: 'notes_20',
    unlocked: false
  },
  {
    id: 'ach11',
    name: 'AI识穴师',
    description: '使用AI识穴10次',
    icon: 'camera',
    points: 50,
    condition: 'ai_10',
    unlocked: false
  },
  {
    id: 'ach12',
    name: '满分学霸',
    description: '单次挑战获得满分',
    icon: 'award',
    points: 200,
    condition: 'perfect_score',
    unlocked: false
  },
]
