import React, { useEffect, useState } from 'react'

/**
 * Uses OpenWeatherMap Air Pollution API:
 * GET https://api.openweathermap.org/data/2.5/air_pollution?lat={lat}&lon={lon}&appid={API_KEY}
 *
 * Put your API key into .env as VITE_OWM_API_KEY
 */

export default function AirQualityWidget(){
  const [aq, setAq] = useState(null)
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState(null)

  useEffect(()=>{
    if(!navigator.geolocation) {
      setErr('Geolocation not supported')
      return
    }
    setLoading(true)
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const lat = pos.coords.latitude
      const lon = pos.coords.longitude
      try {
        const key = import.meta.env.VITE_OWM_API_KEY
        if(!key){ setErr('Missing API key (set VITE_OWM_API_KEY)'); setLoading(false); return }
        const url = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${key}`
        const res = await fetch(url)
        if(!res.ok) throw new Error('fetch failed')
        const json = await res.json()
        // sample: json.list[0].main.aqi (1..5) and components PM2.5
        setAq(json)
      } catch(e){
        setErr('Failed to fetch AQ data')
      } finally { setLoading(false) }
    }, (err2) => {
      setErr('Location access denied')
      setLoading(false)
    })
  }, [])

  const mapAqi = (val) => {
    if(!val) return {}
    const label = {1:'Good',2:'Fair',3:'Moderate',4:'Poor',5:'Very Poor'}[val] || 'Unknown'
    return {label, val}
  }

  return (
    <div className="p-3 bg-white/90 dark:bg-gray-900/70 rounded">
      <h4 className="font-medium">Live Air Quality</h4>
      {loading && <div className="text-sm mt-2">Fetching location & AQ data...</div>}
      {err && <div className="text-sm mt-2 text-red-600">{err}</div>}
      {aq && (
        <div className="mt-2">
          <div className="text-sm">AQI: <strong>{aq.list[0].main.aqi} ({mapAqi(aq.list[0].main.aqi).label})</strong></div>
          <div className="text-xs mt-1">PM2.5: {aq.list[0].components.pm2_5} μg/m³</div>
          <div className="text-xs">PM10: {aq.list[0].components.pm10} μg/m³</div>
        </div>
      )}
      <div className="mt-3 text-xs text-gray-600">Data from OpenWeatherMap Air Pollution API. (requires API key)</div>
    </div>
  )
}
