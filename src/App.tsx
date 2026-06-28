import { Routes, Route } from 'react-router-dom'
import BottomNav from '@/components/layout/BottomNav'
import Home from '@/pages/Home'
import Acupoint3D from '@/pages/Acupoint3D'
import Study from '@/pages/Study'
import Growth from '@/pages/Growth'
import Community from '@/pages/Community'
import Profile from '@/pages/Profile'

function App() {
  return (
    <div className="h-full bg-rice-50 flex flex-col">
      <main className="flex-1 overflow-y-auto pb-20 hide-scrollbar">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/acupoint-3d" element={<Acupoint3D />} />
          <Route path="/study" element={<Study />} />
          <Route path="/growth" element={<Growth />} />
          <Route path="/community" element={<Community />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  )
}

export default App
