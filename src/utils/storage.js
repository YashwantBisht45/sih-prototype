export const loadProfile = () => {
  try {
    const raw = localStorage.getItem('gee_profile')
    return raw ? JSON.parse(raw) : null
  } catch (e) {
    return null
  }
}

export const saveProfile = (profile) => {
  localStorage.setItem('gee_profile', JSON.stringify(profile))
}

export const loadCity = () => {
  try {
    const raw = localStorage.getItem('gee_city')
    return raw ? JSON.parse(raw) : { grid: Array(4).fill(0).map(()=>Array(6).fill(null)), unlocked: ['Park'] }
  } catch(e) {
    return { grid: Array(4).fill(0).map(()=>Array(6).fill(null)), unlocked: ['Park'] }
  }
}

export const saveCity = (city) => {
  localStorage.setItem('gee_city', JSON.stringify(city))
}
