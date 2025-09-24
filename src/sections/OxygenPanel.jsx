import React, { useState } from 'react'

const trees = [
  {label:'Neem', value:10},
  {label:'Peepal', value:15},
  {label:'Tulsi', value:2}
]

export default function OxygenPanel({ profile, updateProfile }){
  const [selected, setSelected] = useState(trees[0].label)

  const addTree = () => {
    const t = trees.find(x=>x.label===selected)
    const newOxy = (profile.oxygenScore || 0) + t.value
    const newPoints = (profile.points || 0) + 5
    updateProfile({ oxygenScore: newOxy, points: newPoints })
    alert(`Added ${t.label} (+${t.value} O₂/day, +5 pts)`)
  }

  return (
    <div>
      <h3 className="font-semibold">Oxygen Score Tracker</h3>
      <div className="mt-3">
        <div className="text-sm">Current Oxygen Score</div>
        <div className="w-full bg-gray-200 h-4 rounded mt-1 overflow-hidden">
          <div style={{width: `${Math.min(100, (profile.oxygenScore||0))}%`}} className="h-4 bg-ecoGreen"></div>
        </div>
        <div className="mt-2 font-bold">{profile.oxygenScore || 0} O₂/day (cumulative)</div>
      </div>

      <div className="mt-4">
        <label className="text-sm">Plant a tree:</label>
        <div className="flex gap-2 mt-2">
          <select value={selected} onChange={e=>setSelected(e.target.value)} className="p-2 rounded">
            {trees.map(t=> <option key={t.label} value={t.label}>{t.label} (+{t.value} O₂/day)</option>)}
          </select>
          <button onClick={addTree} className="px-3 py-2 bg-ecoGreen text-white rounded">Add Tree</button>
        </div>
      </div>
    </div>
  )
}
