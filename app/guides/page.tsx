import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Guides — Jolt Watch',
  description: 'Installation and watch face guides for the Jolt watch.',
}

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

function VideoEmbed({ title, start = 0, end }: { title: string; start?: number; end?: number }) {
  const params = new URLSearchParams({ start: String(start) })
  if (end !== undefined) params.set('end', String(end))

  return (
    <iframe
      className="aspect-video w-full"
      src={`https://www.youtube-nocookie.com/embed/${videoId}?${params}`}
      title={title}
      loading="lazy"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    />
  )
}

export default function GuidesPage() {
  return (
    <main className="min-h-screen bg-[#f3f0e8] text-[#152b25]">
      <header className="border-b border-[#152b25]/10">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
          <a className="text-lg font-black tracking-[0.18em]" href="../">JOLT<span className="text-[#d96943]">.</span></a>
          <div className="flex items-center gap-4">
            <a className="text-sm font-semibold underline decoration-[#d96943] decoration-2 underline-offset-4 hover:text-[#bd5634]" href="../">
              Back to the project
            </a>
            <a className="text-sm font-semibold underline decoration-[#d96943] decoration-2 underline-offset-4 hover:text-[#bd5634]" href="../blog/">
              Blog
            </a>
          </div>
        </nav>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#bd5634]">Jolt video walkthroughs</p>
        <h1 className="mt-3 text-5xl font-black tracking-tight sm:text-6xl">Guides</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-[#43564d]">
          Follow the full installation and watch walkthrough, or jump straight to a guide for a specific watch face or feature.
        </p>

        <section aria-labelledby="installation-guide" className="mt-10">
          <h2 id="installation-guide" className="mb-4 text-2xl font-black tracking-tight sm:text-3xl">
            Installation guide
          </h2>
          <div className="overflow-hidden rounded-2xl bg-[#e9e5d9] shadow-sm">
            <VideoEmbed title="Jolt installation and full walkthrough" />
          </div>
          <a
            className="mt-4 inline-flex font-bold text-[#bd5634] underline decoration-2 underline-offset-4 hover:text-[#152b25]"
            href={`https://www.youtube.com/watch?v=${videoId}`}
            target="_blank"
            rel="noreferrer"
          >
            Watch on YouTube <span aria-hidden="true" className="ml-2">↗</span>
          </a>
        </section>

        <section aria-labelledby="chapter-guides" className="mt-14">
          <h2 id="chapter-guides" className="text-2xl font-black tracking-tight sm:text-3xl">
            Watch face and feature guides
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {chapters.map(({ title, time }, index) => {
              const start = timeToSeconds(time)
              const nextChapter = chapters[index + 1]
              const end = nextChapter ? timeToSeconds(nextChapter.time) : undefined

              return (
                <article key={title} className="overflow-hidden rounded-2xl bg-white/70 shadow-sm">
                  <VideoEmbed title={`${title} guide`} start={start} end={end} />
                  <div className="flex items-baseline justify-between gap-3 px-4 py-4">
                    <h3 className="font-bold">{title}</h3>
                    <a
                      className="shrink-0 text-sm font-semibold text-[#bd5634] underline underline-offset-4 hover:text-[#152b25]"
                      href={`https://www.youtube.com/watch?v=${videoId}&t=${start}s`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Watch ${title} starting at ${time} on YouTube`}
                    >
                      {time} <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      </section>
    </main>
  )
}
