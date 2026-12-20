import type { DailyThought, PosterEdition, WeeklyReportItem } from '../types/editorial';

export const WEEKLY_MATCH_REPORTS: WeeklyReportItem[] = [
  {
    id: 'wk-vfc-irving-retirement',
    tag: 'PHOTO TRIBUTE · VANCOUVER FC',
    summary: 'Callum Irving retires after 120 appearances as Vancouver FC’s inaugural captain (Nov 12)',
    articleId: 'pro-vfc-callum-irving-retirement',
  },
  {
    id: 'wk-2',
    tag: 'NSL SEMIFINAL · NOV 1',
    summary: 'Montréal beats Vancouver Rise 3–0 in semifinal opener at Swangard Stadium',
    articleId: 'hero-stanford-sideline',
  },
  {
    id: 'wk-pg-sr-vb-senior-night',
    tag: 'CAMPUS SPORTS · OCT 29',
    summary: 'Point Grey defeats University Hill 2–1 on Oct 29 Senior Night — 4-frame gallery by Lyna Hu',
    articleId: 'campus-pg-sr-vb-senior-night',
  },
  {
    id: 'wk-pg-stuco-fall-fiesta',
    tag: 'CAMPUS EVENTS · OCT 29',
    summary: 'Point Grey StuCo wraps Halloween Week with Oct 29 Fall Fiesta — 5-frame gallery by Lyna Hu',
    articleId: 'campus-pg-stuco-fall-fiesta',
  },
  {
    id: 'wk-pg-sr-vb-kitsilano',
    tag: 'CAMPUS SPORTS · OCT 27',
    summary: 'Point Grey pushes 3A Kitsilano to three sets in 1–2 home loss — 3-frame gallery by Lyna Hu',
    articleId: 'campus-pg-sr-vb-kitsilano',
  },
  {
    id: 'wk-vfc-3-3-draw',
    tag: 'CPL · SEP 23',
    summary: 'Inter Toronto equalizes in stoppage time (90+7′) as Vancouver FC draws 3–3 in Langley',
    articleId: 'pro-vfc-inter-toronto-3-3',
  },
  {
    id: 'wk-canadians-g2',
    tag: 'CANADIANS · SEP 9',
    summary: 'Vancouver Canadians walk off Eugene 5–4 in 10 innings at Nat Bailey Stadium',
    articleId: 'pro-vancouver-canadians-g2',
  },
  {
    id: 'wk-pgvb-posters',
    tag: 'STORMFRAME · POSTERS',
    summary: 'Six graphic poster editions (SF-01 to SF-06) featuring photography by Bela Hartmann and design by Thien Lieu',
    scrollToFolio: true,
  },
];

export const THOUGHTS_OF_THE_DAY: DailyThought[] = [
  {
    id: 'tim-pan-infinite-progress',
    quote:
      'Infinite progress is never about waiting for better gear—it is about obsessing over the next frame until clarity becomes a habit.',
    originalMotto: '无限进步',
    author: 'Tim Pan (潘天鸿)',
    role: 'Founder, Mediastorm (影视飓风)',
    context: 'Newsroom Ethos',
  },
  {
    id: 'tim-pan-light-and-patience',
    quote:
      'A single decisive frame earns its weight through a hundred quiet tests before the whistle ever blows.',
    originalMotto: '用画面讲好每一个故事',
    author: 'Tim Pan (潘天鸿)',
    role: 'Founder, Mediastorm (影视飓风)',
    context: 'Field Production Notes',
  },
  {
    id: 'muller-brockmann-grid',
    quote:
      'Order in typography and photography does not restrain emotion; it gives the decisive moment room to breathe.',
    author: 'Josef Müller-Brockmann',
    role: 'Swiss Graphic Designer',
    context: 'Print & Grid Discipline',
  },
  {
    id: 'cartier-bresson-geometry',
    quote:
      'To take a photograph is to align the head, the eye, and the heart on the same axis before the geometry dissolves.',
    author: 'Henri Cartier-Bresson',
    role: 'Co-Founder, Magnum Photos',
    context: 'Sideline Discipline',
  },
];

