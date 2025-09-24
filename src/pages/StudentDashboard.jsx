import React, { useEffect, useState } from 'react'
import Leaderboard from '../sections/Leaderboard'
import OxygenPanel from '../sections/OxygenPanel'
import EcoCity from '../sections/EcoCity'
import Challenges from '../sections/Challenges'
import Forum from '../sections/Forum'
import Complaints from '../sections/Complaints'
import { loadProfile, saveProfile } from '../utils/storage'
import AirQualityWidget from '../sections/AirQualityWidget'

const tabs = ['Home','Leaderboard','Oxygen Score','Eco City','Challenges','Forum','Complaints']

export default function StudentDashboard({ profile, setProfile }){
  const [active, setActive] = useState('Home')
  const [localProfile, setLocalProfile] = useState(profile)

  useEffect(()=> setLocalProfile(profile), [profile])
  useEffect(()=> saveProfile(localProfile), [localProfile])

  const updateProfile = (patch) => {
    const updated = {...localProfile, ...patch}
    setLocalProfile(updated)
    setProfile(updated)
  }

  return (
    <div className="space-y-4">
      <div className="bg-white/90 dark:bg-gray-900/70 rounded p-4 flex items-center justify-between">
        <div>
          <div className="text-lg font-semibold">Welcome, {localProfile.name} 🌿</div>
          <div className="text-sm opacity-80">{localProfile.school} · Grade {localProfile.grade}</div>
        </div>
        <div className="flex gap-6">
          <div>
            <div className="text-xs">Points</div>
            <div className="font-bold text-xl">{localProfile.points || 0}</div>
          </div>
          <div>
            <div className="text-xs">Oxygen Score</div>
            <div className="font-bold text-xl">{localProfile.oxygenScore || 0}</div>
          </div>
          <div>
            <div className="text-xs">Streak 🔥</div>
            <div className="font-bold text-xl">{localProfile.dailyStreak || 0}</div>
          </div>
        </div>
      </div>

      <nav className="flex flex-wrap gap-2">
        {tabs.map(t => (
          <button key={t} onClick={()=>setActive(t)} className={`px-3 py-1 rounded ${active===t ? 'bg-ecoGreen text-white' : 'bg-white/80 dark:bg-gray-800/60'}`}>{t}</button>
        ))}
      </nav>

      <div>
        {active === 'Home' && (
          <div className="grid lg:grid-cols-3 gap-4">
            <div className="col-span-2 bg-white/90 dark:bg-gray-900/70 rounded p-4">
              <h3 className="font-semibold">Quick Actions</h3>
              <div className="grid gap-3 mt-3">
                <button onClick={()=> updateProfile({ points: (localProfile.points||0)+10, dailyStreak: (localProfile.dailyStreak||0)+1 }) } className="px-3 py-2 bg-ecoGreen text-white rounded">Complete an Eco Quiz (+10 pts)</button>
                <button onClick={()=> updateProfile({ points: (localProfile.points||0)+5 }) } className="px-3 py-2 bg-solarYellow rounded">Watch Video (+5 pts)</button>
                <button onClick={()=> alert('Report sent! (mock)')} className="px-3 py-2 bg-white/80 dark:bg-gray-800/60 rounded">Report Pollution Spot</button>
              </div>

              <div className="mt-6">
                <AirQualityWidget />
              </div>
            </div>

            <div className="bg-white/90 dark:bg-gray-900/70 rounded p-4">
              <OxygenPanel profile={localProfile} updateProfile={updateProfile} />
            </div>
          </div>
        )}

        {active === 'Leaderboard' && <Leaderboard profile={localProfile} /> }
        {active === 'Oxygen Score' && <OxygenPanel profile={localProfile} updateProfile={updateProfile} /> }
        {active === 'Eco City' && <EcoCity profile={localProfile} updateProfile={updateProfile} /> }
        {active === 'Challenges' && <Challenges profile={localProfile} updateProfile={updateProfile} /> }
        {active === 'Forum' && <Forum profile={localProfile} /> }
        {active === 'Complaints' && <Complaints profile={localProfile} /> }
      </div>
    </div>
  )
}
