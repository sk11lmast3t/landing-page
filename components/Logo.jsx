import { useEffect, useState } from 'react'
import VMark from './VMark'

export default function Logo({
  className = '',
  iconSize = 'w-12 h-12',
  textSize = 'text-2xl',
  taglineSize = 'text-[0.5rem]',
  animateMark = false,
}) {
  const [play, setPlay] = useState(false)

  useEffect(() => {
    if (!animateMark) return
    const timer = setTimeout(() => setPlay(true), 80)
    return () => clearTimeout(timer)
  }, [animateMark])

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className={`relative ${iconSize} flex-shrink-0`}>
        <VMark className="w-full h-full" play={animateMark ? play : false} durationMs={800} stroke="#f97316" />
      </div>

      {/* Text Container */}
      <div className="flex flex-col justify-center">
        <div className="flex items-baseline leading-none">
          <span className={`${textSize} font-medium text-orange-accent tracking-tight`}>ventex</span>
          <span className={`${textSize} font-medium text-orange-accent ml-1`}>AI</span>
        </div>
        <span className={`${taglineSize} font-normal text-gray-500 tracking-[0.15em] uppercase leading-none mt-0.5 pl-[1px]`}>
          Shape Reality
        </span>
      </div>

    </div>
  )
}