export const POSTER_ARCHIVE_META = {
  codeName: 'STORMFRAME',
  kicker: 'STORMFRAME · Editorial Poster Series',
  tagline: 'Sports Photography & Graphic Poster Editions',
  description:
    'STORMFRAME pairs matchday photography with Swiss-inspired display typography across six 4:5 digital poster editions (SF-01 to SF-06). Where print editions are produced separately, paper stock and trim dimensions are listed alongside the digital plate spec.',
};

export const POSTER_EDITIONS: PosterEdition[] = [
  {
    id: 'sf-pgvb-01-focus',
    editionCode: 'SF-01',
    title: 'FOCUS — SET. (29.10.26)',
    subtitle: 'Crisp editorial typography meets mid-air setting precision for Point Grey Senior Boys Volleyball.',
    category: 'PG Senior Boys Volleyball · Poster',
    imageUrl: '/assets/aistudio/FOCUS_70d1ce9e.png',
    imageAlt:
      'Point Grey Senior Boys Volleyball poster titled FOCUS SET 29.10.26 designed by Thien Lieu with photography by Bela Hartmann, featuring a setter rising out of a horizontal net strip toward a floating volleyball inside bold navy typography',
    preserveFullPlate: true,
    designer: 'Thien Lieu',
    photographer: 'Bela Hartmann',
    location: 'Point Grey Secondary Main Gym · Vancouver',
    year: '2026',
    dimensions: 'Digital preview: 4:5 (1080 × 1350 px)',
    previewAspect: '4:5',
    printSpec: 'Print edition (on request): 4:5 trim crop on 300 gsm matte cotton rag',
    paperStock: '300 gsm Matte Gallery Cotton Rag',
    cameraSpec: 'Photo by Bela Hartmann · Design by Thien Lieu',
    editionRun: 'PG Senior Boys Volleyball · 2026 Matchday Series',
    backgroundStory: [
      'Created for the Point Grey Secondary Senior Boys Volleyball 2026 season, FOCUS distills the quiet split-second before a rally erupts into pure editorial restraint. Bela Hartmann’s courtside photograph freezes the setter’s upturned hands and locked gaze right beneath the tape as the volleyball hangs weightless overhead.',
      'Designer Thien Lieu slices the gym action into a tight panoramic net band and lets the setter’s fingertips break cleanly out of the frame into the bowl of the letter “C”—turning the floating ball into a natural typographic punctuation mark between “29.10.26”, “FOCUS”, and “SET.”.',
    ],
    designNotes:
      'Deep Point Grey navy headline on generous off-white negative space; dimensional subject cutout bridges the horizontal photographic window and display type.',
  },
  {
    id: 'sf-pgvb-02-hounds-united',
    editionCode: 'SF-02',
    title: 'HOUNDS UNITED — Team Manifesto',
    subtitle: 'Full-squad Point Grey Senior Boys Volleyball portrait framed by bold varsity typography, the PG crest, and a unity statement.',
    category: 'PG Senior Boys Volleyball · Poster',
    imageUrl: '/assets/aistudio/h_3d169512.png',
    imageAlt:
      'Point Grey Senior Boys Volleyball poster titled HOUNDS UNITED designed by Thien Lieu with photography by Bela Hartmann, pairing the full team portrait and PG crest with an editorial unity manifesto and foreground player cutout',
    preserveFullPlate: true,
    designer: 'Thien Lieu',
    photographer: 'Bela Hartmann',
    location: 'Point Grey Secondary · Vancouver',
    year: '2026',
    dimensions: 'Digital preview: 4:5 (1080 × 1350 px)',
    previewAspect: '4:5',
    printSpec: 'Print edition (on request): 4:5 trim crop on 300 gsm matte cotton rag',
    paperStock: '300 gsm Matte Gallery Cotton Rag',
    cameraSpec: 'Photo by Bela Hartmann · Design by Thien Lieu',
    editionRun: 'PG Senior Boys Volleyball · 2026 Team Series',
    backgroundStory: [
      'Built around Bela Hartmann’s candid full-roster group photograph, HOUNDS UNITED captures the camaraderie of Point Grey Senior Boys Volleyball—arm-over-shoulder smiles, navy jerseys (#22, #17, #7, #4, #6, #10), and the shared energy of a team pushing deep into the Vancouver playoff run.',
      'Thien Lieu layers the rounded squad frame right in front of monumental “HOUNDS UNITED” display lettering, anchors the right margin with the classic Point Grey emblem, and pairs a foreground player silhouette with a crisp manifesto on putting team cohesion ahead of individual ego.',
    ],
    designNotes:
      'Editorial zine layout balancing layered portraiture, varsity navy bars, hand-drawn orbital line accents, and micro-set manifesto copy.',
  },
  {
    id: 'sf-pgvb-03-grounded',
    editionCode: 'SF-03',
    title: 'GROUNDED. — 2026 Huddle & Court Study',
    subtitle: 'Split-panel deep navy and monochrome study pairing a joyful mid-match team huddle with court-level sneaker texture.',
    category: 'PG Senior Boys Volleyball · Poster',
    imageUrl: '/assets/aistudio/HOPE_b976a33c.png',
    imageAlt:
      'Point Grey Senior Boys Volleyball poster titled GROUNDED 2026 designed by Thien Lieu with photography by Bela Hartmann, splitting a deep navy upper panel with a monochrome team huddle portrait over a court-level sneaker close-up',
    preserveFullPlate: true,
    designer: 'Thien Lieu',
    photographer: 'Bela Hartmann',
    location: 'Point Grey Secondary · Vancouver',
    year: '2026',
    dimensions: 'Digital preview: 4:5 (1080 × 1350 px)',
    previewAspect: '4:5',
    printSpec: 'Print edition (on request): 4:5 trim crop on 300 gsm matte cotton rag',
    paperStock: '300 gsm Matte Gallery Cotton Rag',
    cameraSpec: 'Photo by Bela Hartmann · Design by Thien Lieu',
    editionRun: 'PG Senior Boys Volleyball · Oct 29, 2026 Edition',
    backgroundStory: [
      'Shot on October 29, 2026 by Bela Hartmann, GROUNDED. contrasts two intimate vantage points of Point Grey Senior Boys Volleyball: the warmth of a mid-match team huddle up top and the quiet grit of court shoes planted on hardwood below.',
      'Thien Lieu divides the poster cleanly down the middle—framing the black-and-white huddle square inside a calm field of Point Grey navy accented by cropped “20 / 26” numerals and vertical credits, while oversized white “GRO” letterforms weave behind foreground legs and Mizuno socks to anchor “GROUNDED.”.',
    ],
    designNotes:
      '50/50 split graphic architecture uniting minimalist Swiss vertical micro-type with atmospheric depth-of-field foreground masking.',
  },
  {
    id: 'sf-pgvb-04-zones-day-1',
    editionCode: 'SF-04',
    title: 'ZONES DAY 1 RESULTS — Airborne Geometric Study',
    subtitle: 'Textured cobalt arcs and hexagonal mesh patterns frame a Point Grey spiker suspended in full mid-air extension.',
    category: 'PG Senior Boys Volleyball · Poster',
    imageUrl: '/assets/aistudio/ZONES_DAY_1_RESULTS_b2a9ccec.png',
    imageAlt:
      'Point Grey Senior Boys Volleyball poster titled ZONES DAY 1 RESULTS designed by Thien Lieu with photography by Bela Hartmann, showing an airborne Greyhounds player preparing to spike in front of textured cobalt geometric arcs and honeycomb patterns',
    preserveFullPlate: true,
    designer: 'Thien Lieu',
    photographer: 'Bela Hartmann',
    location: 'Vancouver Zones Championship · Day 1',
    year: '2026',
    dimensions: 'Digital preview: 4:5 (1080 × 1350 px)',
    previewAspect: '4:5',
    printSpec: 'Print edition (on request): 4:5 trim crop on 300 gsm matte cotton rag',
    paperStock: '300 gsm Matte Gallery Cotton Rag',
    cameraSpec: 'Photo by Bela Hartmann · Design by Thien Lieu',
    editionRun: 'PG Senior Boys Volleyball · Zones Playoff Series',
    backgroundStory: [
      'Issued for Day 1 of the Zones tournament, this poster isolates Bela Hartmann’s peak-elevation attack photograph—freezing a Point Grey Senior Boys Volleyball spiker hanging in mid-air with his right hitting arm fully cocked back above the court.',
      'Thien Lieu builds a rhythmic modular mosaic of textured cerulean, cobalt, and ice-blue quarter-circles overlaid with fine hexagonal volleyball-net geometry, echoing both mid-century Swiss poster craft and the explosive verticality of the jump.',
    ],
    designNotes:
      'Riso-textured cobalt and sky-blue modular arcs paired with delicate white hexagonal linework and a subtle drop shadow emphasizing elevation.',
  },
  {
    id: 'sf-pgvb-05-fifth-in-cities',
    editionCode: 'SF-05',
    title: '5TH IN CITIES — Championship Finish',
    subtitle: 'Warm monochrome print-style poster celebrating Point Grey Senior Boys Volleyball’s 5th-place city finish with the leaping Greyhound emblem.',
    category: 'PG Senior Boys Volleyball · Poster',
    imageUrl: '/assets/aistudio/FIFTH_cbbc517a.png',
    imageAlt:
      'Point Grey Senior Boys Volleyball poster titled 5TH IN CITIES designed by Thien Lieu with photography by Bela Hartmann, featuring bold charcoal block typography, the leaping Greyhound mark, and an airborne volleyball player silhouette on warm cream stock',
    preserveFullPlate: true,
    designer: 'Thien Lieu',
    photographer: 'Bela Hartmann',
    location: 'Vancouver City Championships',
    year: '2026',
    dimensions: 'Digital preview: 4:5 (1080 × 1350 px)',
    previewAspect: '4:5',
    printSpec: 'Print edition (on request): 4:5 trim crop on 300 gsm warm archival cream stock',
    paperStock: '300 gsm Warm Archival Cream Stock',
    cameraSpec: 'Photo by Bela Hartmann · Design by Thien Lieu',
    editionRun: 'PG Senior Boys Volleyball · 2026 City Finals Edition',
    backgroundStory: [
      'Commemorating Point Grey Senior Boys Volleyball’s hard-earned 5th-place finish at the Vancouver City Championships, this poster turns Bela Hartmann’s dramatic full-extension jump photograph into a sculptural monochrome centerpiece.',
      'Thien Lieu constructs a bold Swiss-inspired typographic wall—“5TH”, geometric navy capsules, the signature leaping Point Grey Greyhound, “IN”, and towering “CITIES” letterforms—printed against warm archival cream with a crisp outer hairline border so the arching player cuts straight across every horizontal register.',
    ],
    designNotes:
      'Two-tone charcoal-navy and warm cream palette with sepia-neutral photographic toning and interlocking typographic blocks.',
  },
  {
    id: 'sf-pgfh-06-double-exposure',
    editionCode: 'SF-06',
    title: 'BEYOND THE CAGE — #22 Double Exposure',
    subtitle: 'High-key double-exposure art print blending Point Grey #22 striding onto sunlit turf into the translucent silhouette of a Mazon goalkeeper helmet.',
    category: 'PG Girls Field Hockey · Poster',
    imageUrl: '/assets/aistudio/_____20261128211544_1620_19_03eea5ea.jpg',
    imageAlt:
      'Point Grey Girls Field Hockey double-exposure poster by Bela Hartmann blending white-jersey player number 22 walking across sunlit green turf into an oversized translucent Mazon goalkeeper helmet against pure white space',
    preserveFullPlate: true,
    photographer: 'Bela Hartmann',
    location: 'Point Grey Secondary Turf · Vancouver',
    year: '2026',
    dimensions: 'Digital preview: 4:5 (1280 × 1600 px)',
    previewAspect: '4:5',
    printSpec: 'Print edition (on request): 4:5 trim crop on 300 gsm matte cotton rag',
    paperStock: '300 gsm Matte Gallery Cotton Rag',
    cameraSpec: 'Photography & Double Exposure by Bela Hartmann',
    editionRun: 'PG Girls Field Hockey · 2026 Visual Folio',
    backgroundStory: [
      'Created by Point Grey photographer Bela Hartmann during Girls Field Hockey home turf coverage, BEYOND THE CAGE merges two contrasting scales of matchday poise into a single sculptural composition.',
      'Against an expansive field of pure white negative space, Greyhounds #22 walks toward sunlit green turf with stick in hand, seamlessly framed inside the translucent charcoal shell and steel face cage of an oversized Mazon goalkeeper helmet.',
    ],
    designNotes:
      'High-key white negative space with layered double-exposure masking, pairing crisp sunlit turf greens with muted slate helmet tones in a clean 4:5 gallery plate.',
  },
];
