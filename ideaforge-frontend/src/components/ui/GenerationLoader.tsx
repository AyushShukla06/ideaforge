import { useEffect, useState } from 'react'

const messages = [
  'Analyzing your founder profile...',
  'Scanning 10,000+ market patterns...',
  'Identifying your unfair advantages...',
  'Mapping the competitive landscape...',
  'Calculating your Opportunity Score...',
  'Assembling your personalized blueprint...'
]

const sections = [
  'Opportunity Score',
  'Problem Statement',
  'MVP Features',
  'Tech Stack',
  'Competitor Analysis',
  'Validation Roadmap'
]

export default function GenerationLoader() {
  const [msgIndex, setMsgIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [charIdx, setCharIdx] = useState(0)
  const [progress, setProgress] = useState(0)
  const [visibleSections, setVisibleSections] = useState(0)

  useEffect(() => {
    const iv = setInterval(() => setProgress(p => p < 95 ? p + 0.21 : p), 100)
    return () => clearInterval(iv)
  }, [])

  useEffect(() => {
    const msg = messages[msgIndex]
    if (charIdx < msg.length) {
      const t = setTimeout(() => {
        setDisplayed(msg.slice(0, charIdx + 1))
        setCharIdx(c => c + 1)
      }, 30)
      return () => clearTimeout(t)
    } else {
      const t = setTimeout(() => {
        setMsgIndex(i => (i + 1) % messages.length)
        setCharIdx(0)
        setDisplayed('')
      }, 1800)
      return () => clearTimeout(t)
    }
  }, [charIdx, msgIndex])

  useEffect(() => {
    const t = setTimeout(() => {
      const iv = setInterval(() => {
        setVisibleSections(s => s < sections.length ? s + 1 : s)
      }, 800)
      return () => clearInterval(iv)
    }, 12000)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#060D0F]">
      <div className="relative mb-8 flex items-center justify-center">
        <div className="absolute w-16 h-16 rounded-full border border-emerald-500/30 animate-ping" />
        <div className="absolute w-16 h-16 rounded-full border border-emerald-500/20 animate-ping" style={{ animationDelay: '0.75s' }} />
        <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/40 flex items-center justify-center z-10">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <path d="M14 3L25 8.5V19.5L14 25L3 19.5V8.5Z" stroke="#10B981" strokeWidth="1.5" fill="none"/>
            <circle cx="14" cy="14" r="3.5" fill="#10B981" className="animate-pulse"/>
          </svg>
        </div>
      </div>

      <div className="w-64 h-0.5 bg-slate-800 rounded-full overflow-hidden mb-5">
        <div
          className="h-full rounded-full transition-all duration-100"
          style={{ width: `${progress}%`, background: 'linear-gradient(90deg, #10B981, #2DD4BF)' }}
        />
      </div>

      <div className="h-5 mb-8">
        <p className="text-sm font-mono text-emerald-400">
          {displayed}<span className="animate-pulse">|</span>
        </p>
      </div>

      {visibleSections > 0 && (
        <div className="w-64">
          <p className="text-xs font-mono text-slate-600 uppercase tracking-widest mb-3">
            Building your blueprint:
          </p>
          <div className="space-y-2.5">
            {sections.slice(0, visibleSections).map((s) => (
              <div key={s} className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                <span className="text-xs text-slate-400 w-36">{s}</span>
                <div className="flex-1 h-0.5 bg-slate-800 rounded overflow-hidden">
                  <div className="h-full bg-emerald-500/40 rounded animate-pulse" style={{ width: '70%' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <p className="absolute bottom-8 text-xs font-mono text-slate-700">
        This usually takes 30–60 seconds
      </p>
    </div>
  )
}
