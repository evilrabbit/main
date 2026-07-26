import type {
  LifelineEvent,
  LifelineLegendItem,
  LifelineMarker,
} from "@/components/lifeline"

export const LIFELINE_CURRENT_YEAR = 2026

export type LifelineMilestone = Omit<LifelineMarker, "year">
export type LifelineMilestones = Record<number, LifelineMilestone>

export interface LifelineRecord {
  slug: string
  name: string
  birthYear: number
  /** Last year on the timeline. Omit for living people. */
  endYear?: number
  description: string
  /** People-legend labels; defaults to Mentors / Met in person. */
  legend?: LifelineLegendItem[]
  markers: LifelineMarker[]
}

interface DefineLifelineInput {
  slug: string
  name: string
  birthYear: number
  endYear?: number
  description: string
  legend?: LifelineLegendItem[]
  milestones: LifelineMilestones
}

/**
 * Translated event texts keyed by year, aligned by index with the
 * source milestone's events. Only the text is swapped — images,
 * effects, mentors, and structure stay single-sourced.
 */
export type LifelineTextOverrides = Record<number, string[]>

export function localizeLifelineMarkers(
  markers: LifelineMarker[],
  texts: LifelineTextOverrides,
): LifelineMarker[] {
  return markers.map((marker) => {
    const translated = texts[marker.year]
    if (!translated) return marker

    const events: LifelineEvent[] = marker.events.map((event, index) => {
      const text = translated[index]
      if (text === undefined) return event
      if (typeof event === "string") return text
      if (Array.isArray(event)) return event
      return { ...event, text }
    })

    return { ...marker, events }
  })
}

/**
 * Month-resolution milestones, keyed either `"1991-09"` for a single month
 * or `"1976"` for something only pinned to its year — the year-only form
 * lands mid-year on the axis and keeps `"1976"` as its label, so nothing
 * claims a precision the sources don't have.
 */
export type LifelineMonthKey = string
export type LifelineMonthMilestone = Omit<LifelineMarker, "year" | "id"> & {
  id?: string
}
export type LifelineMonthMilestones = Record<
  LifelineMonthKey,
  LifelineMonthMilestone
>

interface DefineMonthlyLifelineInput {
  slug: string
  name: string
  description: string
  legend?: LifelineLegendItem[]
  /** Month the subject came into being — the zero point for the age column. */
  originMonth: LifelineMonthKey
  /** Last month of the subject's own run; the age column blanks out after it. */
  finalMonth: LifelineMonthKey
  /**
   * Range of months to render even when empty, so the busy years keep an
   * even rhythm. Months outside it only appear when they carry content.
   */
  fill?: { from: LifelineMonthKey; to: LifelineMonthKey }
  milestones: LifelineMonthMilestones
}

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]

/** Absolute month index — monotonic, which is all the axis asks for. */
function monthIndex(year: number, month: number) {
  return year * 12 + (month - 1)
}

interface ParsedMonthKey {
  index: number
  year: number
  month: number
  /** Year-only keys label as the bare year and never show a month. */
  yearOnly: boolean
}

function parseMonthKey(key: LifelineMonthKey): ParsedMonthKey {
  const [rawYear, rawMonth] = key.split("-")
  const year = Number(rawYear)

  if (Number.isNaN(year)) {
    throw new Error(`Lifeline: unparseable month key "${key}"`)
  }

  if (rawMonth === undefined) {
    // Mid-year so a year-only entry sits between its dated neighbours.
    return { index: monthIndex(year, 7), year, month: 7, yearOnly: true }
  }

  const month = Number(rawMonth)
  if (Number.isNaN(month) || month < 1 || month > 12) {
    throw new Error(`Lifeline: unparseable month key "${key}"`)
  }

  return { index: monthIndex(year, month), year, month, yearOnly: false }
}

export function defineMonthlyLifeline(
  input: DefineMonthlyLifelineInput,
): LifelineRecord {
  const { milestones, originMonth, finalMonth, fill, ...record } = input

  const origin = parseMonthKey(originMonth)
  const final = parseMonthKey(finalMonth)
  const fillFrom = fill ? parseMonthKey(fill.from).index : null
  const fillTo = fill ? parseMonthKey(fill.to).index : null

  const entries = Object.keys(milestones)
    .map((key) => ({ key, parsed: parseMonthKey(key), data: milestones[key] }))
    .sort((a, b) => a.parsed.index - b.parsed.index)

  const byIndex = new Map(entries.map((entry) => [entry.parsed.index, entry]))

  const indexes = new Set(entries.map((entry) => entry.parsed.index))
  if (fillFrom !== null && fillTo !== null) {
    for (let index = fillFrom; index <= fillTo; index++) indexes.add(index)
  }

  const markers: LifelineMarker[] = []
  let lastLabelledYear: number | null = null

  for (const index of [...indexes].sort((a, b) => a - b)) {
    const year = Math.floor(index / 12)
    const month = (index % 12) + 1
    const entry = byIndex.get(index)
    const yearOnly = entry?.parsed.yearOnly ?? false

    // The age column counts whole years of the subject's own life, and
    // stays blank either side of it — before it existed, and after it ended.
    const withinRun = index >= origin.index && index <= final.index
    const age = withinRun
      ? String(Math.floor((index - origin.index) / 12))
      : ""

    // Repeat the year on the first marker of a year and drop it after,
    // so a dense run of months reads "Sep 1991 · Oct · Nov".
    const showYear = yearOnly || lastLabelledYear !== year
    const label = yearOnly
      ? `${year}`
      : showYear
        ? `${MONTH_NAMES[month - 1]} ${year}`
        : MONTH_NAMES[month - 1]

    if (entry || showYear) lastLabelledYear = year

    markers.push({
      id: entry?.data.id ?? `m-${year}-${String(month).padStart(2, "0")}`,
      year: index,
      age,
      label,
      events: [],
      ...entry?.data,
    })
  }

  return {
    ...record,
    birthYear: origin.index,
    endYear: final.index,
    markers,
  }
}

export function defineLifeline(input: DefineLifelineInput): LifelineRecord {
  const { milestones, ...record } = input
  const lastYear = input.endYear ?? LIFELINE_CURRENT_YEAR
  const markers: LifelineMarker[] = []

  for (let year = input.birthYear; year <= lastYear; year++) {
    const milestone = milestones[year]

    markers.push(
      milestone
        ? { year, ...milestone }
        : { id: `year-${year}`, year, events: [] },
    )
  }

  return { ...record, markers }
}
