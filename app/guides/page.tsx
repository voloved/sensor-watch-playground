import type { Metadata } from 'next'
import GuideVideo from './guide-video'

export const metadata: Metadata = {
  title: 'Jolt Guides',
  description: 'Installation and watch face guides for the Jolt watch.',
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
          </div>
        </nav>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#bd5634]">Video walkthroughs</p>
        <h1 className="mt-3 text-5xl font-black tracking-tight sm:text-6xl">Guides</h1>

        <section aria-labelledby="installation-guide" className="mt-10">
          <h2 id="installation-guide" className="mb-4 text-2xl font-black tracking-tight sm:text-3xl">
            <a className="transition-colors hover:text-[#bd5634]" href="#installation-guide">
              Installation guide
            </a>
          </h2>
          <div className="overflow-hidden rounded-2xl bg-[#e9e5d9] shadow-sm">
            <iframe
              className="aspect-video w-full"
              src="https://www.youtube-nocookie.com/embed/S6SnwOAQ9PI"
              title="Jolt watch installation guide"
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </section>

        <section aria-labelledby="watch-faces-guide" className="mt-14">
          <h2 id="watch-faces-guide" className="mb-4 text-2xl font-black tracking-tight sm:text-3xl">
            <a className="transition-colors hover:text-[#bd5634]" href="#watch-faces-guide">
              Watch faces
            </a>
          </h2>
          <GuideVideo />
        </section>
      </section>
    </main>
  )
}
