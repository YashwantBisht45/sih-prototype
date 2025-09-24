import React, { useEffect, useState } from 'react'
import { loadCity, saveCity } from '../utils/storage'

const structures = [
  {key:'Park', cost:10, label:'Park', color:'#8dd3c7'},
  {key:'Solar Plant', cost:50, label:'Solar Plant', color:'#ffd166'},
  {key:'Recycling Unit', cost:30, label:'Recycling', color:'#a6cee3'},
  {key:'Water Tank', cost:20, label:'Water Tank', color:'#74c0fc'},
  {key:'EV Station', cost:40, label:'EV Station', color:'#b291ff'}
]

export default function EcoCity({ profile, updateProfile }){
  const [city, setCity] = useState(()=> loadCity())
  const [selectedStructure, setSelectedStructure] = useState(structures[0].key)
  const [message, setMessage] = useState(null)

  useEffect(()=> saveCity(city), [city])

  useEffect(()=> {
    // Unlock more structures based on points
    const unlocked = ['Park']
    if((profile.points||0) >= 20) unlocked.push('Water Tank')
    if((profile.points||0) >= 30) unlocked.push('Recycling Unit')
    if((profile.points||0) >= 40) unlocked.push('EV Station')
    if((profile.points||0) >= 50) unlocked.push('Solar Plant')
    setCity(c => ({...c, unlocked}))
  }, [profile.points])

  const buyStructure = (key) => {
    const s = structures.find(x=>x.key===key)
    if((profile.points||0) < s.cost){ alert('Not enough points') ; return }
    // spend points
    updateProfile({ points: (profile.points||0) - s.cost })
    setMessage(`You unlocked ${s.label}!`)
    setTimeout(()=> setMessage(null), 3000)
  }

  // Drag & drop handlers
  const onDrop = (r,c) => (e) => {
    const key = e.dataTransfer.getData('structure')
    if(!key) return
    setCity(ct => {
      const g = ct.grid.map(row => row.slice())
      g[r][c] = key
      return {...ct, grid:g}
    })
  }
  const onDragStart = (key) => (e) => {
    e.dataTransfer.setData('structure', key)
  }

  const clearCell = (r,c) => {
    setCity(ct => {
      const g = ct.grid.map(row => row.slice())
      g[r][c] = null
      return {...ct, grid:g}
    })
  }

  return (
    <div className="bg-white/90 dark:bg-gray-900/70 p-4 rounded space-y-4">
      <h3 className="font-semibold">Eco City Builder</h3>

      <div className="flex gap-4 flex-wrap">
        <div className="w-full md:w-1/3 p-3 bg-white/80 dark:bg-gray-800/60 rounded">
          <div className="font-medium">Available Structures (drag one):</div>
          <div className="mt-2 space-y-2">
            {structures.filter(s => city.unlocked.includes(s.key)).map(s => (
              <div key={s.key} draggable onDragStart={onDragStart(s.key)} style={{background:s.color}} className="p-2 rounded cursor-grab flex justify-between">
                <div>{s.label}</div>
                <div className="text-sm">{s.cost} pts</div>
              </div>
            ))}
          </div>

          <div className="mt-4">
            <div className="font-medium">Buy & Unlock</div>
            <div className="mt-2 space-y-2">
              {structures.map(s => (
                <div key={s.key} className="flex items-center justify-between">
                  <div>{s.label}</div>
                  <div className="flex items-center gap-2">
                    <div className="text-sm">{s.cost} pts</div>
                    <button onClick={()=>buyStructure(s.key)} className="px-2 py-1 bg-ecoGreen text-white rounded text-sm">Unlock</button>
                  </div>
                </div>
              ))}
            </div>
            {message && <div className="mt-2 text-sm text-green-700">{message}</div>}
          </div>
        </div>

        <div className="flex-1 p-3 bg-white/80 dark:bg-gray-800/60 rounded">
          <div className="font-medium mb-2">Your City (drag structures into grid)</div>
          <div className="grid grid-rows-4 gap-2">
            {city.grid.map((row, r) => (
              <div key={r} className="grid grid-cols-6 gap-2">
                {row.map((cell, c) => (
                  <div key={c}
                    onDragOver={(e)=> e.preventDefault()}
                    onDrop={onDrop(r,c)}
                    className="h-20 border rounded relative flex items-center justify-center"
                  >
                    {cell ? (
                      <>
                        <div className="p-2 rounded text-sm" style={{background: structures.find(s=>s.key===cell).color}}>
                          {structures.find(s=>s.key===cell).label}
                        </div>
                        <button onClick={()=>clearCell(r,c)} className="absolute top-1 right-1 text-xs bg-white/70 rounded px-1">x</button>
                      </>
                    ) : (
                      <div className="text-xs opacity-60">Drop here</div>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
