import type { DailyThought, PosterEdition, WeeklyReportItem } from '../types/editorial';

export const WEEKLY_MATCH_REPORTS: WeeklyReportItem[] = [
  {
    id: 'wk-pg-sr-vb-senior-night',
    tag: 'CAMPUS SPORTS · SENIOR NIGHT',
    summary: 'Point Grey Senior Volleyball celebrate Senior Night with a 2–1 home win over University Hill on Oct 29 — 4-frame gallery by Lyna Hu',
    articleId: 'campus-pg-sr-vb-senior-night',
  },
  {
    id: 'wk-pg-sr-vb-kitsilano',
    tag: 'CAMPUS SPORTS · OCT 27',
    summary: 'Point Grey Senior Volleyball battle 3A Kitsilano to a tight 1–2 finish at home — 3-frame net gallery by Lyna Hu',
    articleId: 'campus-pg-sr-vb-kitsilano',
  },
  {
    id: 'wk-pg-sr-vb-churchill',
    tag: 'CAMPUS SPORTS · OCT 20',
    summary: 'Point Grey Senior Volleyball vs. Winston Churchill (0–2) in the home gym — 3-frame net gallery by Lyna Hu',
    articleId: 'campus-pg-sr-vb-churchill',
  },
  {
    id: 'wk-pg-vantech-field-hockey',
    tag: 'CAMPUS SPORTS · OCT 19',
    summary: 'Point Grey Girls Field Hockey edge Vancouver Technical 1–0 in golden-hour home action — 4-frame gallery by Lyna Hu',
    articleId: 'campus-pg-vantech-field-hockey',
  },
  {
    id: 'wk-pg-field-hockey-bela',
    tag: 'CAMPUS SPORTS · FIELD HOCKEY',
    summary: 'Captain’s stride, steel-cage focus & helmet double exposure: Point Grey Girls Field Hockey — 4-frame gallery by Bela Hartmann',
    articleId: 'campus-pg-field-hockey-bela',
  },
  {
    id: 'wk-pg-stuco-pumpkin-pie',
    tag: 'CAMPUS EVENTS · OCT 26',
    summary: 'Point Grey StuCo Halloween Week Pumpkin Pie Eating Contest fills the auditorium stage — 4-frame gallery by Lyna Hu',
    articleId: 'campus-pg-stuco-pumpkin-pie',
  },
  {
    id: 'wk-pg-stuco-fall-fiesta',
    tag: 'CAMPUS EVENTS · OCT 29',
    summary: 'Greyhound mascot, handmade Halloween cornhole & volunteer smiles at Point Grey StuCo’s Fall Fiesta — 5-frame gallery by Lyna Hu',
    articleId: 'campus-pg-stuco-fall-fiesta',
  },
  {
    id: 'wk-pg-magee-soccer',
    tag: 'CAMPUS SPORTS · OCT 15',
    summary: 'Point Grey Boys Soccer edge Magee 2–2 (11–10 pens) under golden autumn light — 4-frame gallery by Bela Hartmann',
    articleId: 'campus-pg-magee-soccer',
  },
  {
    id: 'wk-pg-pw-soccer',
    tag: 'CAMPUS SPORTS · OCT 22',
    summary: 'Point Grey Boys Soccer hold Prince of Wales 0–0 in regulation before falling 2–4 on pens — 4-frame gallery by Lyna Hu',
    articleId: 'campus-pg-pw-soccer',
  },
  {
    id: 'wk-pg-churchill-jr-volleyball',
    tag: 'CAMPUS SPORTS · JR VOLLEYBALL',
    summary: 'Point Grey Junior Girls Volleyball vs. Winston Churchill (0–2) on Oct 20 — 4-frame home gym gallery by Lyna Hu',
    articleId: 'campus-pg-churchill-jr-volleyball',
  },
  {
    id: 'wk-pg-uhill-volleyball',
    tag: 'CAMPUS SPORTS · VOLLEYBALL',
    summary: 'Point Grey Volleyball top University Hill 2–1 on Oct 29 — 5-frame home gallery by Bela Hartmann',
    articleId: 'campus-pg-uhill-volleyball',
  },
  {
    id: 'wk-pgvb-posters',
    tag: 'STORMFRAME · PG VOLLEYBALL',
    summary: 'Five new Point Grey Senior Boys Volleyball posters added to STORMFRAME — Poster Design by Thien Lieu, Photography by Bela Hartmann',
    scrollToFolio: true,
  },
  {
    id: 'wk-pg-templeton-soccer',
    tag: 'CAMPUS SPORTS · SOCCER',
    summary: 'Lukia Edmiidz hits an acrobatic opening side-volley wonder goal before Point Grey fall 3–4 to Templeton in a home comeback thriller (4-frame gallery)',
    articleId: 'campus-pg-templeton-soccer',
  },
  {
    id: 'wk-pg-cs-club-2026-27',
    tag: 'CAMPUS LIFE · CS CLUB',
    summary: 'Point Grey Computer Science Club 2026/27: Full-squad lab group portraits (Photo by Bruce Guo)',
    articleId: 'campus-cs-club-2026-27',
  },
  {
    id: 'wk-vfc-irving-retirement',
    tag: 'BREAKING · VANCOUVER FC',
    summary: 'BREAKING: Inaugural Vancouver FC captain & #1 goalkeeper Callum Irving announces retirement after 120 club appearances — our visual tribute',
    articleId: 'pro-vfc-callum-irving-retirement',
  },
  {
    id: 'wk-vfc-3-3-thriller',
    tag: 'CPL · 3–3 THRILLER',
    summary: 'Equalizer, 90+2’ winner, 90+7’ heartbreak: 6-frame misty night report from Vancouver FC’s wild 3–3 draw at Willoughby Community Park',
    articleId: 'pro-vfc-inter-toronto-3-3',
  },
  {
    id: 'wk-beijing-gongti',
    tag: 'CITYSCAPES · BEIJING',
    summary: 'Beijing Workers’ Stadium (工体): Backlit bronze banner silhouette against breaking storm clouds in salute to the great working class',
    articleId: 'city-beijing-workers-stadium',
  },
  {
    id: 'wk-bc-lions-redblacks',
    tag: 'BC LIONS · CFL',
    summary: 'Collision under the dome: 7-frame field report from BC Lions vs. Ottawa REDBLACKS at BC Place',
    articleId: 'pro-bc-lions-redblacks',
  },
  {
    id: 'wk-1',
    tag: 'UBC SOCCER',
    summary: 'UBC Thunderbirds open home slate with 2–0 shutout over UFV Cascades at Thunderbird Stadium',
    articleId: 'school-lead',
  },
  {
    id: 'wk-vfc',
    tag: 'VANCOUVER FC',
    summary: 'Vancouver FC close home regular season with 2–1 win over Halifax Wanderers under Langley floodlights (Photo by Tiger Zhao)',
    articleId: 'pro-vancouver-fc-finale',
  },
  {
    id: 'wk-whitecaps-march',
    tag: 'WHITECAPS · MLS PLAYOFFS',
    summary: 'Southsiders, Rain City Brigade & The Sisters march from Dublin Calling to BC Place before Vancouver Whitecaps FC’s 2–0 Round One playoff win',
    articleId: 'pro-whitecaps-playoff-march',
  },
  {
    id: 'wk-whitecaps-march-amber',
    tag: 'WHITECAPS · AMBER HAO',
    summary: 'Megaphones, twin blue-and-white smoke & Granville dusk: 5-frame street-level Whitecaps playoff march essay by Amber Hao',
    articleId: 'pro-whitecaps-march-amber-hao',
  },
  {
    id: 'wk-canadians-g2',
    tag: 'CANADIANS · SEP 9',
    summary: 'Vancouver Canadians walk off Eugene 5–4 in 10 innings at Nat Bailey Stadium to take a 2–0 playoff series lead (6-frame gallery)',
    articleId: 'pro-vancouver-canadians-g2',
  },
  {
    id: 'wk-canadians-aug14',
    tag: 'CANADIANS · AUG 14',
    summary: 'Down to the final out before 5,750 fans at Nat Bailey Stadium: Vancouver Canadians battle Tri-City Dust Devils to a 4–5 finish (5-frame gallery)',
    articleId: 'pro-vancouver-canadians-aug14',
  },
  {
    id: 'wk-canadians-tricity',
    tag: 'CANADIANS · AUG 13',
    summary: 'Vancouver Canadians erupt late behind Maddox Latta’s 3-run homer and Max Viera’s grand slam to rout Tri-City Dust Devils 14–4 at Nat Bailey Stadium',
    articleId: 'pro-vancouver-canadians-tricity',
  },
  {
    id: 'wk-vfc-supra',
    tag: 'CPL · SEP 6',
    summary: 'Vancouver FC rally from 2–0 down to beat FC Supra du Québec 3–2 in Langley behind Lys Mousset and Thierno Bah’s 72nd-minute winner',
    articleId: 'pro-vancouver-fc-supra',
  },
  {
    id: 'wk-vfc-pacific',
    tag: 'CPL · AUG 14',
    summary: 'Terran Campbell’s 87th-minute equalizer secures a 1–1 Salish Sea Derby draw for Vancouver FC against Pacific FC in Langley',
    articleId: 'pro-vancouver-fc-pacific',
  },
  {
    id: 'wk-vfc-ottawa',
    tag: 'CPL · AUG 1',
    summary: 'Vancouver FC defeat Atlético Ottawa 3–1 in Langley behind Amissi, Mousset (pen), and Pecile first-half goals',
    articleId: 'pro-vancouver-fc-ottawa',
  },
  {
    id: 'wk-2',
    tag: 'VANCOUVER RISE FC',
    summary: 'NSL Playoff Semifinal Leg 1 at Swangard: 4-frame touchline study from Vancouver Rise FC vs. Montréal Roses FC (0–3)',
    articleId: 'hero-stanford-sideline',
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
  kicker: '无限进步 · Infinite Progress Print Folio — Tribute to Mediastorm (影视飓风)',
  tagline: 'Kinetic Light, Precision Grids & Infinite Visual Progress',
  description:
    'Named in tribute to Mediastorm (影视飓风) and Tim Pan’s philosophy of 无限进步 (Infinite Progress), STORMFRAME pairs the kinetic energy of Pacific sports with relentless pixel-level craft—translating Point Grey Secondary’s best athletic and Vancouver frames into minimalist A2 gallery posters.',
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
    dimensions: '4:5 · 1080 × 1350 px Digital & Print Edition',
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
    dimensions: '4:5 · 1080 × 1350 px Digital & Print Edition',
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
    dimensions: '4:5 · 1080 × 1350 px Digital & Print Edition',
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
    dimensions: '4:5 · 1080 × 1350 px Digital & Print Edition',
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
    dimensions: '4:5 · 1080 × 1350 px Digital & Print Edition',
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
    dimensions: '4:5 · 1280 × 1600 px Digital & Print Edition',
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
