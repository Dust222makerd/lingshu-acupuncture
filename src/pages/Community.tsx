import { useState } from 'react'
import { MessageSquare, PenLine, Heart, MessageCircle, Share2, Plus, ChevronRight, Search, BookOpen, Users, TrendingUp } from 'lucide-react'
import { useUserStore } from '@/store/useUserStore'

type TabType = 'notes' | 'discussion'

export default function Community() {
  const [activeTab, setActiveTab] = useState<TabType>('notes')
  const { notes } = useUserStore()

  const discussions = [
    {
      id: 'd1',
      title: '合谷穴的临床应用心得',
      author: '针灸李医生',
      avatar: '李',
      content: '合谷作为四总穴之一，"面口合谷收"，在治疗头面部疾病时效果显著。分享几个我常用的配伍...',
      likes: 128,
      comments: 32,
      tags: ['合谷', '临床心得'],
      time: '2小时前',
    },
    {
      id: 'd2',
      title: '足三里到底怎么找才准？',
      author: '学习中医的小王',
      avatar: '王',
      content: '总是找不准足三里的位置，有没有前辈能分享一下取穴经验？犊鼻下3寸到底怎么量...',
      likes: 56,
      comments: 18,
      tags: ['足三里', '取穴'],
      time: '5小时前',
    },
    {
      id: 'd3',
      title: '每日打卡：今天背完了肺经11个穴位',
      author: '经络探索者',
      avatar: '探',
      content: '坚持打卡第15天！终于把肺经全部穴位记住了，从少商到中府，每个穴位的定位和主治都过了一遍...',
      likes: 89,
      comments: 24,
      tags: ['打卡', '肺经'],
      time: '昨天',
    },
    {
      id: 'd4',
      title: '太渊穴为什么是脉会？',
      author: '中医学生小林',
      avatar: '林',
      content: '八会穴中脉会太渊，想请教一下各位前辈，为什么太渊是脉会？有什么理论依据吗...',
      likes: 42,
      comments: 15,
      tags: ['太渊', '八会穴', '理论'],
      time: '2天前',
    },
  ]

  const hotTopics = [
    { tag: '合谷', count: 328 },
    { tag: '足三里', count: 256 },
    { tag: '三阴交', count: 198 },
    { tag: '百会', count: 167 },
    { tag: '涌泉', count: 145 },
  ]

  return (
    <div className="min-h-full pb-4">
      {/* 顶部 */}
      <div className="px-5 pt-6 pb-4">
        <h1 className="text-2xl font-bold font-song text-ink-800">学习社区</h1>
        <p className="text-sm text-ink-500 mt-1">与同道一起交流学习</p>
      </div>

      {/* 搜索栏 */}
      <div className="px-5 mb-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-400" size={18} />
          <input
            type="text"
            placeholder="搜索话题、笔记..."
            className="w-full pl-11 pr-4 py-3 bg-white rounded-xl text-ink-700 placeholder-ink-400 focus:outline-none focus:ring-2 focus:ring-cinnabar-500/30 card-shadow"
          />
        </div>
      </div>

      {/* Tab切换 */}
      <div className="px-5 mb-4">
        <div className="flex bg-ink-50 rounded-xl p-1">
          <button
            onClick={() => setActiveTab('notes')}
            className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'notes'
                ? 'bg-white text-cinnabar-600 shadow-sm'
                : 'text-ink-500'
            }`}
          >
            <BookOpen size={16} />
            学习笔记
          </button>
          <button
            onClick={() => setActiveTab('discussion')}
            className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'discussion'
                ? 'bg-white text-cinnabar-600 shadow-sm'
                : 'text-ink-500'
            }`}
          >
            <MessageSquare size={16} />
            讨论区
          </button>
        </div>
      </div>

      {/* 笔记列表 */}
      {activeTab === 'notes' && (
        <div className="px-5">
          {/* 我的笔记 */}
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-ink-800">我的笔记</h2>
            <button className="flex items-center gap-1 text-cinnabar-600 text-sm font-medium">
              <Plus size={14} />
              新建
            </button>
          </div>

          <div className="space-y-3 mb-6">
            {notes.map((note) => (
              <div key={note.id} className="bg-white rounded-xl card-shadow p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-medium text-ink-800">{note.title}</h3>
                  <span className="text-xs text-ink-400">
                    {new Date(note.createdAt).toLocaleDateString('zh-CN')}
                  </span>
                </div>
                <p className="text-sm text-ink-600 leading-relaxed line-clamp-3">
                  {note.content}
                </p>
                {note.acupointId && (
                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-xs bg-cinnabar-50 text-cinnabar-600 px-2 py-0.5 rounded">
                      关联穴位
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* 热门笔记 */}
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-ink-800 flex items-center gap-2">
              <TrendingUp size={18} className="text-cinnabar-500" />
              热门笔记
            </h2>
            <ChevronRight size={18} className="text-ink-400" />
          </div>

          <div className="space-y-3">
            {[
              {
                title: '手太阴肺经穴位速记口诀',
                author: '记忆达人张',
                likes: 342,
                content: '手太阴肺十一穴，中府云门天府列，侠白尺泽孔最存，列缺经渠太渊涉，鱼际少商如韭叶...',
              },
              {
                title: '常用穴位定位方法总结',
                author: '针灸学长',
                likes: 256,
                content: '骨度分寸法、体表标志法、手指比量法、简便取穴法，四种定位方法各有优劣，临床中常常...',
              },
            ].map((note, index) => (
              <div key={index} className="bg-white rounded-xl card-shadow p-4">
                <h3 className="font-medium text-ink-800 mb-2">{note.title}</h3>
                <p className="text-sm text-ink-600 leading-relaxed line-clamp-2 mb-3">
                  {note.content}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-ink-500">@{note.author}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-ink-500 flex items-center gap-1">
                      <Heart size={12} />
                      {note.likes}
                    </span>
                    <span className="text-xs text-ink-500 flex items-center gap-1">
                      <MessageCircle size={12} />
                      评论
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 讨论区 */}
      {activeTab === 'discussion' && (
        <div className="px-5">
          {/* 热门话题 */}
          <div className="mb-5">
            <h2 className="text-base font-bold text-ink-800 mb-3 flex items-center gap-2">
              <TrendingUp size={18} className="text-cinnabar-500" />
              热门话题
            </h2>
            <div className="flex flex-wrap gap-2">
              {hotTopics.map((topic, index) => (
                <span
                  key={topic.tag}
                  className="px-3 py-1.5 bg-white rounded-full text-sm card-shadow flex items-center gap-1.5 cursor-pointer"
                >
                  <span className={`text-xs font-bold ${
                    index === 0 ? 'text-amber-500' :
                    index === 1 ? 'text-slate-400' :
                    index === 2 ? 'text-orange-400' : 'text-ink-400'
                  }`}>
                    #{index + 1}
                  </span>
                  <span className="text-ink-700">{topic.tag}</span>
                  <span className="text-xs text-ink-400">{topic.count}</span>
                </span>
              ))}
            </div>
          </div>

          {/* 帖子列表 */}
          <div className="space-y-4">
            {discussions.map((post) => (
              <div key={post.id} className="bg-white rounded-xl card-shadow p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-bamboo-100 flex items-center justify-center text-bamboo-700 font-bold text-sm">
                    {post.avatar}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-ink-800">{post.author}</p>
                    <p className="text-xs text-ink-400">{post.time}</p>
                  </div>
                </div>

                <h3 className="font-medium text-ink-800 mb-2">{post.title}</h3>
                <p className="text-sm text-ink-600 leading-relaxed line-clamp-2 mb-3">
                  {post.content}
                </p>

                <div className="flex flex-wrap gap-2 mb-3">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-cinnabar-50 text-cinnabar-600 px-2 py-0.5 rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-ink-50">
                  <button className="flex items-center gap-1.5 text-ink-500 text-sm">
                    <Heart size={16} />
                    {post.likes}
                  </button>
                  <button className="flex items-center gap-1.5 text-ink-500 text-sm">
                    <MessageCircle size={16} />
                    {post.comments}
                  </button>
                  <button className="flex items-center gap-1.5 text-ink-500 text-sm">
                    <Share2 size={16} />
                    分享
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 发布按钮 */}
      <div className="fixed right-5 bottom-24 z-30">
        <button className="w-14 h-14 bg-gradient-cinnabar rounded-full shadow-lg flex items-center justify-center text-white btn-press">
          <PenLine size={24} />
        </button>
      </div>
    </div>
  )
}
