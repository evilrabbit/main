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

/**
 * One screen, nothing scrolling: the wordmark on top, the timeline under
 * it, the footer at the bottom, all of it visible at once.
 *
 * Tall viewports get the composition as drawn — the hero takes half the
 * screen, and the timeline and footer share the other half. The band shows
 * through behind all of it.
 *
 * Short viewports can't afford that. Half a screen of hero leaves the
 * timeline `50vh - 64px`, and this timeline's columns run 750px at the
 * tallest and 290px at the median, with the line-up portraits sitting
 * 272px down. So the 50/50 split is a trade, not a free win, and 1100px
 * is where it stops being worth making: the timeline still gets 485px
 * there — the median column and its portraits clear comfortably, and only
 * the tallest few clip — while below it the same half-screen hero buys
 * steadily less. Past that point the hero gives up its half instead: the
 * band is dropped, the wordmark shrinks under the nav, and the ~360px it
 * frees all goes to the rail.
 *
 * Worth knowing that the squeeze is generous rather than grudging — at
 * 1099px the timeline gets 842px, more than the tallest column needs, so
 * nothing clips at all. The drawn composition only matches that once the
 * window passes ~1810px, which is why the band is a tall-screen luxury
 * and not the default.
 *
 * 1100px is the one number worth tuning here, and it appears four times
 * below — Tailwind needs it literally in the class name, so it can't be
 * hoisted into a constant. `max-height` rather than `min-height` so the
 * drawn composition is the base case and the squeeze is the exception.
 *
 * The band's blend modes need something to blend against, which is the
 * page background:
 *
 *   screen(bg, black) = bg      dark copy, ground vanishes
 *   multiply(bg, white) = bg    light copy, inverted, ground vanishes
 */
export default function NirvanaLifelinePage() {
  return (
    <div
      className={cn(
        GeistSans.className,
        "relative flex h-dvh flex-col overflow-hidden bg-white text-black antialiased transition-colors duration-300 dark:bg-black dark:text-white",
      )}
    >
      <ThemeColor />

      {/*
        The band backs the whole screen, not just the hero — bottom-anchored
        so the three of them stand on the footer. First thing dropped when
        the timeline needs the room.

        Deliberately no `z-0` here, and nothing else that would make this a
        stacking context — no isolation, transform, filter or opacity. The
        blend modes below have to reach the page background to work, and a
        stacking context confines them to this box instead, where the
        backdrop is transparent. Then `screen` and `multiply` stop cancelling
        and the copies just alpha-composite: the image is essentially solid
        black (luma mean 1.6), so mid-theme-switch it painted a dark mass
        over the half-faded page. Measured at the midpoint of a switch, this
        box read 144 against the 238 it should have been. Paint order is
        safe without it — this is the first child and everything else is
        z-10.
      */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-end justify-center overflow-hidden [@media(max-height:1099px)]:hidden"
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

      {/* The smiley marks the nav; the wordmark stays the page's heading. */}
      <SiteNav logo={<NirvanaSmiley className="h-6 w-auto" />} />

      {/*
        Half the screen, becoming intrinsic height when squeezed.

        The nav is fixed, so it covers the hero's first 64px rather than
        displacing them — which means padding-top buys 64px less daylight
        above the wordmark than it appears to. Every top value here is
        therefore `64px + the gap actually wanted`, and that is the whole
        reason the two sides aren't symmetrical in the class list:

          tall     pt-16 (64 + 0)  — clears the nav, then `items-center`
                                     centres the wordmark in what's left,
                                     so both gaps come out equal on their own
          squeezed pt-24 (64 + 32) against pb-8 (32) — 32px each side

        Drop the pt-16 and the wordmark centres against the covered edge,
        riding 32px high in tall mode; that was the original bug here.
      */}
      <h1 className="relative z-10 flex h-1/2 shrink-0 items-center justify-center px-6 pt-16 [@media(max-height:1099px)]:h-auto [@media(max-height:1099px)]:pb-8 [@media(max-height:1099px)]:pt-24">
        <span className="sr-only">Nirvana</span>
        <NirvanaLogotype className="h-20 w-auto sm:h-28 lg:h-36 [@media(max-height:1099px)]:h-16 [@media(max-height:1099px)]:sm:h-20" />
      </h1>

      {/*
        Whatever is left after the hero and the footer. Full-bleed and
        unframed: embedded, the rail measures its own box rather than the
        nav, so it insets from the window edges instead of lining up with the
        capped nav and footer.
      */}
      <main className="relative z-10 min-h-0 flex-1">
        <Lifeline
          mode="embed"
          markers={nirvana.markers}
          birthYear={nirvana.birthYear}
          title="Nirvana — Lifeline"
          className="h-full"
        />
      </main>

      <SiteFooter
        className="relative z-10 shrink-0"
        legend={<LifelineLegend items={nirvana.legend} />}
      />
    </div>
  )
}
