import React, { useEffect, useState } from 'react'
import LoginPage from './pages/LoginPage'
import KinderMode from './pages/KinderMode'
import StudentDashboard from './pages/StudentDashboard'
import { loadProfile, saveProfile } from './utils/storage'
import { FaSun, FaMoon } from 'react-icons/fa'
import clsx from 'clsx'

export default function App(){
  const [profile, setProfile] = useState(loadProfile())
  const [theme, setTheme] = useState(() => {
    const sys = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    return sys ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme==='dark')
    document.documentElement.classList.toggle('light', theme==='light')
    document.body.classList.toggle('dark', theme==='dark')
    document.body.classList.toggle('light', theme==='light')
  }, [theme])

  useEffect(() => { if(profile) saveProfile(profile) }, [profile])

  const handleLogin = (p) => setProfile(p)

  const handleLogout = () => {
    setProfile(null)
    localStorage.removeItem('gee_profile')
  }

  return (
    <div className={clsx('min-h-screen p-4', theme === 'dark' ? '' : '')}>
      <header className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-ecoGreen">🌍 Gamified Environmental Education</h1>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-sm">
            <span className="hidden sm:inline">Theme</span>
            <button onClick={() => setTheme(t => t==='dark' ? 'light' : 'dark')} className="p-2 rounded bg-white/80 dark:bg-gray-800/80">
              {theme==='dark' ? <FaSun/> : <FaMoon/>}
            </button>
          </label>
          {profile ? (
            <div className="flex items-center gap-2 bg-white/60 dark:bg-gray-800/60 rounded px-3 py-1">
              <div className="text-sm">
                <div className="font-medium">{profile.name}</div>
                <div className="text-xs opacity-70">{profile.school} • Grade {profile.grade}</div>
              </div>
              <button onClick={handleLogout} className="text-xs text-red-600 px-2 py-1">Logout</button>
            </div>
          ) : null}
        </div>
      </header>

      <main className="max-w-6xl mx-auto">
        {!profile ? (
          <LoginPage onLogin={handleLogin} />
        ) : profile.ageGroup === 'Kindergarten' ? (
          <KinderMode profile={profile} setProfile={setProfile} />
        ) : (
          <StudentDashboard profile={profile} setProfile={setProfile} />
        )}
      </main>
    </div>
  )
}
