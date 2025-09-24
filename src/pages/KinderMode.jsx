import React, { useState, useEffect } from 'react'
import { FaStar } from 'react-icons/fa'

const videos = [
  { id:1, title:"Save Water", thumb:"💧" },
  { id:2, title:"Don't Cut Trees", thumb:"🌳" },
  { id:3, title:"Recycle!", thumb:"♻️" }
]

const quizzes = [
  { id:1, question:"Which one is a tree?", options:["🌳","🏠"], answer:0 },
  { id:2, question:"Which one is water?", options:["🍎","💧"], answer:1 }
]

export default function KinderMode({ profile, setProfile }){
  const [stars, setStars] = useState(profile.stars || 0)
  const [streak, setStreak] = useState(profile.dailyStreak || 0)

  useEffect(()=> {
    // sync to profile
    setProfile({...profile, stars, dailyStreak:streak})
  }, [stars, streak])

  const handleWatch = (v) => {
    setStars(s => s+1)
    setStreak(s => s+1)
    alert(`You watched ${v.title}! +1 star 🌟`)
  }

  const answerQuiz = (q, idx) => {
    if(q.answer === idx){
      setStars(s => s+2)
      setStreak(s => s+1)
      alert('Good job! +2 stars 🌟🌟')
    } else {
      alert('Try again!')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between bg-white/80 dark:bg-gray-900/70 rounded p-4">
        <div>
          <div className="text-lg font-semibold">Kinder Mode</div>
          <div className="text-sm opacity-80">Fun, colorful, animated learning ✨</div>
        </div>
        <div className="text-right">
          <div className="text-sm">Stars</div>
          <div className="flex items-center gap-1">
            <FaStar className="text-yellow-400" />
            <span className="font-bold text-xl">{stars}</span>
          </div>
          <div className="text-xs mt-1">Streak 🔥 {streak}</div>
        </div>
      </div>

      <section className="grid md:grid-cols-2 gap-4">
        <div className="kinder-card p-4">
          <h3 className="font-semibold mb-3">Animated Eco Videos</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {videos.map(v => (
              <div key={v.id} className="p-3 bg-white/90 dark:bg-gray-800/60 rounded text-center">
                <div className="text-4xl">{v.thumb}</div>
                <div className="mt-2 font-medium">{v.title}</div>
                <button onClick={()=>handleWatch(v)} className="mt-2 px-3 py-1 bg-ecoGreen text-white rounded text-sm">Watch</button>
              </div>
            ))}
          </div>
        </div>

        <div className="kinder-card p-4">
          <h3 className="font-semibold mb-3">Simple Picture Quizzes</h3>
          <div className="space-y-3">
            {quizzes.map(q => (
              <div key={q.id} className="p-3 bg-white/90 dark:bg-gray-800/60 rounded">
                <div className="font-medium">{q.question}</div>
                <div className="flex gap-3 mt-2">
                  {q.options.map((opt,i)=>(
                    <button key={i} onClick={()=>answerQuiz(q,i)} className="p-3 bg-ecoLight rounded w-24 text-2xl">{opt}</button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
