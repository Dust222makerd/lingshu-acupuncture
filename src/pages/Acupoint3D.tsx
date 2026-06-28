import { useState, useRef, Suspense, useEffect } from 'react'
import { Canvas, useFrame, ThreeEvent } from '@react-three/fiber'
import { OrbitControls, Sphere, Line, Html } from '@react-three/drei'
import * as THREE from 'three'
import { ChevronLeft, X, Heart, BookOpen, Info, Play, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAcupointStore } from '@/store/useAcupointStore'
import { useUserStore } from '@/store/useUserStore'

function HumanBody() {
  const bodyRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (bodyRef.current) {
    }
  })

  return (
    <group ref={bodyRef}>
      {/* 头部 */}
      <Sphere args={[0.22, 32, 32]} position={[0, 2.05, 0]}>
        <meshStandardMaterial
          color="#f5d0c5"
          transparent
          opacity={0.7}
          roughness={0.8}
        />
      </Sphere>
      {/* 颈部 */}
      <mesh position={[0, 1.85, 0]}>
        <cylinderGeometry args={[0.08, 0.09, 0.15, 16]} />
        <meshStandardMaterial color="#f5d0c5" transparent opacity={0.7} />
      </mesh>
      {/* 躯干 */}
      <mesh position={[0, 1.3, 0]}>
        <capsuleGeometry args={[0.28, 0.8, 8, 16]} />
        <meshStandardMaterial color="#f5d0c5" transparent opacity={0.6} roughness={0.9} />
      </mesh>
      {/* 左臂 */}
      <mesh position={[-0.5, 1.45, 0]} rotation={[0, 0, 0.2]}>
        <capsuleGeometry args={[0.07, 0.8, 8, 16]} />
        <meshStandardMaterial color="#f5d0c5" transparent opacity={0.6} />
      </mesh>
      {/* 右臂 */}
      <mesh position={[0.5, 1.45, 0]} rotation={[0, 0, -0.2]}>
        <capsuleGeometry args={[0.07, 0.8, 8, 16]} />
        <meshStandardMaterial color="#f5d0c5" transparent opacity={0.6} />
      </mesh>
      {/* 左前臂 */}
      <mesh position={[-0.58, 0.9, 0]} rotation={[0, 0, 0.15]}>
        <capsuleGeometry args={[0.06, 0.7, 8, 16]} />
        <meshStandardMaterial color="#f5d0c5" transparent opacity={0.6} />
      </mesh>
      {/* 右前臂 */}
      <mesh position={[0.58, 0.9, 0]} rotation={[0, 0, -0.15]}>
        <capsuleGeometry args={[0.06, 0.7, 8, 16]} />
        <meshStandardMaterial color="#f5d0c5" transparent opacity={0.6} />
      </mesh>
      {/* 左手 */}
      <Sphere args={[0.08, 16, 16]} position={[-0.42, 0.45, 0]}>
        <meshStandardMaterial color="#f5d0c5" transparent opacity={0.6} />
      </Sphere>
      {/* 右手 */}
      <Sphere args={[0.08, 16, 16]} position={[0.42, 0.45, 0]}>
        <meshStandardMaterial color="#f5d0c5" transparent opacity={0.6} />
      </Sphere>
      {/* 左腿 */}
      <mesh position={[-0.15, 0.3, 0]} rotation={[0, 0, 0.05]}>
        <capsuleGeometry args={[0.1, 0.9, 8, 16]} />
        <meshStandardMaterial color="#f5d0c5" transparent opacity={0.6} />
      </mesh>
      {/* 右腿 */}
      <mesh position={[0.15, 0.3, 0]} rotation={[0, 0, -0.05]}>
        <capsuleGeometry args={[0.1, 0.9, 8, 16]} />
        <meshStandardMaterial color="#f5d0c5" transparent opacity={0.6} />
      </mesh>
      {/* 左小腿 */}
      <mesh position={[-0.15, -0.6, 0]} rotation={[0, 0, 0]}>
        <capsuleGeometry args={[0.08, 0.7, 8, 16]} />
        <meshStandardMaterial color="#f5d0c5" transparent opacity={0.6} />
      </mesh>
      {/* 右小腿 */}
      <mesh position={[0.15, -0.6, 0]} rotation={[0, 0, 0]}>
        <capsuleGeometry args={[0.08, 0.7, 8, 16]} />
        <meshStandardMaterial color="#f5d0c5" transparent opacity={0.6} />
      </mesh>
      {/* 左脚 */}
      <mesh position={[-0.15, -0.95, 0.05]} rotation={[0.2, 0, 0]}>
        <boxGeometry args={[0.12, 0.06, 0.22]} />
        <meshStandardMaterial color="#f5d0c5" transparent opacity={0.6} />
      </mesh>
      {/* 右脚 */}
      <mesh position={[0.15, -0.95, 0.05]} rotation={[0.2, 0, 0]}>
        <boxGeometry args={[0.12, 0.06, 0.22]} />
        <meshStandardMaterial color="#f5d0c5" transparent opacity={0.6} />
      </mesh>
    </group>
  )
}

