import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { checkIn, hasCheckedInToday, getStreak, getMonthRecords } from '../storage.js'

export default function QuickCheckin() {
  const [status, setStatus] = useState('loading') // 'loading' | 'new' | 'already'
  const [streak, setStreak] = useState(0)
  const [monthCount, setMonthCount] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
    const alreadyDone = hasCheckedInToday()
    if (!alreadyDone) {
      checkIn()
    }
    const now = new Date()
    setStreak(getStreak())
    setMonthCount(getMonthRecords(now.getFullYear(), now.getMonth() + 1).length)
    setStatus(alreadyDone ? 'already' : 'new')
  }, [])

  const today = new Date()
  const dayNames = ['日', '月', '火', '水', '木', '金', '土']
  const todayLabel = `${today.getMonth() + 1}月${today.getDate()}日（${dayNames[today.getDay()]}）`

  if (status === 'loading') {
    return (
      <div className="quick-screen loading">
        <div className="quick-spinner" />
      </div>
    )
  }

  return (
    <div className={`quick-screen ${status}`}>
      <div className="quick-inner">
        <div className="quick-icon">{status === 'new' ? '🏋️' : '✅'}</div>

        <h1 className="quick-title">
          {status === 'new'
            ? '今日のジムを\n記録した！'
            : '今日はもう\n記録済み！'}
        </h1>

        <div className="quick-date">{todayLabel}</div>

        <div className="quick-stats">
          <div className="quick-stat">
            <span className="quick-stat-num">{monthCount}</span>
            <span className="quick-stat-label">今月の回数</span>
          </div>
          {streak > 1 && (
            <div className="quick-stat">
              <span className="quick-stat-num">{streak}</span>
              <span className="quick-stat-label">連続記録</span>
            </div>
          )}
        </div>

        {streak >= 3 && status === 'new' && (
          <div className="quick-streak-msg">
            🔥 {streak}日連続！すごい！
          </div>
        )}

        <button className="quick-home-btn" onClick={() => navigate('/')}>
          記録を確認する
        </button>
      </div>
    </div>
  )
}
