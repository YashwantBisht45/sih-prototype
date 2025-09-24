import React, { useState } from 'react'

const mock = [
  {id:1, q:'How can I save water at home?', replies:['Turn off tap while brushing','Collect rainwater']},
  {id:2, q:'Which trees give lots of oxygen?', replies:['Peepal, Neem are good']},
]

export default function Forum({ profile }){
  const [threads, setThreads] = useState(mock)
  const [text, setText] = useState('')

  const post = () => {
    if(!text.trim()) return
    const t = { id:Date.now(), q:text, replies:['Thanks for asking! (sample reply)'] }
    setThreads([t, ...threads])
    setText('')
  }

  return (
    <div className="bg-white/90 dark:bg-gray-900/70 p-4 rounded">
      <h3 className="font-semibold mb-3">Q&A Forum</h3>
      <div className="mb-3">
        <input value={text} onChange={e=>setText(e.target.value)} placeholder="Ask a question..." className="p-2 rounded w-full" />
        <div className="mt-2 flex justify-end">
          <button onClick={post} className="px-3 py-1 bg-ecoGreen text-white rounded">Post</button>
        </div>
      </div>

      <div className="space-y-3">
        {threads.map(t=>(
          <div key={t.id} className="p-3 bg-white/80 dark:bg-gray-800/60 rounded">
            <div className="font-medium">{t.q}</div>
            <div className="text-xs mt-2 opacity-80">Replies:</div>
            <ul className="list-disc ml-4 text-sm">
              {t.replies.map((r,i)=>(<li key={i}>{r}</li>))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
