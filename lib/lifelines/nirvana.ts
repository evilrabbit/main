import {
  defineMonthlyLifeline,
  type LifelineMonthMilestones,
} from "./build"

/**
 * Nirvana, month by month — from Aberdeen bedrooms to the Rock and Roll
 * Hall of Fame. The axis is months rather than years: the band ran a
 * little over seven years, so a year per column would stack forty events
 * into a single stripe.
 *
 * Keys are "YYYY-MM" for anything the record pins to a month, and bare
 * "YYYY" for facts only pinned to their year — those land mid-year and
 * label as the bare year, so nothing claims a precision the sources
 * don't have.
 *
 * Media comes next. Attach photos two ways once the files land in
 * /public/images/moments/nirvana/:
 *
 * On hover, tied to one event's text:
 *
 *   {
 *     text: "Reading, in a hospital gown.",
 *     image: {
 *       src: "/images/moments/nirvana/reading-92.jpg",
 *       alt: "Cobain wheeled onstage at Reading",
 *       video: "/images/moments/nirvana/reading-92.mp4", // optional
 *     },
 *   }
 *
 * Always visible, floating over the timeline and draggable:
 *
 *   photos: [
 *     { src: "...jpg", alt: "...", x: 0.6, y: 180, rotate: -6 },
 *   ]
 */
