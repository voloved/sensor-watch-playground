'use client'

import { useState } from 'react'

const videoId = 'b0hmz844beU'

const chapters = [
  { title: 'Introduction', time: '0:00' },
  { title: 'Navigation', time: '0:29' },
  { title: 'Clock Face', time: '2:00' },
  { title: 'Stopwatch', time: '3:41' },
  { title: 'Countdown', time: '4:30' },
  { title: 'Step Counter', time: '6:00' },
  { title: 'Alarm Clock', time: '7:00' },
  { title: 'Sunrise Face', time: '9:00' },
  { title: 'Tally Face', time: '10:54' },
  { title: 'Probability Face', time: '11:38' },
  { title: 'Moon Phase', time: '12:17' },
  { title: 'Blackjack', time: '12:50' },
  { title: 'Endless Runner', time: '14:37' },
  { title: 'Ping Face', time: '15:48' },
  { title: 'Wordle', time: '16:10' },
  { title: 'Hi-Lo Game', time: '18:36' },
  { title: 'Lunar Lander', time: '19:21' },
  { title: 'Simon', time: '20:14' },
  { title: 'Tarot Cards', time: '21:14' },
  { title: 'Settings', time: '21:57' },
  { title: 'Set Time', time: '27:42' },
  { title: 'Battery Voltage', time: '29:25' },
  { title: 'Temperature Face', time: '29:46' },
  { title: 'Light Meter', time: '30:24' },
  { title: 'Conclusion', time: '30:47' },
]

function timeToSeconds(time: string) {
  const [minutes, seconds] = time.split(':').map(Number)
  return minutes * 60 + seconds
}

export default function GuideVideo() {
  const [activeChapter, setActiveChapter] = useState(0)
  const [playbackRequest, setPlaybackRequest] = useState(0)
  const chapter = chapters[activeChapter]
  const videoUrl = `https://www.youtube-nocookie.com/embed/${videoId}?start=${timeToSeconds(chapter.time)}${playbackRequest > 0 ? '&autoplay=1' : ''}`

  return (
    <>
      <div className="overflow-hidden rounded-2xl bg-[#e9e5d9] shadow-sm">
        <iframe
          key={`${videoUrl}-${playbackRequest}`}
          className="aspect-video w-full"
          src={videoUrl}
          title={`Jolt installation and watch guide: ${chapter.title}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>

      <nav aria-label="Video chapters" className="mt-6">
        <p className="mb-3 text-sm font-semibold text-[#69776e]">
          Jump to a chapter <span aria-hidden="true">·</span> Now selected: {chapter.title}
        </p>
        <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {chapters.map(({ title, time }, index) => (
            <li key={title}>
              <button
                type="button"
                aria-pressed={activeChapter === index}
                onClick={() => {
                  setActiveChapter(index)
                  setPlaybackRequest((request) => request + 1)
                }}
                className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-xl px-4 py-2 text-left transition-colors ${
                  activeChapter === index
                    ? 'bg-[#152b25] text-white'
                    : 'bg-white/70 text-[#152b25] hover:bg-[#e9e5d9]'
                }`}
              >
                <span className="font-semibold">{title}</span>
                <span className="shrink-0 text-sm tabular-nums">{time}</span>
              </button>
            </li>
          ))}
        </ol>
      </nav>
    </>
  )
}
