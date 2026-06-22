import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import QuickCheckin from './pages/QuickCheckin.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/quick-checkin" element={<QuickCheckin />} />
    </Routes>
  )
}