const milestones: LifelineMonthMilestones = {
  // ─── Before the band ──────────────────────────────────────────────
  "1965-05": {
    id: "krist-born",
    events: [
      "Krist Anthony Novoselic was born on May 16 in Compton, California, the eldest child of Croatian immigrants.",
    ],
  },
  "1965-07": {
    id: "parents-marry",
    events: [
      "Don Cobain and Wendy Fradenburg married in Coeur d'Alene, Idaho, on July 31.",
    ],
  },
  "1967-02": {
    id: "kurt-born",
    events: [
      {
        text: "Kurt Donald Cobain was born on February 20 at Grays Harbor Hospital in Aberdeen, Washington — a logging town on the grey end of the state.",
        image: {
          src: "/images/moments/nirvana/aberdeen-come-as-you-are.jpg",
          alt: "The Welcome to Aberdeen sign, reading \"Come As You Are\"",
        },
      },
      "His mother Wendy was a waitress; his father Don, a car mechanic at the Chevron station.",
    ],
  },
  "1969-01": {
    id: "dave-born",
    events: [
      "David Eric Grohl was born on January 14 in Warren, Ohio, and grew up in Springfield, Virginia.",
    ],
  },
  "1970-04": {
    id: "kim-born",
    events: ["Kurt's sister Kimberly was born on April 24."],
  },
  "1976": {
    id: "divorce",
    events: [
      "Kurt's parents divorced. He was nine, and by his mother's account the change in him was immediate — defiant, withdrawn, ashamed of not having a normal family.",
    ],
  },
  "1979-01": {
    id: "chad-born",
    events: [
      "A half-brother, Chad, was born to Don and his new wife Jenny Westeby.",
    ],
  },
  "1979-06": {
    photos: [
      {
        src: "/images/moments/nirvana/seattle-1.jpg",
        alt: "Seattle",
        x: 0.18,
        y: 330,
        rotate: -7,
      },
      {
        src: "/images/moments/nirvana/kurt-house-aberdeen.jpg",
        alt: "Kurt Cobain's childhood house on East 1st Street in Aberdeen, Washington",
        x: 0.62,
        y: 468,
        rotate: 5,
        width: 200,
      },
    ],
    id: "custody",
    events: [
      "On June 28 Wendy signed full custody over to Don. Kurt spent the next years shuttling between relatives in Aberdeen, Montesano and Seattle.",
    ],
  },
  "1979": {
    id: "novoselics-move",
    events: [
      "The Novoselic family moved north from California to Aberdeen — the same small town, a few years ahead of the introduction that mattered.",
    ],
  },
  "1980": {
    id: "krist-croatia",
    events: [
      "Novoselic was sent to live with relatives in Croatia for a year, and came back with a taste for European punk records.",
    ],
  },
  "1981-02": {
    id: "first-guitar",
    events: [
      "For his fourteenth birthday Kurt chose a used guitar over a bicycle — a second-hand electric from his uncle Chuck, played left-handed.",
      "His first attempts were \"Louie Louie\", \"Stairway to Heaven\", \"Another One Bites the Dust\" and \"My Best Friend's Girl\".",
    ],
  },
  "1981": {
    photos: [
      {
        src: "/images/moments/nirvana/kurt-1981-drums.jpg",
        alt: "Kurt Cobain at the snare drum in a Montesano High School assembly, 1981",
        x: 0.3,
        y: 348,
        rotate: -5,
        width: 210,
      },
    ],
    id: "snare",
    events: [
      "He played snare drum in the Montesano school band — the only formal music training he ever had.",
    ],
  },
  "1983": {
    id: "melvins",
    events: [
      "Art and electronics classes led him to Buzz Osborne of the Melvins, who handed him punk and hardcore records and, eventually, everything else.",
      "Classmates remember his first concert as Sammy Hagar and Quarterflash at the Seattle Center Coliseum. Kurt preferred to say it was a free Melvins set in a Thriftway parking lot.",
    ],
  },
  "1985": {
    id: "dropout",
    events: [
      "He dropped out of Aberdeen High two weeks short of graduation. His mother gave him an ultimatum — get a job or get out — and packed his things into boxes.",
    ],
  },
  "1985-12": {
    id: "fecal-matter",
    events: [
      {
        text: "Fecal Matter, with Dale Crover of the Melvins on bass, recorded a demo at his aunt Mari's house in Seattle. Kurt titled it Illiteracy Will Prevail.",
        image: {
          src: "/images/moments/nirvana/seattle-2.jpg",
          alt: "Seattle",
        },
      },
    ],
    met: [{ name: "Dale Crover", photo: "/images/people/dale-crover.jpg" }],
  },
  "1986": {
    id: "aberdeen-drift",
    events: [
      "He took a room of his own in Aberdeen and paid for it with a janitor's job and shifts at the Polynesian Resort in Ocean Shores.",
      "Trips to Olympia for shows led to Tracy Marander, who would keep him fed, housed and photographed for the next three years.",
      "He first used heroin, bought from a dealer in Tacoma.",
      "The Sellouts — a Creedence tribute with Novoselic on guitar, Kurt on drums and Steve Newman on bass — lasted a handful of rehearsals.",
      "A second attempt with drummer Bob McFadden collapsed inside a month.",
    ],
  },
  "1986-12": {
    id: "the-tape",
    events: [
      "Kurt had pressed the Fecal Matter tape on Novoselic three years earlier. Novoselic finally listened to it, and suggested they start a band.",
    ],
  },

  // ─── 1987: four names, one band ───────────────────────────────────
  "1987-01": {
    photos: [
      {
        src: "/images/moments/nirvana/aberdeen-1.jpg",
        alt: "Aberdeen, Washington",
        x: 0.66,
        y: 456,
        rotate: 5,
      },
    ],
    id: "formation",
    events: [
      "Cobain and Novoselic began rehearsing in Aberdeen with drummer Aaron Burckhard, working through the Fecal Matter songs before writing their own.",
      {
        text: "The Melvins' practice space was the school: Osborne and Crover set the volume, the tuning and the standards.",
        image: {
          src: "/images/moments/nirvana/melvins-1.jpg",
          alt: "the Melvins",
        },
      },
    ],
    mentors: [{ name: "Aaron Burckhard", role: "Drums" }],
  },
  "1987-03": {
    id: "first-show",
    events: [
      "Their first show, as far as anyone can establish, was a house party at 17 Nussbaum Road in Raymond, Washington. They were billed — if a party can be said to bill anyone — as Skid Row.",
    ],
  },
  "1987-04": {
    id: "cwt-debut",
    events: [
      {
        text: "April 18: the first confirmed public show, at the Community World Theater in Tacoma, supporting Soylent Green. Still Skid Row.",
        image: {
          src: "/images/moments/nirvana/tacoma-1.jpg",
          alt: "Tacoma, Washington",
        },
      },
    ],
  },
  "1987-05": {
    photos: [
      {
        src: "/images/moments/nirvana/olympia-1.jpg",
        alt: "Olympia, Washington",
        x: 0.46,
        y: 372,
        rotate: -4,
      },
    ],
    id: "kaos",
    events: [
      "May 1: GESCCO in Olympia, opening for Nisqually Delta Podunk Nightmare.",
      {
        text: "May 6: an hour and a half live on KAOS at Evergreen State College — the first Nirvana recording anyone taped off the air.",
        image: {
          src: "/images/moments/nirvana/evergreen-1.jpg",
          alt: "Evergreen State College",
        },
      },
    ],
  },
  "1987-06": {
    id: "killdozer",
    events: [
      "June 12: back at the Community World Theater, supporting Killdozer.",
      "June 27: the same stage, a new name — Pen Cap Chew, opening for Hell's Kitchen.",
    ],
  },
  "1987-08": {
    id: "bliss",
    events: [
      "August 9: Community World Theater again, now as Bliss, supporting Sons of Ishmael.",
    ],
  },
  "1987-09": {
    id: "pear-street",
    events: [
      {
        text: "Kurt moved to Olympia, into Tracy Marander's apartment at 114½ North Pear Street. Novoselic moved to Tacoma, and Burckhard stopped hearing from either of them.",
        image: {
          src: "/images/moments/nirvana/olympia-3.jpg",
          alt: "Olympia, Washington",
        },
      },
    ],
  },
  "1987-12": {
    id: "names",
    events: [
      "Four names in a year — Skid Row, Pen Cap Chew, Bliss, and by the turn of the year, Ted Ed Fred.",
    ],
  },

  // ─── 1988: becoming Nirvana ───────────────────────────────────────
  "1988-01": {
    photos: [
      {
        src: "/images/moments/nirvana/seattle-3.jpg",
        alt: "Seattle",
        x: 0.25,
        y: 498,
        rotate: 8,
      },
    ],
    id: "dale-demo",
    events: [
      "January 23: ten songs at Reciprocal Recording in Seattle with Jack Endino, Dale Crover on drums, for $152.44 — the demo that did all the work.",
      "That night, a Community World Theater show as Ted Ed Fred supporting Moral Crux.",
      "Endino, unprompted, passed a copy of the tape to Jonathan Poneman at Sub Pop.",
    ],
    met: [{ name: "Jack Endino", photo: "/images/people/jack-endino.jpg" }],
  },
  "1988-02": {
    id: "foster",
    events: [
      {
        text: "Crover moved to San Francisco and recommended Dave Foster of Aberdeen, who took over on drums.",
        image: {
          src: "/images/moments/nirvana/aberdeen-2.jpg",
          alt: "Aberdeen, Washington",
        },
      },
    ],
    mentors: [{ name: "Dave Foster", role: "Drums" }],
  },
  "1988-03": {
    photos: [
      {
        src: "/images/moments/nirvana/olympia-1.jpg",
        alt: "Olympia, Washington",
        x: 0.73,
        y: 414,
        rotate: -6,
      },
    ],
    id: "nirvana",
    events: [
      "March 19: the first show billed as Nirvana, at the Community World Theater with Lush and Vampire Lezbos. Kurt's flyer hedged by listing the old names too.",
      "He wanted something \"beautiful or nice and pretty\" instead of another hard punk name.",
      "A house party at the Caddyshack in Olympia, somewhere in the same weeks, may have got there first.",
    ],
  },
  "1988-04": {
    id: "sub-pop-sunday",
    events: [
      {
        text: "Their first Seattle show, at the Central Tavern — Poneman and Bruce Pavitt each insist it came before the Vogue, whatever the flyers say.",
        image: {
          src: "/images/moments/nirvana/seattle-4.jpg",
          alt: "Seattle",
        },
      },
      "April 24: a Sub Pop Sunday at the Vogue, playing for the label that hadn't signed them yet. Foster was in jail; Burckhard filled in, then quit after turning up too hungover to rehearse.",
    ],
  },
  "1988-05": {
    photos: [
      {
        src: "/images/moments/nirvana/olympia-3.jpg",
        alt: "Olympia, Washington",
        x: 0.52,
        y: 330,
        rotate: 3,
      },
    ],
    id: "chad",
    events: [
      {
        text: "Late May: Chad Channing's first show. Nobody ever formally told him he was in the band — he simply kept being at the gigs.",
        image: {
          src: "/images/moments/nirvana/chad-channing-1988.jpg",
          alt: "Chad Channing, photographed in 1988",
        },
      },
      "May 14: a birthday party at the Glass House in Olympia, plus a guest turn with Sister Skelter.",
      {
        text: "May 21: an outdoor set on Field 2 at Evergreen State College.",
        image: {
          src: "/images/moments/nirvana/evergreen-2.jpg",
          alt: "Evergreen State College",
        },
      },
      "May 29: the Vogue again, this time as the band people had come for.",
    ],
    mentors: [{ name: "Chad Channing", role: "Drums" }],
  },
  "1988-06": {
    id: "love-buzz-sessions",
    events: [
      "June 2: Toe Jam '88 at the Central Tavern.",
      "June 17: the Hal Holmes Community Center in Ellensburg.",
      "Through the summer, on and off until September, they cut the \"Love Buzz\" single with Endino at Reciprocal.",
    ],
  },
  "1988-07": {
    id: "summer-88",
    events: [
      "July 3: a second Sub Pop Sunday at the Vogue.",
      "July 23: the Central Tavern, supporting the Leaving Trains.",
      "July 30: Squid Row Tavern, supporting Skin Yard — Endino's band.",
    ],
  },
  "1988-08": {
    id: "capitol-lake",
    events: [
      {
        text: "August 20: the Capitol Lake Jam in Olympia, outdoors and free.",
        image: {
          src: "/images/moments/nirvana/olympia-1.jpg",
          alt: "Olympia, Washington",
        },
      },
      "August 29: the Vogue, opening for the Treacherous Jaywalkers.",
    ],
  },
  "1988-10": {
    photos: [
      {
        src: "/images/moments/nirvana/seattle-5.jpg",
        alt: "Seattle",
        x: 0.32,
        y: 456,
        rotate: -7,
      },
    ],
    id: "butthole",
    events: [
      "October 28: Union Station in Seattle, supporting the Butthole Surfers.",
      {
        text: "October 30: a dorm party in K208 at Evergreen State College — 150 students, a camcorder, and one of the era's best-loved bootlegs.",
        image: {
          src: "/images/moments/nirvana/evergreen-1.jpg",
          alt: "Evergreen State College",
        },
      },
    ],
  },
  "1988-11": {
    photos: [
      {
        src: "/images/moments/nirvana/love-buzz-sleeve.jpg",
        alt: "The Love Buzz / Big Cheese sleeve — Cobain, Novoselic and Channing photographed by Alice Wheeler",
        x: 0.3,
        y: 372,
        rotate: 4,
        width: 200,
      },
    ],
    id: "love-buzz",
    events: [
      "Their debut single: \"Love Buzz\", a Shocking Blue cover, backed with \"Big Cheese\" — a thousand hand-numbered copies for the Sub Pop Singles Club.",
      {
        text: "Kurt drove around Seattle with the radio on, waiting to hear KCMU play it.",
        image: {
          src: "/images/moments/nirvana/seattle-1.jpg",
          alt: "Seattle",
        },
      },
      "John Robb interviewed them for Sounds, which made it single of the week — their first press anywhere.",
      {
        text: "November 23: Speedy O'Tubbs in Bellingham, supporting Skin Yard.",
        image: {
          src: "/images/moments/nirvana/bellingham.jpg",
          alt: "Bellingham, Washington",
        },
      },
    ],
    met: [
      { name: "Jonathan Poneman" },
      { name: "Bruce Pavitt", photo: "/images/people/bruce-pavitt.jpg" },
    ],
  },
  "1988-12": {
    photos: [
      {
        src: "/images/moments/nirvana/aberdeen-1.jpg",
        alt: "Aberdeen, Washington",
        x: 0.8,
        y: 372,
        rotate: 5,
      },
    ],
    id: "bleach-sessions",
    events: [
      "December 24: five hours at Reciprocal — the first session for the album that became Bleach.",
      "December 29–31: the bulk of the record, tracked fast and loud with Endino.",
      "Thirty hours of studio time came to $606.17. Jason Everman paid it, joined as second guitarist, and got a sleeve credit for a record he never played on.",
      "December 21: Eagles Hall in Hoquiam, then an after-hours jam at the Pourhouse in Aberdeen.",
      {
        text: "December 28: the Sub Pop 200 release party at the Underground in Seattle — their track \"Spank Thru\" on a compilation the British press actually reviewed.",
        image: {
          src: "/images/moments/nirvana/seattle-2.jpg",
          alt: "Seattle",
        },
      },
    ],
  },

  // ─── 1989: Bleach, and a van across Europe ────────────────────────
  "1989-01": {
    id: "bleach-finish",
    events: [
      "January 14 and 24: the last Bleach sessions.",
      {
        text: "January 6: Satyricon in Portland, supporting Mudhoney.",
        image: {
          src: "/images/moments/nirvana/portland-2.jpg",
          alt: "Portland, Oregon",
        },
      },
      "Nirvana became the first band to sign an extended contract with Sub Pop — three years, and a piece of paper nobody had bothered with before.",
    ],
    mentors: [{ name: "Jason Everman", role: "Guitar" }],
  },
  "1989-02": {
    photos: [
      {
        src: "/images/moments/nirvana/evergreen-2.jpg",
        alt: "Evergreen State College",
        x: 0.59,
        y: 498,
        rotate: -4,
      },
    ],
    id: "feb-89",
    events: [
      "February 7: a dorm party back in K208 at Evergreen.",
      {
        text: "February 10: the Covered Wagon Saloon in San Francisco, supporting the Melvins.",
        image: {
          src: "/images/moments/nirvana/san-francisco-1.jpg",
          alt: "San Francisco",
        },
      },
      {
        text: "February 11: Marsugi's in San Jose, supporting Mudhoney.",
        image: {
          src: "/images/moments/nirvana/mudhoney-1.jpg",
          alt: "Mudhoney",
        },
      },
      "February 25: the East Ballroom at the University of Washington, supporting Skin Yard.",
    ],
  },
  "1989-04": {
    id: "apr-89",
    events: [
      {
        text: "April 1: Reko Muse, the Olympia gallery run by Kurt's friends.",
        image: {
          src: "/images/moments/nirvana/olympia-3.jpg",
          alt: "Olympia, Washington",
        },
      },
      {
        text: "April 7: a benefit for the Annex Theatre in Seattle.",
        image: {
          src: "/images/moments/nirvana/seattle-3.jpg",
          alt: "Seattle",
        },
      },
      "April 26: the Vogue, supporting the Flaming Lips.",
      "In the spring they cut a KISS cover, \"Do You Love Me\", for the tribute compilation Hard to Believe.",
    ],
  },
  "1989-06": {
    photos: [
      {
        src: "/images/moments/nirvana/cover-bleach.jpg",
        alt: "Bleach album cover",
        x: 0.72,
        y: 248,
        rotate: -5,
        width: 150,
      },
      {
        src: "/images/moments/nirvana/san-francisco-2.jpg",
        alt: "San Francisco",
        x: 0.39,
        y: 414,
        rotate: 8,
      },
    ],
    id: "bleach",
    events: [
      "June 15: Bleach was released on Sub Pop, recorded for $606.17. It sold about 40,000 copies and owned college radio.",
      "The working title had been Too Many Humans; Kurt renamed it after a San Francisco AIDS poster reading \"Bleach your works\".",
      {
        text: "June 9: Lame Fest '89 at the Moore Theatre with Mudhoney and Tad — Sub Pop's coming-out party, sold out.",
        image: {
          src: "/images/moments/nirvana/mudhoney-2.jpg",
          alt: "Mudhoney",
        },
      },
      "June 16: Kurt and Krist played Reko Muse as Industrial Nirvana, opening for Lush.",
      {
        text: "June 22–30: the tour opened at the Covered Wagon in San Francisco, then Rhino Records, Al's Bar, Tempe, Santa Fe, San Antonio.",
        image: {
          src: "/images/moments/nirvana/san-francisco-1.jpg",
          alt: "San Francisco",
        },
      },
    ],
  },
  "1989-07": {
    id: "bleach-tour",
    events: [
      {
        text: "July 1–3: Houston, Fort Worth, Dallas — a van, a trailer, and five people who had never seen Texas.",
        image: {
          src: "/images/moments/nirvana/houston.jpg",
          alt: "Houston",
        },
      },
      {
        text: "July 5–8: Iowa City, Minneapolis, Madison, Chicago.",
        image: {
          src: "/images/moments/nirvana/minneapolis.jpg",
          alt: "Minneapolis",
        },
      },
      "July 9: the Sonic Temple in Wilkinsburg, Pennsylvania.",
      "July 12–15: Philadelphia, Maxwell's in Hoboken, Green Street Station in Boston.",
      {
        text: "July 18: the Pyramid Club in New York for the New Music Seminar — and there the tour stopped. Everman was cut loose without being told; he preferred to say he had quit.",
        image: {
          src: "/images/moments/nirvana/new-york-1.jpg",
          alt: "New York City",
        },
      },
    ],
  },
  "1989-08": {
    photos: [
      {
        src: "/images/moments/nirvana/seattle-4.jpg",
        alt: "Seattle",
        x: 0.18,
        y: 330,
        rotate: -6,
      },
    ],
    id: "jury",
    events: [
      "August 20 and 28: the Jury — Kurt and Krist with Mark Lanegan and Mark Pickerel — recorded Lead Belly covers at Reciprocal. The album was abandoned; one song survived on Lanegan's solo record.",
      "August 26: the Center on Contemporary Art in Seattle.",
    ],
    met: [{ name: "Mark Lanegan", photo: "/images/people/mark-lanegan.jpg" }],
  },
  "1989-09": {
    id: "blew",
    events: [
      {
        text: "September: the Blew EP sessions with Steve Fisk at the Music Source in Seattle. Kurt told John Robb the songs were \"getting poppier and poppier\".",
        image: {
          src: "/images/moments/nirvana/seattle-5.jpg",
          alt: "Seattle",
        },
      },
      "September 26: the rescheduled US tour restarted at the Vogue.",
      {
        text: "September 28: the Uptown Bar in Minneapolis. September 30: Cabaret Metro in Chicago.",
        image: {
          src: "/images/moments/nirvana/minneapolis.jpg",
          alt: "Minneapolis",
        },
      },
    ],
    met: [{ name: "Steve Fisk" }],
  },
  "1989-10": {
    photos: [
      {
        src: "/images/moments/nirvana/boise.jpg",
        alt: "Boise",
        x: 0.66,
        y: 456,
        rotate: 3,
      },
    ],
    id: "europe",
    events: [
      "October 1–13: Champaign, Kalamazoo, Ann Arbor, Cincinnati, the Outhouse in Lawrence, Omaha, Denver, Boulder, Boise.",
      "October 23: the first European tour opened at the Riverside in Newcastle, co-headlining with Tad — eleven people and all the gear in one van.",
      "October 26: their first John Peel session, at BBC Maida Vale.",
      {
        text: "October 24–30: Manchester, Leeds, SOAS in London, Portsmouth, Birmingham, Norwich.",
        image: {
          src: "/images/moments/nirvana/birmingham.jpg",
          alt: "Birmingham, England",
        },
      },
    ],
  },
  "1989-11": {
    id: "rome-89",
    events: [
      {
        text: "November 1–5: Rotterdam, Groningen, Utrecht, Apeldoorn, and the Melkweg in Amsterdam, with a Dutch radio session in Hilversum along the way.",
        image: {
          src: "/images/moments/nirvana/amsterdam.jpg",
          alt: "Amsterdam",
        },
      },
      "November 7–18: eleven West German shows in twelve nights, Mönchengladbach to Hanau.",
      "November 20–24: Linz, Budapest, Vienna, Graz, Hohenems.",
      "November 25: Kurt was too ill to sing in Fribourg, so Tad's members covered for him.",
      {
        text: "November 27: at the Piper Club in Rome he stopped mid-set, climbed the speaker stack, threatened to jump, smashed his guitar and quit the tour. Novoselic booked him a flight home; he stayed.",
        image: {
          src: "/images/moments/nirvana/rome.jpg",
          alt: "Rome",
        },
      },
    ],
  },
  "1989-12": {
    photos: [
      {
        src: "/images/moments/nirvana/cover-blew-ep.jpg",
        alt: "Blew EP cover",
        x: 0.78,
        y: 248,
        rotate: 4,
        width: 150,
      },
      {
        src: "/images/moments/nirvana/london-1.jpg",
        alt: "London",
        x: 0.46,
        y: 372,
        rotate: -7,
      },
    ],
    id: "lame-fest-uk",
    events: [
      "December 1–2: Issy-les-Moulineaux and Ghent.",
      "December 3: Lame Fest UK at the Astoria in London — the show that turned the British weeklies from curious to evangelical.",
      "The Blew EP was released in the UK on Tupelo.",
      "Through December and into January, Kurt and Chad backed Mark Lanegan on The Winding Sheet at Reciprocal.",
    ],
  },

  // ─── 1990: a new drummer, a new label ─────────────────────────────
  "1990-01": {
    id: "sappy",
    events: [
      "January 2–3: the 'Sappy' demo sessions at Reciprocal — a song Kurt would re-record three more times and never release.",
      {
        text: "January 6: the University of Washington. January 12: Satyricon in Portland, where by Charles Cross's account Kurt first met Courtney Love.",
        image: {
          src: "/images/moments/nirvana/portland-3.jpg",
          alt: "Portland, Oregon",
        },
      },
      {
        text: "January 19–20: Rignall Hall in Olympia and Legends in Tacoma.",
        image: {
          src: "/images/moments/nirvana/olympia-1.jpg",
          alt: "Olympia, Washington",
        },
      },
    ],
  },
  "1990-02": {
    photos: [
      {
        src: "/images/moments/nirvana/portland-4.jpg",
        alt: "Portland, Oregon",
        x: 0.25,
        y: 498,
        rotate: 5,
      },
    ],
    id: "west-coast-90",
    events: [
      "February 9: the Pine Street Theatre in Portland, taped — and twenty years later the live disc on the Bleach reissue.",
      "February 11–12: San Jose and Sacramento.",
      {
        text: "February 14: an in-store at Rough Trade in San Francisco, then the Kennel Club that night.",
        image: {
          src: "/images/moments/nirvana/san-francisco-2.jpg",
          alt: "San Francisco",
        },
      },
      {
        text: "February 15: Raji's in Los Angeles, filmed under red light — the footage everyone uses for 1990.",
        image: {
          src: "/images/moments/nirvana/los-angeles-2.jpg",
          alt: "Los Angeles",
        },
      },
      {
        text: "February 16–21: Long Beach, Tijuana, Phoenix, Chico.",
        image: {
          src: "/images/moments/nirvana/tijuana.jpg",
          alt: "Tijuana",
        },
      },
    ],
  },
  "1990-03": {
    id: "mar-90",
    events: [
      {
        text: "March 12: the Town Pump in Vancouver.",
        image: {
          src: "/images/moments/nirvana/vancouver.jpg",
          alt: "Vancouver",
        },
      },
      {
        text: "March 20: a video shoot in the television studio at Evergreen State College, students working the cameras.",
        image: {
          src: "/images/moments/nirvana/evergreen-1.jpg",
          alt: "Evergreen State College",
        },
      },
    ],
  },
  "1990-04": {
    photos: [
      {
        src: "/images/moments/nirvana/madison.jpg",
        alt: "Madison, Wisconsin",
        x: 0.73,
        y: 414,
        rotate: -4,
      },
    ],
    id: "smart",
    events: [
      "April 2–6: eight songs with Butch Vig at Smart Studios in Madison, meant to be the second Sub Pop album.",
      "Only \"Polly\" survived to Nevermind, Channing's cymbals and all.",
      "The tape leaked as a bootleg almost immediately, and major-label A&R started calling.",
      {
        text: "April 6–8: a Madison show with Tad, a WORT interview while Vig mixed, then Milwaukee — 24 shows in 39 days.",
        image: {
          src: "/images/moments/nirvana/madison.jpg",
          alt: "Madison, Wisconsin",
        },
      },
      {
        text: "April 9–21: Minneapolis, Ann Arbor, Toronto, Montreal, Cambridge, Swarthmore, Senior House at MIT.",
        image: {
          src: "/images/moments/nirvana/minneapolis.jpg",
          alt: "Minneapolis",
        },
      },
      "April 26–30: the Pyramid Club, an Amnesty benefit at Hampshire College, Maxwell's, the 9:30 Club.",
    ],
    met: [{ name: "Butch Vig", photo: "/images/people/butch-vig.jpg" }],
  },
  "1990-05": {
    id: "chad-leaves",
    events: [
      {
        text: "May 1–14: Chapel Hill, Charlotte, Tampa, Jacksonville Beach, Atlanta, Columbus, Cincinnati, Lincoln, and Denver, where the tour ended.",
        image: {
          src: "/images/moments/nirvana/atlanta.jpg",
          alt: "Atlanta",
        },
      },
      "Chad Channing left the band. He had wanted a hand in the songs, and there wasn't one on offer.",
    ],
  },
  "1990-07": {
    photos: [
      {
        src: "/images/moments/nirvana/mudhoney-1.jpg",
        alt: "Mudhoney",
        x: 0.52,
        y: 330,
        rotate: 8,
      },
    ],
    id: "sliver-session",
    events: [
      "July 11: 'Sliver' recorded at Reciprocal with Dan Peters of Mudhoney on drums, cut in under an hour while Tad's gear was still set up. A second date followed on the 24th.",
    ],
    mentors: [{ name: "Dan Peters", photo: "/images/people/dan-peters.jpg", role: "Drums" }],
  },
  "1990-08": {
    id: "sonic-youth",
    events: [
      {
        text: "August 16–19: Las Vegas, the Hollywood Palladium and the Casbah in San Diego, with Dale Crover back behind the kit.",
        image: {
          src: "/images/moments/nirvana/san-diego.jpg",
          alt: "San Diego",
        },
      },
      {
        text: "August 20–25: seven West Coast dates with Sonic Youth — Sacramento, the Warfield, Portland, the Moore, Vancouver.",
        image: {
          src: "/images/moments/nirvana/portland-2.jpg",
          alt: "Portland, Oregon",
        },
      },
    ],
  },
  "1990-09": {
    photos: [
      {
        src: "/images/moments/nirvana/seattle-1.jpg",
        alt: "Seattle",
        x: 0.32,
        y: 456,
        rotate: -6,
      },
    ],
    id: "grohl",
    events: [
      "'Sliver', backed with 'Dive', was released on Sub Pop.",
      "September 22: the Motor Sports International Garage in Seattle, 1,500 people — Dan Peters's only show as Nirvana's drummer.",
      "Buzz Osborne introduced them to Dave Grohl, newly stranded when Scream broke up mid-tour. Novoselic said they knew inside two minutes.",
      {
        text: "September 25: Kurt played solo on KAOS's Boy Meets Girl in Olympia.",
        image: {
          src: "/images/moments/nirvana/olympia-3.jpg",
          alt: "Olympia, Washington",
        },
      },
    ],
    mentors: [{ name: "Dave Grohl", photo: "/images/people/dave-grohl.jpg", role: "Drums" }],
  },
  "1990-10": {
    id: "grohl-debut",
    events: [
      {
        text: "October 11: Grohl's first show with Nirvana, at the North Shore Surf Club in Olympia.",
        image: {
          src: "/images/moments/nirvana/olympia-1.jpg",
          alt: "Olympia, Washington",
        },
      },
      {
        text: "October 17: MOD 302 at Evergreen — a house show with the line-up that would sell thirty million records.",
        image: {
          src: "/images/moments/nirvana/evergreen-2.jpg",
          alt: "Evergreen State College",
        },
      },
      "October 21: a second John Peel session at Maida Vale, three weeks into the job.",
      {
        text: "October 23–29: the Sliver UK tour — Birmingham, the Astoria, Leeds, Edinburgh, Nottingham, Norwich.",
        image: {
          src: "/images/moments/nirvana/birmingham.jpg",
          alt: "Birmingham, England",
        },
      },
      {
        text: "Kurt played guitar on Earth's Extra Capsular Extraction at Smegma Studios in Portland, for his friend Dylan Carlson.",
        image: {
          src: "/images/moments/nirvana/portland-3.jpg",
          alt: "Portland, Oregon",
        },
      },
    ],
  },
  "1990-11": {
    photos: [
      {
        src: "/images/moments/nirvana/seattle-2.jpg",
        alt: "Seattle",
        x: 0.8,
        y: 372,
        rotate: 3,
      },
    ],
    id: "off-ramp",
    events: ["November 25: the Off Ramp in Seattle."],
  },
  "1990-12": {
    id: "dgc-decision",
    events: [
      {
        text: "December 31: Satyricon in Portland, closing out the year where they had started it.",
        image: {
          src: "/images/moments/nirvana/portland-4.jpg",
          alt: "Portland, Oregon",
        },
      },
      {
        text: "With Sonic Youth's Kim Gordon pushing hard and Gold Mountain now managing them, they settled on Geffen's DGC over every other bidder.",
        image: {
          src: "/images/moments/nirvana/sonic-youth-1.jpg",
          alt: "Sonic Youth",
        },
      },
    ],
    met: [{ name: "Kim Gordon", photo: "/images/people/kim-gordon.jpg" }],
  },

  // ─── 1991: Nevermind ──────────────────────────────────────────────
  "1991-01": {
    photos: [
      {
        src: "/images/moments/nirvana/seattle-3.jpg",
        alt: "Seattle",
        x: 0.59,
        y: 498,
        rotate: -7,
      },
    ],
    id: "splits",
    events: [
      "January 1: an abandoned demo session at the Music Source in Seattle, later mined for B-sides.",
      {
        text: "January 18: a No More Wars benefit at Evergreen, three days into the Gulf War.",
        image: {
          src: "/images/moments/nirvana/evergreen-1.jpg",
          alt: "Evergreen State College",
        },
      },
      {
        text: "Two split singles arrived: \"Molly's Lips\" with the Fluid on Sub Pop, and \"Here She Comes Now\" backed with the Melvins' \"Venus in Furs\".",
        image: {
          src: "/images/moments/nirvana/melvins-2.jpg",
          alt: "the Melvins",
        },
      },
    ],
  },
  "1991-03": {
    id: "canada",
    events: [
      {
        text: "March 2–8: Boise, Calgary, Edmonton, Victoria, and the Commodore Ballroom in Vancouver.",
        image: {
          src: "/images/moments/nirvana/boise.jpg",
          alt: "Boise",
        },
      },
    ],
  },
  "1991-04": {
    photos: [
      {
        src: "/images/moments/nirvana/seattle-4.jpg",
        alt: "Seattle",
        x: 0.39,
        y: 414,
        rotate: 5,
      },
    ],
    id: "dgc-signed",
    events: [
      "April 17: the O.K. Hotel in Seattle, played to raise petrol money for the drive to Los Angeles. They opened a new song called \"Smells Like Teen Spirit\".",
      "April 30: the DGC contract was signed — a $287,000 advance split three ways across two albums, with $75,000 and two points going to Sub Pop to buy out the old deal.",
    ],
  },
  "1991-05": {
    id: "sound-city",
    events: [
      "May 2–28: Nevermind recorded at Sound City in Van Nuys with Butch Vig, on a $65,000 budget.",
      "\"Smells Like Teen Spirit\" took three takes; they used the second. Kurt sang three vocal passes and was done.",
      "Vig got him to double-track by mentioning that John Lennon always had. \"He'd be great for an hour, and then he'd sit in a corner and say nothing for an hour.\"",
      "May: Kurt and Courtney Love were properly introduced at an L7 and Butthole Surfers show in Los Angeles.",
      "May 29: a benefit at Jabberjaw for Mikey Dees of Fitz of Depression.",
    ],
  },
  "1991-06": {
    photos: [
      {
        src: "/images/moments/nirvana/evergreen-2.jpg",
        alt: "Evergreen State College",
        x: 0.18,
        y: 330,
        rotate: -4,
      },
    ],
    id: "mixing",
    events: [
      "June 1–9: Andy Wallace mixed the record at Devonshire in Burbank, chosen off the strength of Slayer's Seasons in the Abyss. The band spent years complaining about how good he made them sound.",
      "June 8: the Mods at Evergreen.",
      "June 10–20: a West Coast run with Dinosaur Jr. — Englewood, Salt Lake City, the Warfield, the Palladium, Tijuana, Sacramento, Santa Cruz, Portland.",
    ],
    met: [{ name: "Andy Wallace" }],
  },
  "1991-08": {
    id: "teen-spirit-video",
    events: [
      "August 2: Howie Weinberg mastered it in an afternoon in Hollywood. \"Endless, Nameless\" was left off the first 20,000 CDs by mistake.",
      "August 15: a showcase for DGC at the Roxy — the label's first look at what it had bought.",
      "August 17: the \"Smells Like Teen Spirit\" video, shot at GMT Studios in Culver City for $30–50,000. Samuel Bayer's first; the extras came off a flyer.",
      "August 20–30: Cork, an afternoon slot at Reading, Cologne, Pukkelpop, Bremen, Halle, Stuttgart, Nuremberg — opening for Sonic Youth, filmed for 1991: The Year Punk Broke.",
      "August 27: the single went to radio.",
    ],
  },
  "1991-09": {
    photos: [
      {
        src: "/images/moments/nirvana/cover-nevermind.jpg",
        alt: "Nevermind album cover",
        x: 0.24,
        y: 248,
        rotate: -3,
        width: 150,
      },
      {
        src: "/images/moments/nirvana/seattle-5.jpg",
        alt: "Seattle",
        x: 0.66,
        y: 456,
        rotate: 8,
      },
    ],
    id: "nevermind",
    events: [
      "September 10: \"Smells Like Teen Spirit\", the lead single. September 24: Nevermind — 46,251 copies shipped, DGC hoping for 250,000 lifetime, and an entry at No. 144.",
      "The cover came from a water-birth documentary; Kirk Weddle shot four-month-old Spencer Elden in a Pasadena pool.",
      "September 13: the release party at Rebar ended with the band thrown out for a food fight.",
      "September 3: a third John Peel session. September 16: an in-store at Beehive in Seattle.",
      "September 20–30: Toronto, Montreal, Axis twice, Providence, New Haven, Trenton, the Marquee, Pittsburgh.",
      "September 29: the video premiered on 120 Minutes, then daytime rotation.",
    ],
  },
  "1991-10": {
    id: "paramount",
    events: [
      "October 1–12: Philadelphia, the 9:30 Club, Chapel Hill, the 40 Watt, Atlanta, Memphis, Columbus, Cleveland, Detroit, Cabaret Metro.",
      "October 14–24: Minneapolis, St. Louis, Lawrence, Dallas, Houston, Austin, Tempe, San Diego, Tijuana.",
      "October 25: Rock for Choice at the Palace, with L7 and Hole.",
      "October 26–27: the Warfield and the Palace again — every show now oversold.",
      "October 28: Weddle shot the whole band underwater for a promo poster.",
      "October 31: the Paramount in Seattle, filmed on 16mm — the best-looking document of the band that exists.",
      "The video went into MTV's Buzz Bin and stayed until mid-December.",
    ],
  },
  "1991-11": {
    photos: [
      {
        src: "/images/moments/nirvana/astoria-london.jpg",
        alt: "the Astoria, London",
        x: 0.46,
        y: 372,
        rotate: -6,
      },
    ],
    id: "europe-91",
    events: [
      "November 4–9: Bristol, the Astoria, Wolverhampton, and a session for Mark Goodier at Maida Vale.",
      "November 8: The Word — the song's television debut, and Kurt on air calling Courtney Love the best fuck in the world.",
      "November 10–20: Berlin, Hamburg, Frankfurt, Munich, Vienna, Muggia, Mezzago, Rome, Baricella — sold out and oversold.",
      "November 23–30: Ghent, the Paradiso, Bradford, Birmingham, Sheffield, Edinburgh, Glasgow.",
      "November 27: Top of the Pops. Told to mime, Kurt sang an octave down in a Morrissey croon and ate the microphone.",
      "Early November: the album entered the Top 40 at No. 35. On the 27th it went gold and platinum on the same day.",
    ],
  },
  "1991-12": {
    id: "dec-91",
    events: [
      "December 2–5: Newcastle, Nottingham, Manchester, and the Kilburn National in London.",
      "December 6: Tonight with Jonathan Ross. They had agreed to play \"Lithium\" and played \"Territorial Pissings\" instead.",
      "December 7: Trans Musicales in Rennes — the last European date of the year.",
      "December 27–31: four arena shows with the Red Hot Chili Peppers, ending at the Cow Palace.",
      "By Christmas the record was moving 400,000 copies a week in the US.",
    ],
  },

  // ─── 1992: the year it got away from them ─────────────────────────
  "1992-01": {
    photos: [
      {
        src: "/images/moments/nirvana/melvins-1.jpg",
        alt: "the Melvins",
        x: 0.25,
        y: 498,
        rotate: 3,
      },
    ],
    id: "number-one",
    events: [
      "January 11: Nevermind reached No. 1, displacing Michael Jackson's Dangerous, at about 300,000 copies a week.",
      "January 11: their first Saturday Night Live. They trashed the set and kissed each other on camera. Kurt overdosed the next morning; Love revived him.",
      "January 10: 120 Minutes, the day before.",
      "January 15: Kurt played drums with the Melvins at the Crocodile Cafe, billed as the Melvanas.",
      "January 24–31: the Pacific Rim tour — Sydney, the Big Day Out, the Gold Coast, Brisbane, Adelaide, Melbourne.",
      "Billboard, January 25: \"that rare band that has everything\".",
    ],
  },
  "1992-02": {
    photos: [
      {
        src: "/images/moments/nirvana/cover-hormoaning.jpg",
        alt: "Hormoaning EP cover",
        x: 0.42,
        y: 248,
        rotate: 5,
        width: 150,
      },
    ],
    id: "hawaii",
    events: [
      "February 1–9: Melbourne, Canberra, two nights at Selina's in Sydney, Auckland.",
      "February 5: the Hormoaning EP, for Australia and Japan only.",
      "February 14–19: Osaka, Nagoya, Kawasaki, Tokyo.",
      "February 21–22: two nights at Pink's Garage in Honolulu — the end of the tour and the last shows for four months.",
      "February 24: Kurt and Courtney Love married on Waikiki Beach. Eight guests; the groom in pyjamas; Grohl there, Novoselic not.",
      "Nevermind returned to No. 1 for a second week.",
    ],
  },
  "1992-03": {
    id: "royalties",
    events: [
      "Kurt asked for 75% of the songwriting royalties, backdated to the start. He got it, and it nearly ended the band — the three of them barely spoke for a week.",
      "March 2: \"Come as You Are\" was released as the second single, over Kurt's worry that it sounded too much like Killing Joke.",
    ],
  },
  "1992-04": {
    photos: [
      {
        src: "/images/moments/nirvana/seattle-2.jpg",
        alt: "Seattle",
        x: 0.73,
        y: 414,
        rotate: -7,
      },
    ],
    id: "laundry-room",
    events: [
      "April 7: a session at Barrett Jones's Laundry Room in Seattle produced \"Curmudgeon\" and \"Oh, the Guilt\".",
      "\"Smells Like Teen Spirit\" was certified platinum.",
      "Sub Pop reissued a remastered Bleach, with Geffen handling it abroad.",
    ],
  },
  "1992-06": {
    id: "europe-92",
    events: [
      "June 21–30: the rescheduled European tour — Dublin, Belfast, the Zénith in Paris, Roskilde, Ruisrock, Kalvøya, Stockholm. Kurt played most of it sick, and said so.",
    ],
  },
  "1992-07": {
    id: "spain",
    events: [
      "July 2–4: Valencia, Madrid, Bilbao.",
      "July 13: \"Lithium\" was released, with a video cut from live footage by Kevin Kerslake.",
      "Live, the guitars came down — half a step, then a full step, and by the summer they settled on E♭ for good.",
    ],
  },
  "1992-08": {
    photos: [
      {
        src: "/images/moments/nirvana/los-angeles-2.jpg",
        alt: "Los Angeles",
        x: 0.52,
        y: 330,
        rotate: 5,
      },
    ],
    id: "reading",
    events: [
      "August 18: Frances Bean Cobain was born in Los Angeles. A Vanity Fair piece on her mother's drug use brought child welfare officers, who briefly took her away.",
      "August 30: they closed Reading Festival. Kurt was wheeled on in a hospital gown and a blond wig, collapsed on cue, and then played the best set of their lives.",
    ],
  },
  "1992-09": {
    id: "vmas",
    events: [
      {
        text: "September 9: the MTV Video Music Awards. They fought MTV over playing \"Rape Me\", teased its opening bars anyway, then played \"Lithium\"; Krist threw his bass in the air and it landed on his head. They won Best Alternative Video and Best New Artist.",
        image: {
          src: "/images/moments/nirvana/vma-1992.jpg",
          alt: "Nirvana playing the MTV Video Music Awards on September 9, 1992",
        },
      },
      "Backstage, an exchange with Axl Rose that Kurt later turned into a song title.",
      "September 10: a No on 9 benefit at Portland Meadows, against an anti-gay ballot measure.",
      "September 11: a Washington Music Industry Coalition benefit at the Seattle Center Coliseum — their last Seattle show for over a year.",
      "September 26: Kurt guested with Mudhoney at Castaic Lake, then played a short solo set.",
    ],
  },
  "1992-10": {
    photos: [
      {
        src: "/images/moments/nirvana/bellingham.jpg",
        alt: "Bellingham, Washington",
        x: 0.32,
        y: 456,
        rotate: -4,
      },
    ],
    id: "argentina",
    events: [
      "October 3–4: an unannounced opening slot in Bellingham, and the Crocodile Cafe billed as Pen Cap Chew.",
      "October 25–26: abandoned In Utero demos with Jack Endino at Word of Mouth in Seattle, mostly instrumental.",
      "October 30: Estadio José Amalfitani in Buenos Aires, 50,000 people. The crowd jeered the all-female opener Calamity Jane off the stage, so Kurt spent the set teasing \"Smells Like Teen Spirit\" and refusing to play it.",
    ],
  },
  "1992-11": {
    id: "in-bloom",
    events: [
      "November: Kurt recorded his side of The \"Priest\" They Called Him at the Laundry Room, over a reading William S. Burroughs had taped separately in Kansas.",
      "November 30: \"In Bloom\" was released, with a video by Kerslake casting the band as a 1960s variety act in matching suits.",
    ],
  },
  "1992-12": {
    photos: [
      {
        src: "/images/moments/nirvana/cover-incesticide.jpg",
        alt: "Incesticide album cover, painted by Kurt Cobain",
        x: 0.4,
        y: 248,
        rotate: -4,
        width: 150,
      },
    ],
    id: "incesticide",
    events: [
      "December 14: Incesticide collected the singles, B-sides and Peel sessions, largely to undercut the bootleggers. Kurt painted the cover and wrote liner notes telling anyone racist, sexist or homophobic to leave the band alone.",
    ],
  },

  // ─── 1993: In Utero ───────────────────────────────────────────────
  "1993-01": {
    id: "brazil",
    events: [
      "January 16: the Hollywood Rock festival at Morumbi in São Paulo, in front of roughly 110,000 people and a shambolic set they mostly enjoyed.",
      "January 18: an unannounced jam at the People Jazz Bar in Rio.",
      "January 19–21: three days of demos at BMG Ariola in Rio with Craig Montgomery, which produced \"Gallons of Rubbing Alcohol Flow Through the Strip\".",
      "January 21: Hole demoed in the same room the same week.",
      "January 23: the second Hollywood Rock date, at the Praça da Apoteose in Rio.",
    ],
  },
  "1993-02": {
    id: "pachyderm",
    events: [
      "February 12–26: In Utero at Pachyderm in Cannon Falls, Minnesota, with Steve Albini — six days of tracking, five of mixing, done on the 26th.",
      "The band paid for it themselves: $24,000 in studio time, and a flat $100,000 fee for Albini, who refused royalties on principle.",
      "\"Puss\" / \"Oh, the Guilt\" — a split single with the Jesus Lizard on Touch and Go.",
      "Incesticide was certified gold.",
    ],
    met: [{ name: "Steve Albini", photo: "/images/people/steve-albini.jpg" }],
  },
  "1993-03": {
    id: "mastering",
    events: [
      "Bob Ludwig mastered the album in Portland, Maine.",
    ],
  },
  "1993-04": {
    photos: [
      {
        src: "/images/moments/nirvana/chicago.jpg",
        alt: "Chicago",
        x: 0.8,
        y: 372,
        rotate: 8,
      },
    ],
    id: "unreleasable",
    events: [
      "Albini told the Chicago Tribune he doubted Geffen would put the record out. Newsweek ran with it; the label was said to consider it unreleasable.",
      "None of it was true. The band answered with a letter to the press, a full-page ad in Billboard, and a call from David Geffen complaining about the coverage.",
      "April 9: a benefit at the Cow Palace for the Tresnjevka Women's Group, supporting Bosnian rape survivors, with L7 and the Breeders — the first live airing of the new songs.",
    ],
  },
  "1993-05": {
    id: "litt",
    events: [
      "May 2: an overdose at home in Seattle. He was treated at Harborview and released the same day.",
      "May 13: Scott Litt remixed \"Heart-Shaped Box\" and \"All Apologies\" at Bad Animals in Seattle — a compromise over the bass levels nobody was entirely happy with.",
    ],
    met: [{ name: "Scott Litt", photo: "/images/people/scott-litt.jpg" }],
  },
  "1993-06": {
    photos: [
      {
        src: "/images/moments/nirvana/seattle-2.jpg",
        alt: "Seattle",
        x: 0.59,
        y: 498,
        rotate: -6,
      },
    ],
    id: "arrest",
    events: [
      "June 4: Seattle police were called to the house after a domestic dispute. Kurt was booked and released; three guns were taken away.",
    ],
  },
  "1993-07": {
    id: "roseland",
    events: [
      "July 23: the Roseland Ballroom for the New Music Seminar. He overdosed beforehand and Love brought him round with naloxone; he then played an acoustic passage mid-set with cellist Lori Goldston — the first sketch of Unplugged.",
    ],
    mentors: [{ name: "Lori Goldston", photo: "/images/people/lori-goldston.jpg", role: "Cello" }],
  },
  "1993-08": {
    id: "heart-shaped-box",
    events: [
      "August 6: a benefit for the Mia Zapata fund at the King Performance Center in Seattle, after the Gits singer's murder.",
      "August 30: \"Heart-Shaped Box\" was released. Anton Corbijn's video — the crucified Santa, the poppy field, the girl in the Klan hood — was the only one Kurt was ever happy with.",
    ],
  },
  "1993-09": {
    photos: [
      {
        src: "/images/moments/nirvana/cover-in-utero.jpg",
        alt: "In Utero album cover",
        x: 0.74,
        y: 248,
        rotate: 3,
        width: 150,
      },
      {
        src: "/images/moments/nirvana/courtney-love-1.jpg",
        alt: "Courtney Love",
        x: 0.39,
        y: 414,
        rotate: 3,
      },
    ],
    id: "in-utero",
    events: [
      "September 13: In Utero was released in the UK, with the US vinyl a day later and the CD on the 21st.",
      "It went in at No. 1 on both sides of the Atlantic, 180,000 copies in its first American week.",
      "Wal-Mart and Kmart refused to stock it, blaming demand and \"merchandise mix\" rather than the back-cover collage of foetuses and orchids.",
      "Pat Smear of the Germs joined on second guitar, and Lori Goldston on cello — Nirvana as a five-piece.",
      "September 8: Kurt guested with Courtney Love at a Rock Against Rape benefit at Club Lingerie.",
      "September 25: their second Saturday Night Live, playing \"Heart-Shaped Box\" and \"Rape Me\".",
    ],
    mentors: [{ name: "Pat Smear", photo: "/images/people/pat-smear.jpg", role: "Guitar" }],
  },
  "1993-10": {
    id: "in-utero-tour",
    events: [
      "October 18: the In Utero tour opened at the Arizona State Fair in Phoenix — their first US tour in two years, with the Breeders and Half Japanese.",
      "October 19–22: Albuquerque, Kansas City, and a college auditorium in Davenport, Iowa.",
      "October 23 and 25: two nights at the Aragon Ballroom in Chicago.",
      "October 26–31: Milwaukee, Kalamazoo, Detroit, Dayton, Akron.",
      "In Lawrence, Kansas, Kurt finally met William S. Burroughs. They talked about guns and cats, not records.",
    ],
  },
  "1993-11": {
    id: "unplugged",
    events: [
      "November 2–15: Verdun, Maple Leaf Gardens, Buffalo, Williamsburg, Drexel, Lehigh, Springfield, Fitchburg, American University, Roseland.",
      "November 16–17: two days of rehearsal in Weehawken. Kurt refused to play on the first and turned up the next afternoon.",
      "November 18: MTV Unplugged, taped in one take. Stargazer lilies, black candles and a chandelier — \"like a funeral\".",
      "He ran his acoustic through an amp hidden in a fake monitor, and the Kirkwood brothers came out for three Meat Puppets songs.",
      "He closed with \"Where Did You Sleep Last Night\" and refused an encore: nothing could follow it.",
      "November 26–29: Jacksonville, Miami, Lakeland, and the Omni in Atlanta.",
    ],
    met: [{ name: "Curt Kirkwood", photo: "/images/people/curt-kirkwood.jpg" }, { name: "Cris Kirkwood", photo: "/images/people/cris-kirkwood.jpg" }],
  },
  "1993-12": {
    id: "live-and-loud",
    events: [
      "December 1–10: Birmingham, Tallahassee, New Orleans, Dallas, Houston, Oklahoma City, Omaha, Saint Paul.",
      "December 6: \"All Apologies\" / \"Rape Me\" was released in the UK as a double A-side.",
      "December 13: MTV Live and Loud, taped at Pier 48 in Seattle — the loud answer to Unplugged, and the last full show they filmed.",
      "December 14–18: Salem, Boise, Ogden, the Denver Coliseum.",
      "December 16: Unplugged aired. MTV cut two songs for time and replayed the rest for the next decade.",
      "December 29–31: San Diego, a FAIR benefit at the Great Western Forum, and Oakland on New Year's Eve.",
    ],
  },

  // ─── 1994: the end ────────────────────────────────────────────────
  "1994-01": {
    id: "last-us-shows",
    events: [
      "January 1: Central Point, Oregon.",
      "January 3–4: two nights at the PNE Forum in Vancouver.",
      "January 6–8: Spokane, then two nights at the Seattle Center Arena — the last shows they played in America.",
      "January 28–30: three days at Robert Lang Studios in north Seattle, the last session. Kurt came in on the third day; they cut \"You Know You're Right\".",
    ],
  },
  "1994-02": {
    id: "europe-94",
    events: [
      "February 4: Nulle Part Ailleurs on Canal+ in Paris.",
      "February 6–12: Cascais, Madrid, Barcelona, Toulouse, Toulon.",
      "February 14: the Zénith in Paris. February 16–19: Rennes, Grenoble, Neuchâtel.",
      "February 21–25: Modena, Rome, a television slot on RAI's Tunnel, then two nights at the Palatrussardi in Milan.",
      "February 27: Ljubljana. Melora Creager had taken over on cello.",
    ],
    mentors: [{ name: "Melora Creager", photo: "/images/people/melora-creager.jpg", role: "Cello" }],
  },
  "1994-03": {
    id: "rome",
    events: [
      "March 1: Terminal 1 at Munich's disused Riem airport. His voice gave out and the set ended early — the last time Nirvana played with Kurt Cobain.",
      "That evening: bronchitis and severe laryngitis, and the rest of the tour postponed.",
      "March 3–4: in Rome, Love found him unconscious after champagne and Rohypnol. Five days in hospital; the tour was cancelled.",
      "March 18: Love called the Seattle police, who took away guns and pills.",
      "March 25: ten people, Novoselic and Dylan Carlson among them, staged an intervention.",
      "March 30: he checked into detox in Marina del Rey, and asked Carlson to buy him a shotgun the same day.",
    ],
  },
  "1994-04": {
    id: "april",
    events: [
      "April 1: he climbed the facility's six-foot wall and flew home to Seattle, a row from Duff McKagan.",
      "April 5: Kurt Cobain died at his house on Lake Washington Boulevard, of a self-inflicted shotgun wound. He was 27.",
      "April 6: Nirvana withdrew from Lollapalooza.",
      "April 8: an electrician found him in the greenhouse. MTV cleared its schedule; In Utero jumped from No. 72 to No. 27.",
      "April 10: about 7,000 gathered at Seattle Center, where Novoselic spoke and a tape of Love reading the note was played.",
      "The \"Pennyroyal Tea\" single, already pressed, was withdrawn.",
    ],
  },
  "1994-08": {
    id: "verse-chorus-verse",
    events: [
      "A double live album called Verse Chorus Verse was announced, and cancelled a week later. The Unplugged tapes went out instead.",
    ],
  },
  "1994-10": {
    id: "about-a-girl",
    events: [
      "October 24: \"About a Girl\", recorded acoustically at Unplugged and written for Tracy Marander six years earlier, was released as a single.",
      "Grohl booked six days at Robert Lang Studios and played every instrument himself on what became the first Foo Fighters album.",
    ],
  },
  "1994-11": {
    photos: [
      {
        src: "/images/moments/nirvana/cover-unplugged-in-new-york.jpg",
        alt: "MTV Unplugged in New York album cover",
        x: 0.38,
        y: 248,
        rotate: -6,
        width: 150,
      },
    ],
    id: "unplugged-album",
    events: [
      "November 1: MTV Unplugged in New York debuted at No. 1 with 310,500 copies — their biggest opening week.",
      "The Live! Tonight! Sold Out!! video followed, assembled largely from tapes Kurt had edited himself.",
    ],
  },

  // ─── Afterwards ───────────────────────────────────────────────────
  "1995-11": {
    photos: [
      {
        src: "/images/moments/nirvana/cover-singles-box.jpg",
        alt: "Singles box set cover",
        x: 0.44,
        y: 248,
        rotate: 4,
        width: 150,
      },
    ],
    id: "singles-box",
    events: ["November 6: the Singles box set."],
  },
  "1996-02": {
    id: "grammy",
    events: [
      "MTV Unplugged in New York won Best Alternative Music Performance — the only Grammy Nirvana ever won.",
    ],
  },
  "1996-10": {
    photos: [
      {
        src: "/images/moments/nirvana/cover-wishkah.jpg",
        alt: "From the Muddy Banks of the Wishkah album cover",
        x: 0.66,
        y: 248,
        rotate: -3,
        width: 150,
      },
      {
        src: "/images/moments/nirvana/young-street-bridge.jpg",
        alt: "Graffiti under the Young Street Bridge in Aberdeen, where it crosses the Wishkah",
        x: 0.28,
        y: 384,
        rotate: -4,
        width: 200,
      },
    ],
    id: "wishkah",
    events: [
      "October 1: From the Muddy Banks of the Wishkah, a live album of the loud version of the band, debuted at No. 1 — their third in a row.",
    ],
  },
  "1997": {
    id: "llc",
    events: [
      "Novoselic, Grohl and Love formed Nirvana LLC to hold the catalogue between them.",
    ],
  },
  "2001-10": {
    id: "lawsuit",
    events: [
      "A 45-track box set was announced, then blocked: Love sued to dissolve the LLC, arguing that Cobain was Nirvana. An injunction froze every unreleased tape. The others countersued to remove her.",
    ],
  },
  "2002-10": {
    id: "settlement",
    events: [
      "The case settled the day before trial.",
      "October 29: the Nirvana best-of appeared, led by \"You Know You're Right\" — the last thing they ever recorded, eight years in a vault. It debuted at No. 3.",
    ],
  },
  "2004-11": {
    id: "with-the-lights-out",
    events: [
      "November 23: With the Lights Out — three CDs and a DVD of demos, rehearsals and bedroom tapes, the box set the lawsuit had held up.",
    ],
  },
  "2005-11": {
    id: "sliver-box",
    events: [
      "November 1: Sliver: The Best of the Box.",
      "The Library of Congress added Nevermind to the National Recording Registry.",
    ],
  },
  "2006-04": {
    id: "primary-wave",
    events: [
      "Love sold a quarter of her stake in the catalogue to Primary Wave, reportedly for around $50 million, promising to stay \"tasteful and true to the spirit of Nirvana\".",
    ],
  },
  "2009-11": {
    id: "live-at-reading",
    events: [
      "November 3: Live at Reading finally released the 1992 set in full, alongside a twentieth-anniversary Bleach.",
    ],
  },
  "2011-09": {
    id: "nevermind-20",
    events: [
      "Nevermind turned twenty, with a deluxe box and the 1991 Paramount film restored from the original 16mm.",
    ],
  },
  "2012-12": {
    id: "sandy",
    events: [
      "December 12: Grohl, Novoselic and Smear backed Paul McCartney at the Concert for Sandy Relief, writing and premiering \"Cut Me Some Slack\" on the spot.",
    ],
  },
  "2013-07": {
    id: "safeco",
    events: [
      "July 19: the three of them played with McCartney at Safeco Field — their first hometown performance together in over fifteen years.",
    ],
  },
  "2013-09": {
    id: "in-utero-20",
    events: [
      "September 24: In Utero at twenty, with the Live and Loud film released in full.",
    ],
  },
  "2013-12": {
    id: "hall-announced",
    events: [
      "December 17: Nirvana were named to the Rock and Roll Hall of Fame's class of 2014, in their first year of eligibility.",
    ],
  },
  "2014-04": {
    id: "induction",
    events: [
      "April 10: inducted at the Barclays Center, twenty years and two days after Kurt was found. Novoselic, Grohl and Smear played four songs with Joan Jett, Kim Gordon, St. Vincent and Lorde taking a vocal each.",
      "They carried on at St. Vitus Bar the same night, with J Mascis and John McCauley, for anyone who could get in.",
      "Grohl thanked Aaron Burckhard, Dale Crover, Dan Peters and Chad Channing by name. Channing, not included in the induction, found out he wasn't by text message.",
      "April 19: \"Pennyroyal Tea\" was finally issued, for Record Store Day, twenty years late.",
    ],
  },
  "2016-02": {
    id: "beck",
    events: [
      "Novoselic and Grohl played Bowie's \"The Man Who Sold the World\" with Beck at Clive Davis's pre-Grammy party, a month after Bowie's death.",
    ],
  },
  "2018-10": {
    id: "cal-jam",
    events: [
      "The Cal Jam finale at Glen Helen Amphitheater turned into a reunion, with Joan Jett and John McCauley singing.",
    ],
  },
  "2020-01": {
    id: "elysium",
    events: [
      "An Art of Elysium benefit at the Hollywood Palladium, with Beck, St. Vincent, and Grohl's daughter Violet on vocals.",
    ],
  },
  "2021-09": {
    id: "nevermind-30",
    events: [
      "Nevermind at thirty: seventy unreleased live tracks and a Live in Amsterdam film, alongside the BBC's When Nirvana Came to Britain.",
    ],
  },
  "2023-02": {
    id: "lifetime",
    events: [
      "The Recording Academy gave Nirvana a Lifetime Achievement Award, accepted by Novoselic, Grohl and Smear.",
    ],
  },
  "2023-10": {
    id: "in-utero-30",
    events: [
      "October 27: In Utero at thirty, with the Great Western Forum and Seattle Center Arena shows from the end of 1993 included in full.",
    ],
  },
  "2025-01": {
    id: "fireaid",
    events: [
      "January 30: FireAid in Los Angeles — the first reunion in five years, with St. Vincent on \"Breed\", Kim Gordon on \"School\", Joan Jett on \"Territorial Pissings\" and Violet Grohl on \"All Apologies\".",
    ],
  },
  "2025-02": {
    id: "snl50",
    events: [
      "February 14: \"Smells Like Teen Spirit\" at the SNL50 homecoming concert, with Post Malone singing it.",
    ],
  },
}

export const nirvana = defineMonthlyLifeline({
  slug: "nirvana",
  name: "Nirvana",
  description:
    "Nirvana, month by month — Aberdeen bedrooms to the Rock and Roll Hall of Fame, 1987 to 1994 and after.",
  legend: [
    { type: "mentor", label: "Line-up" },
    { type: "met", label: "Collaborators" },
  ],
  originMonth: "1987-01",
  finalMonth: "1994-04",
  fill: { from: "1987-01", to: "1994-12" },
  milestones,
})
