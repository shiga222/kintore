import { getMonthRecords, todayStr } from '../storage.js'

export default function Calendar({ year, month, onMonthChange }) {
  const records = new Set(getMonthRecords(year, month))
  const today = todayStr()

  const firstDay = new Date(year, month - 1, 1).getDay()
  const daysInMonth = new Date(year, month, 0).getDate()
  const cells = []

  // Empty cells before first day
  for (let i = 0; i < firstDay; i++) {
    cells.push(null)
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(d)
  }

  const dateStr = (d) =>
    `${year}-${String(month).padStart(2, '0')}-${String(d).padStart(2, '0')}`

  const nowY = new Date().getFullYear()
  const nowM = new Date().getMonth() + 1
  const canGoNext = !(year === nowY && month === nowM)

  return (
    <div className="calendar">
      <div className="cal-nav">
        <button className="cal-arrow" onClick={() => onMonthChange(-1)}>‹</button>
        <span className="cal-title">{year}年{month}月</span>
        <button className="cal-arrow" disabled={!canGoNext} onClick={() => canGoNext && onMonthChange(1)}>›</button>
      </div>
      <div className="cal-grid">
        {['日','月','火','水','木','金','土'].map(d => (
          <div key={d} className="cal-dow">{d}</div>
        ))}
        {cells.map((d, i) => {
          if (!d) return <div key={`e-${i}`} />
          const ds = dateStr(d)
          const isToday = ds === today
          const checked = records.has(ds)
          return (
            <div
              key={ds}
              className={`cal-day${checked ? ' checked' : ''}${isToday ? ' today' : ''}`}
            >
              {checked && <span className="cal-dot" />}
              <span className="cal-num">{d}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
