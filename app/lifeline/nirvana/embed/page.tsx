import type { Metadata } from "next"
import Image from "next/image"
import { GeistSans } from "geist/font/sans"
import { cn } from "@/lib/utils"
import { Lifeline, LifelineLegend } from "@/components/lifeline"
import { SiteFooter } from "@/components/site-footer"
import { NirvanaLogotype } from "@/components/nirvana-logotype"
import { NirvanaSmiley } from "@/components/nirvana-smiley"
import { SiteNav } from "@/components/site-nav"
import { ThemeColor } from "@/components/theme-color"
import { nirvana } from "@/lib/lifelines/nirvana"

export const metadata: Metadata = {
  title: "Nirvana — Lifeline, embedded",
  description: nirvana.description,
}

/**
 * The same Nirvana timeline as ../page.tsx, embedded rather than filling
 * the window — the counterpart to that page, kept beside it so the two
 * behaviours can be compared on identical data.
 *
 * Everything about the framing is inverted. There the page is `h-dvh
 * overflow-hidden` and the timeline owns the wheel outright; here the page
 * scrolls, the timeline is one bounded module in it, and `mode="embed"`
 * lets the rail hand the wheel back at either end.
 *
 * The band belongs to the page, not to the module: absolutely positioned
 * at the top, centered, and scrolling away with everything else. `fixed`
 * is what the full-page version uses, and it is right there because
 * nothing scrolls behind it — here it would sit still while the rail slid
 * over it. The module itself stays transparent so the band reads straight
 * through the timeline.
 *
 * The blend modes are unchanged and still need something to blend
 * against, which is the page background:
 *
 *   screen(bg, black) = bg      dark copy, ground vanishes
 *   multiply(bg, white) = bg    light copy, inverted, ground vanishes
 */
export default function NirvanaLifelineEmbedPage() {
  return (
    <div
      className={cn(
        GeistSans.className,
        "relative min-h-dvh bg-white text-black antialiased transition-colors duration-300 dark:bg-black dark:text-white",
      )}
    >
      <ThemeColor />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 flex justify-center overflow-hidden"
      >
        <div className="relative h-[94dvh]">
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

      {/* The smiley marks the nav; the wordmark stays the page's heading. */}
      <SiteNav logo={<NirvanaSmiley className="h-6 w-auto" />} />

      <main className="relative z-10 pb-24 pt-16">
        {/*
          The wordmark module. It carries the page's heading too — the
          logotype is `aria-hidden` since it is a path, not text, so the
          name lives in a visually hidden span beside it rather than
          nowhere at all.
        */}
        <h1 className="flex min-h-[50dvh] items-center justify-center px-6">
          <span className="sr-only">Nirvana</span>
          <NirvanaLogotype className="h-20 w-auto sm:h-28 lg:h-36" />
        </h1>

        {/*
          Full-bleed and unframed: the module runs the width of the window
          with no border, so the only thing marking it out is the rail
          itself. Embedded, the rail measures its own box rather than the
          nav, so it insets from the window edges here instead of lining up
          with the capped nav and footer.

          780px, not a round 600: this timeline's tallest column runs about
          750px once its events and line-up portraits are counted, and the
          box wants to fit the tallest one rather than clip it.
        */}
        <div className="h-[780px] w-full overflow-hidden">
          <Lifeline
            mode="embed"
            markers={nirvana.markers}
            birthYear={nirvana.birthYear}
            title="Nirvana — Lifeline"
            className="h-full"
          />
        </div>
      </main>

      <SiteFooter legend={<LifelineLegend items={nirvana.legend} />} />
    </div>
  )
}
