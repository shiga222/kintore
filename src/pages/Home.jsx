import { useState, useCallback } from 'react'
import Calendar from '../components/Calendar.jsx'
import {
  hasCheckedInToday, checkIn, undoToday,
  getMonthRecords, getStreak, todayStr
} from '../storage.js'

export default function Home() {
  const [checked, setChecked] = useState(hasCheckedInToday)
  const [flash, setFlash] = useState(false)

  const now = new Date()
  const [calYear, setCalYear] = useState(now.getFullYear())
  const [calMonth, setCalMonth] = useState(now.getMonth() + 1)
  const [, forceUpdate] = useState(0)

  const monthCount = getMonthRecords(calYear, calMonth).length
  const streak = getStreak()

  const handleCheckin = useCallback(() => {
    if (!checked) {
      checkIn()
      setChecked(true)
      setFlash(true)
      forceUpdate(n => n + 1)
      setTimeout(() => setFlash(false), 1200)
    }
  }, [checked])

  const handleUndo = useCallback(() => {
    undoToday()
    setChecked(false)
    forceUpdate(n => n + 1)
  }, [])

  const handleMonthChange = (delta) => {
    const d = new Date(calYear, calMonth - 1 + delta, 1)
    setCalYear(d.getFullYear())
    setCalMonth(d.getMonth() + 1)
    forceUpdate(n => n + 1)
  }

  const today = new Date()
  const dayNames = ['日', '月', '火', '水', '木', '金', '土']
  const todayLabel = `${today.getMonth() + 1}月${today.getDate()}日（${dayNames[today.getDay()]}）`

  return (
    <div className="app">
      <header className="header">
        <div className="header-icon">🏋️</div>
        <h1 className="header-title">ジム記録</h1>
      </header>

      <main className="main">
        {/* Today's status */}
        <section className={`checkin-card${checked ? ' done' : ''}${flash ? ' flash' : ''}`}>
          <div className="checkin-date">{todayLabel}</div>
          {checked ? (
            <>
              <div className="checkin-status done-text">✓ 今日は行った！</div>
              <button className="undo-btn" onClick={handleUndo}>取り消す</button>
            </>
          ) : (
            <>
              <div className="checkin-status pending-text">まだ記録なし</div>
              <button className="checkin-btn" onClick={handleCheckin}>
                <span className="checkin-btn-icon">＋</span>
                <span>今日ジムに行った</span>
              </button>
            </>
          )}
        </section>

        {/* Stats row */}
        <section className="stats-row">
          <div className="stat-card">
            <div className="stat-num">{monthCount}</div>
            <div className="stat-label">今月{calYear !== now.getFullYear() || calMonth !== now.getMonth() + 1 ? `（${calMonth}月）` : ''}の回数</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">{streak}</div>
            <div className="stat-label">連続記録（日）</div>
          </div>
        </section>

        {/* Calendar */}
        <section className="calendar-section">
          <Calendar
            year={calYear}
            month={calMonth}
            onMonthChange={handleMonthChange}
          />
        </section>

        {/* Quick checkin link hint */}
        <section className="hint-section">
          <p className="hint-text">
            📱 ホーム画面に追加して<br />
            <code>/quick-checkin</code> をブックマーク登録すると<br />
            ワンタップで記録できます
          </p>
        </section>
      </main>
    </div>
  )
}
