import React from 'react'

const list = [
  {id:1, title:'Answer 1 eco quiz', reward:10},
  {id:2, title:'Report pollution spot', reward:15},
  {id:3, title:'Watch eco video', reward:5},
]

export default function Challenges({ profile, updateProfile }){
  const complete = (c) => {
    const pts = (profile.points||0) + c.reward
    const streak = (profile.dailyStreak || 0) + 1
    updateProfile({ points: pts, dailyStreak: streak })
    alert(`Completed: ${c.title}. +${c.reward} pts`)
  }

  return (
    <div className="bg-white/90 dark:bg-gray-900/70 p-4 rounded">
      <h3 className="font-semibold mb-3">Daily Challenges</h3>
      <ul className="space-y-2">
        {list.map(c=>(
          <li key={c.id} className="flex justify-between items-center p-2 bg-white/80 dark:bg-gray-800/60 rounded">
            <div>
              <div className="font-medium">{c.title}</div>
              <div className="text-xs opacity-70">Reward: {c.reward} pts</div>
            </div>
            <button onClick={()=>complete(c)} className="px-3 py-1 bg-ecoGreen text-white rounded">Complete</button>
          </li>
        ))}
      </ul>
      <div className="mt-4">Streak: 🔥 {profile.dailyStreak || 0}</div>
    </div>
  )
}
