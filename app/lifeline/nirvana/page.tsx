import type { Metadata } from "next"
import Image from "next/image"
import { GeistSans } from "geist/font/sans"
import { cn } from "@/lib/utils"
import { Lifeline, LifelineLegend } from "@/components/lifeline"
import { SiteFooter } from "@/components/site-footer"
import { NirvanaLogotype } from "@/components/nirvana-logotype"
import { SiteNav } from "@/components/site-nav"
import { ThemeColor } from "@/components/theme-color"
import { nirvana } from "@/lib/lifelines/nirvana"

export const metadata: Metadata = {
  title: "Nirvana — Lifeline",
  description: nirvana.description,
  openGraph: {
    title: "Nirvana — Lifeline",
    description: nirvana.description,
    url: "https://lifeline.evilrabbit.com/nirvana",
    siteName: "Lifeline",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nirvana — Lifeline",
    description: nirvana.description,
  },
}

export default function NirvanaLifelinePage() {
  return (
    <div
      className={cn(
        GeistSans.className,
        "flex h-dvh flex-col overflow-hidden bg-white text-black antialiased transition-colors duration-300 dark:bg-black dark:text-white",
      )}
    >
      <ThemeColor />

      {/*
        The band, rim-lit on pure black, fixed so it stays put while the
        timeline scrolls across it.

        Two copies rather than one, because a single copy that flips
        `invert` between themes cannot stay in step with the page. Filter
        and opacity animate on the compositor; background-color animates on
        the main thread. Any main-thread hitch — and this page runs momentum
        loops and resize observers — stalls the background while the photo
        glides on, and the moment the two disagree the image's black ground
        stops matching the canvas and its bounding rectangle shows.

        So neither copy relies on matching the background. Blend modes make
        the ground drop out arithmetically instead:

          screen(bg, black) = bg      dark copy, ground vanishes
          multiply(bg, white) = bg    light copy, inverted, ground vanishes

        Both hold for every opacity and every background value, so the two
        clocks are free to drift without ever revealing an edge — only the
        rim light crossfades, and it has no hard edges to betray it. The
        background lives on this container so the blends have something to
        blend against.
      */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 flex items-end justify-center overflow-hidden bg-white transition-colors duration-300 dark:bg-black"
      >
        <div className="relative h-[94%]">
          <Image
            src="/images/nirvana/band-wide.png"
            alt=""
            width={2004}
            height={1320}
            priority
            className="h-full w-auto max-w-none opacity-0 mix-blend-screen transition-opacity duration-300 ease-in-out dark:opacity-35 md:dark:opacity-70"
          />
          <Image
            src="/images/nirvana/band-wide.png"
            alt=""
            width={2004}
            height={1320}
            priority
            className="absolute inset-y-0 left-0 h-full w-auto max-w-none opacity-20 invert mix-blend-multiply transition-opacity duration-300 ease-in-out dark:opacity-0 md:opacity-40"
          />
        </div>
      </div>

      <SiteNav logo={<NirvanaLogotype className="h-5 w-auto" />} />
      <main className="relative z-10 flex-1 min-h-0 overflow-y-auto pt-16 md:overflow-hidden">
        <Lifeline
          markers={nirvana.markers}
          birthYear={nirvana.birthYear}
          title="Nirvana — Lifeline"
          className="h-full"
        />
      </main>
      <SiteFooter
        className="relative z-10 shrink-0 backdrop-blur-sm"
        legend={<LifelineLegend items={nirvana.legend} />}
      />
    </div>
  )
}