function MeridianLines() {
  const { meridians, selectedMeridianId } = useAcupointStore()

  const visibleMeridians = selectedMeridianId
    ? meridians.filter((m) => m.id === selectedMeridianId)
    : meridians.filter((m) => m.path.length > 0)

  return (
    <group>
      {visibleMeridians.map((meridian) => (
        <group key={meridian.id}>
          {meridian.path.length > 1 && (
            <Line
              points={meridian.path.map((p) => [p.x, p.y, p.z] as [number, number, number])}
              color={meridian.color}
              lineWidth={3}
              transparent
              opacity={0.9}
            />
          )}
        </group>
      ))}
    </group>
  )
}

function AcupointMarkers({ onSelect }: { onSelect: (id: string) => void }) {
  const { acupoints, selectedMeridianId, selectedAcupointId } = useAcupointStore()
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const visibleAcupoints = selectedMeridianId
    ? acupoints.filter((ap) => ap.meridianId === selectedMeridianId)
    : acupoints

  return (
    <group>
      {visibleAcupoints.map((ap) => {
        const isSelected = selectedAcupointId === ap.id
        const isHovered = hoveredId === ap.id
        const scale = isSelected ? 1.5 : isHovered ? 1.3 : 1

        return (
          <group key={ap.id} position={[ap.position.x, ap.position.y, ap.position.z]}>
            <Sphere
              args={[0.035 * scale, 16, 16]}
              onClick={(e: ThreeEvent<MouseEvent>) => {
                e.stopPropagation()
                onSelect(ap.id)
              }}
              onPointerOver={(e: ThreeEvent<PointerEvent>) => {
                e.stopPropagation()
                setHoveredId(ap.id)
                document.body.style.cursor = 'pointer'
              }}
              onPointerOut={() => {
                setHoveredId(null)
                document.body.style.cursor = 'default'
              }}
            >
              <meshStandardMaterial
                color={isSelected || isHovered ? '#C41E3A' : '#C41E3A'}
                emissive={isSelected || isHovered ? '#C41E3A' : '#ff6b6b'}
                emissiveIntensity={isSelected ? 1 : 0.5}
                transparent
                opacity={0.95}
              />
            </Sphere>
            {(isSelected || isHovered) && (
              <Html position={[0, 0.06, 0]} center distanceFactor={8}>
                <div className="bg-white/95 backdrop-blur-sm px-2 py-1 rounded-lg shadow-lg text-xs font-medium whitespace-nowrap border border-ink-100">
                  <span className="text-cinnabar-600 font-bold">{ap.name}</span>
                  <span className="text-ink-400 ml-1">{ap.code}</span>
                </div>
              </Html>
            )}
          </group>
        )
      })}
    </group>
  )
}

function Scene({ onSelectAcupoint }: { onSelectAcupoint: (id: string) => void }) {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} color="#fff5e6" />
      <directionalLight position={[-3, 2, -3]} intensity={0.4} color="#e6f0ff" />
      <pointLight position={[0, 1, 2]} intensity={0.5} color="#ffeedd" />

      <Suspense fallback={null}>
        <HumanBody />
        <MeridianLines />
        <AcupointMarkers onSelect={onSelectAcupoint} />
      </Suspense>

      <OrbitControls
        enablePan={false}
        minDistance={2}
        maxDistance={6}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI * 5 / 6}
      />
    </>
  )
}

