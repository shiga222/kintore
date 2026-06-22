const STORAGE_KEY = 'gym-records'

export function getRecords() {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

export function saveRecords(records) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records))
}

export function todayStr() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function hasCheckedInToday() {
  return getRecords().includes(todayStr())
}

export function checkIn() {
  const today = todayStr()
  const records = getRecords()
  if (!records.includes(today)) {
    records.push(today)
    saveRecords(records)
    return true
  }
  return false
}

export function undoToday() {
  const today = todayStr()
  const records = getRecords().filter(d => d !== today)
  saveRecords(records)
}

export function getMonthRecords(year, month) {
  const prefix = `${year}-${String(month).padStart(2, '0')}-`
  return getRecords().filter(d => d.startsWith(prefix))
}

export function getStreak() {
  const records = new Set(getRecords())
  let streak = 0
  const d = new Date()
  // If today isn't checked in yet, start counting from yesterday
  const today = todayStr()
  if (!records.has(today)) {
    d.setDate(d.getDate() - 1)
  }
  while (true) {
    const s = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    if (records.has(s)) {
      streak++
      d.setDate(d.getDate() - 1)
    } else {
      break
    }
  }
  return streak
}
