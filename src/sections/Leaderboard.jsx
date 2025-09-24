import React from 'react'

const sample = [
  {name:'Aisha', points:220, oxygen:150},
  {name:'Ravi', points:200, oxygen:120},
  {name:'Maya', points:190, oxygen:110},
  {name:'Arjun', points:180, oxygen:100},
  {name:'Zoe', points:160, oxygen:95},
  {name:'Noah', points:150, oxygen:90},
  {name:'Lina', points:140, oxygen:88},
  {name:'Omar', points:130, oxygen:80},
  {name:'Kai', points:120, oxygen:75},
  {name:'Isha', points:110, oxygen:70},
]

export default function Leaderboard({ profile }){
  const list = [ ...sample ]
  if(profile) list.unshift({name:profile.name, points:profile.points || 0, oxygen:profile.oxygenScore || 0})
  list.sort((a,b)=> b.points - a.points)
  const top10 = list.slice(0,10)
  return (
    <div className="bg-white/90 dark:bg-gray-900/70 p-4 rounded">
      <h3 className="font-semibold mb-3">Top 10 Students</h3>
      <ol className="space-y-2">
        {top10.map((s,i)=>(
          <li key={i} className="flex justify-between items-center bg-white/80 dark:bg-gray-800/60 p-2 rounded">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-ecoLight flex items-center justify-center font-bold">{i+1}</div>
              <div>
                <div className="font-medium">{s.name}</div>
                <div className="text-xs opacity-70">O₂: {s.oxygen}</div>
              </div>
            </div>
            <div className="font-bold">{s.points} pts</div>
          </li>
        ))}
      </ol>
    </div>
  )
}