function AcupointDetailDrawer() {
  const navigate = useNavigate()
  const { selectedAcupointId, getAcupointById, getMeridianById, setSelectedAcupoint } = useAcupointStore()
  const { favorites, toggleFavorite } = useUserStore()
  const [activeTab, setActiveTab] = useState<'location' | 'indications' | 'compatibility'>('location')

  const acupoint = selectedAcupointId ? getAcupointById(selectedAcupointId) : null
  const meridian = acupoint ? getMeridianById(acupoint.meridianId) : null
  const isFavorite = acupoint ? favorites.includes(acupoint.id) : false

  if (!acupoint) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 animate-slide-up">
      <div className="bg-white rounded-t-3xl shadow-2xl max-w-lg mx-auto">
        {/* 拖拽条 */}
        <div className="flex justify-center pt-3 pb-2">
          <div className="w-10 h-1 bg-ink-200 rounded-full" />
        </div>

        {/* 头部 */}
        <div className="px-5 pb-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-bold text-2xl font-song"
                style={{ backgroundColor: meridian?.color || '#C41E3A' }}
              >
                {acupoint.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-xl font-bold font-song text-ink-800">{acupoint.name}</h2>
                <p className="text-sm text-ink-500">{acupoint.pinyin} · {acupoint.code}</p>
                <span
                  className="inline-block mt-1 text-xs px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: `${meridian?.color}15`, color: meridian?.color }}
                >
                  {acupoint.meridianName}
                </span>
              </div>
            </div>
            <button
              onClick={() => acupoint && toggleFavorite(acupoint.id)}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                isFavorite ? 'bg-cinnabar-50 text-cinnabar-500' : 'bg-ink-50 text-ink-400'
              }`}
            >
              <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
            </button>
          </div>

          {acupoint.category && (
            <div className="mt-3 flex flex-wrap gap-2">
              {acupoint.category.split('；').map((cat, i) => (
                <span key={i} className="text-xs bg-amber-50 text-amber-700 px-2 py-1 rounded-md">
                  {cat}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Tab切换 */}
        <div className="flex border-b border-ink-100 px-5">
          {[
            { key: 'location', label: '定位' },
            { key: 'indications', label: '主治' },
            { key: 'compatibility', label: '配伍' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as typeof activeTab)}
              className={`px-4 py-3 text-sm font-medium relative ${
                activeTab === tab.key
                  ? 'text-cinnabar-600'
                  : 'text-ink-500 hover:text-ink-700'
              }`}
            >
              {tab.label}
              {activeTab === tab.key && (
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-cinnabar-500 rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* 内容区 */}
        <div className="p-5 max-h-52 overflow-y-auto">
          {activeTab === 'location' && (
            <div>
              <div className="flex items-start gap-2">
                <Info size={16} className="text-cinnabar-500 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-ink-700 leading-relaxed">{acupoint.location}</p>
              </div>
              <div className="mt-4 p-3 bg-rice-100 rounded-xl">
                <p className="text-xs text-ink-500 mb-1">操作注意</p>
                <p className="text-sm text-ink-700">{acupoint.operation}</p>
              </div>
            </div>
          )}

          {activeTab === 'indications' && (
            <div className="flex flex-wrap gap-2">
              {acupoint.indications.map((ind, i) => (
                <span
                  key={i}
                  className="text-sm bg-bamboo-50 text-bamboo-700 px-3 py-1.5 rounded-full"
                >
                  {ind}
                </span>
              ))}
            </div>
          )}

          {activeTab === 'compatibility' && (
            <div className="space-y-3">
              {acupoint.compatibility.map((comp, i) => (
                <div key={i} className="p-3 bg-ink-50 rounded-xl">
                  <p className="text-sm text-ink-700">{comp}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 底部操作 */}
        <div className="p-5 pt-0 flex gap-3 safe-bottom">
          <button
            onClick={() => setSelectedAcupoint(null)}
            className="flex-1 py-3 bg-ink-50 text-ink-600 rounded-xl font-medium text-sm btn-press"
          >
            关闭
          </button>
          <button
            onClick={() => {
              setSelectedAcupoint(null)
              navigate('/study')
            }}
            className="flex-1 py-3 bg-gradient-cinnabar text-white rounded-xl font-medium text-sm btn-press flex items-center justify-center gap-1"
          >
            <BookOpen size={16} />
            开始学习
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Acupoint3D() {
  const navigate = useNavigate()
  const { meridians, selectedMeridianId, setSelectedMeridian, setSelectedAcupoint, selectedAcupointId } = useAcupointStore()
  const [viewMode, setViewMode] = useState<'front' | 'back' | 'side'>('front')
  const [showMeridianList, setShowMeridianList] = useState(false)

  const handleSelectAcupoint = (id: string) => {
    setSelectedAcupoint(id)
  }

  const activeMeridian = selectedMeridianId
    ? meridians.find((m) => m.id === selectedMeridianId)
    : null

  return (
    <div className="h-full flex flex-col bg-rice-50 relative">
      {/* 顶部导航 */}
      <div className="absolute top-0 left-0 right-0 z-20 p-4 flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md"
        >
          <ChevronLeft size={20} className="text-ink-700" />
        </button>
        <div className="bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-md">
          <p className="text-sm font-medium text-ink-700">
            {activeMeridian ? activeMeridian.name : '全部经络'}
          </p>
        </div>
        <button
          onClick={() => setShowMeridianList(!showMeridianList)}
          className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md"
        >
          <RotateCcw size={18} className="text-ink-700" />
        </button>
      </div>

      {/* 3D画布 */}
      <div className="flex-1 relative">
        <Canvas
          camera={{ position: [0, 0.5, 4], fov: 45 }}
          style={{ background: 'linear-gradient(180deg, #FDFBF7 0%, #f0ebe0 100%)' }}
        >
          <Scene onSelectAcupoint={handleSelectAcupoint} />
        </Canvas>

        {/* 缩放控制 */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2">
          <button className="w-9 h-9 bg-white/90 backdrop-blur-sm rounded-xl shadow-md flex items-center justify-center">
            <ZoomIn size={18} className="text-ink-600" />
          </button>
          <button className="w-9 h-9 bg-white/90 backdrop-blur-sm rounded-xl shadow-md flex items-center justify-center">
            <ZoomOut size={18} className="text-ink-600" />
          </button>
        </div>

        {/* 视角切换 */}
        <div className="absolute left-4 bottom-32 flex gap-2">
          {[
            { key: 'front', label: '正面' },
            { key: 'side', label: '侧面' },
            { key: 'back', label: '背面' },
          ].map((view) => (
            <button
              key={view.key}
              onClick={() => setViewMode(view.key as typeof viewMode)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                viewMode === view.key
                  ? 'bg-cinnabar-500 text-white shadow-md'
                  : 'bg-white/90 text-ink-600 backdrop-blur-sm'
              }`}
            >
              {view.label}
            </button>
          ))}
        </div>
      </div>

      {/* 经络选择器 */}
      <div className="bg-white border-t border-ink-100 px-4 py-3">
        <p className="text-xs text-ink-500 mb-2 px-1">选择经络</p>
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
          <button
            onClick={() => setSelectedMeridian(null)}
            className={`flex-shrink-0 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              !selectedMeridianId
                ? 'bg-cinnabar-500 text-white'
                : 'bg-ink-50 text-ink-600'
            }`}
          >
            全部
          </button>
          {meridians.filter((m) => m.acupoints.length > 0).map((m) => (
            <button
              key={m.id}
              onClick={() => setSelectedMeridian(m.id)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-full text-sm font-medium transition-colors flex items-center gap-1.5 ${
                selectedMeridianId === m.id
                  ? 'text-white'
                  : 'bg-ink-50 text-ink-600'
              }`}
              style={selectedMeridianId === m.id ? { backgroundColor: m.color } : {}}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: selectedMeridianId === m.id ? 'white' : m.color }}
              />
              {m.name.replace('手太阴', '').replace('手阳明', '')}
            </button>
          ))}
        </div>
      </div>

      {/* 穴位详情抽屉 */}
      {selectedAcupointId && <AcupointDetailDrawer />}

      {/* 经络列表弹窗 */}
      {showMeridianList && (
        <div
          className="fixed inset-0 bg-black/30 z-50 flex items-end"
          onClick={() => setShowMeridianList(false)}
        >
          <div
            className="w-full bg-white rounded-t-3xl max-h-[70vh] overflow-hidden animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-ink-100 flex items-center justify-between">
              <h3 className="font-bold text-ink-800">十四经脉</h3>
              <button
                onClick={() => setShowMeridianList(false)}
                className="w-8 h-8 bg-ink-50 rounded-full flex items-center justify-center"
              >
                <X size={16} className="text-ink-500" />
              </button>
            </div>
            <div className="p-4 overflow-y-auto max-h-[60vh] space-y-2">
              {meridians.map((m) => (
                <button
                  key={m.id}
                  onClick={() => {
                    setSelectedMeridian(m.id)
                    setShowMeridianList(false)
                  }}
                  className={`w-full p-4 rounded-xl flex items-center gap-3 transition-colors ${
                    selectedMeridianId === m.id
                      ? 'bg-ink-50'
                      : 'hover:bg-ink-50'
                  }`}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold"
                    style={{ backgroundColor: m.color }}
                  >
                    {m.code}
                  </div>
                  <div className="text-left flex-1">
                    <p className="font-medium text-ink-800">{m.name}</p>
                    <p className="text-xs text-ink-500">{m.acupoints.length}个穴位</p>
                  </div>
                  <ChevronLeft size={18} className="text-ink-400 rotate-180" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
