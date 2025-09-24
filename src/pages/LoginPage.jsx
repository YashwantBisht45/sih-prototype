import React, { useState } from 'react'
import { saveProfile } from '../utils/storage'

export default function LoginPage({ onLogin }){
  const [name, setName] = useState('')
  const [school, setSchool] = useState('')
  const [grade, setGrade] = useState('')
  const [ageGroup, setAgeGroup] = useState('Higher-age')

  const submit = (e) => {
    e.preventDefault()
    const profile = {
      name: name || 'Student',
      school: school || 'My School',
      grade: grade || '1',
      ageGroup,
      points: ageGroup === 'Kindergarten' ? 0 : 0,
      stars: 0,
      dailyStreak: 0,
      oxygenScore: 0,
      ecoCityPoints: 0,
      lastActive: new Date().toISOString()
    }
    saveProfile(profile)
    onLogin(profile)
  }

  return (
    <div className="bg-white/80 dark:bg-gray-900/70 rounded-lg p-6 shadow-md">
      <h2 className="text-xl font-semibold mb-4">Login / Create Profile</h2>
      <form onSubmit={submit} className="grid gap-3">
        <input required value={name} onChange={e=>setName(e.target.value)} placeholder="Name" className="p-2 rounded" />
        <input value={school} onChange={e=>setSchool(e.target.value)} placeholder="School" className="p-2 rounded" />
        <input value={grade} onChange={e=>setGrade(e.target.value)} placeholder="Grade" className="p-2 rounded" />
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2">
            <input type="radio" checked={ageGroup==='Higher-age'} onChange={()=>setAgeGroup('Higher-age')} />
            Higher-age
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" checked={ageGroup==='Kindergarten'} onChange={()=>setAgeGroup('Kindergarten')} />
            Kindergarten
          </label>
        </div>
        <button className="bg-ecoGreen text-white px-4 py-2 rounded">Enter</button>
      </form>
    </div>
  )
}
