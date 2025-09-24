import React, { useState } from 'react'

export default function Complaints(){
  const [type, setType] = useState('Littering')
  const [location, setLocation] = useState('')
  const [photo, setPhoto] = useState(null)

  const submit = (e) => {
    e.preventDefault()
    // Dummy upload: just show data
    alert(`Complaint submitted:\nType: ${type}\nLocation: ${location}\nPhoto: ${photo ? photo.name : 'none'}`)
    setType('Littering'); setLocation(''); setPhoto(null)
  }

  return (
    <div className="bg-white/90 dark:bg-gray-900/70 p-4 rounded">
      <h3 className="font-semibold mb-3">Complaints</h3>
      <form onSubmit={submit} className="space-y-2">
        <select value={type} onChange={e=>setType(e.target.value)} className="p-2 rounded w-full">
          <option>Littering</option>
          <option>Noise</option>
          <option>Illegal Dump</option>
          <option>Other</option>
        </select>
        <input value={location} onChange={e=>setLocation(e.target.value)} placeholder="Location" className="p-2 rounded w-full" />
        <input type="file" onChange={e=>setPhoto(e.target.files[0])} />
        <div className="flex justify-end">
          <button type="submit" className="px-3 py-1 bg-ecoGreen text-white rounded">Submit</button>
        </div>
      </form>
    </div>
  )
}
