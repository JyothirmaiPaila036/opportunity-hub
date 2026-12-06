/**
 * Raw dataset imported directly from CareerSwami Starter Kit (opportunities.csv).
 * Kept distinct from UI enrichment metadata so raw vs. working data remain
 * clearly distinguishable for Project 1 handover.
 */
export const RAW_OPPORTUNITIES = [
  { id: 1, title: 'Community poster', category: 'Design', mode: 'Remote', days: 7 },
  { id: 2, title: 'Library cleanup', category: 'Data', mode: 'Campus', days: 14 },
  { id: 3, title: 'Club website', category: 'Tech', mode: 'Remote', days: 21 },
  { id: 4, title: 'Event operations', category: 'Business', mode: 'Campus', days: 7 },
  { id: 5, title: 'Accessibility audit', category: 'Tech', mode: 'Remote', days: 10 },
  { id: 6, title: 'Newsletter', category: 'Design', mode: 'Remote', days: 7 },
];

/**
 * Working UI presentation metadata keyed by stable opportunity ID.
 * Supplies rich descriptions, deliverables, milestones, and readiness steps
 * without altering the core raw dataset fields (id, title, category, mode, days).
 */
export const OPPORTUNITY_ENRICHMENT = {
  1: {
    level: 'Beginner',
    weeklyHours: '4–5 hrs',
    hostTeam: 'Student Outreach Collective',
    summary:
      'Design a high-impact promotional poster series for the monthly student welcome mixer, formatted for both campus bulletin boards and social feeds.',
    context:
      'The outreach team needs a clear, accessible visual announcement that communicates date, venue, QR registration, and inclusive participation cues at a glance.',
    skills: ['Poster Layout', 'Typography', 'Color Contrast', 'Print Export'],
    deliverables: [
      'A3 print-ready poster PDF with 3mm bleed and crisp hierarchy',
      'Square social media adaptation (1080 × 1080 px) for club announcements',
      'Accessible alt-text summary and palette contrast check sheet',
    ],
    learningOutcomes: [
      'Structure visual hierarchy so key event details are readable from across a hallway',
      'Apply WCAG AA color contrast ratios to display headlines and body captions',
      'Prepare clean vector exports for both print shops and mobile screens',
    ],
    milestones: [
      {
        window: 'Days 1–2',
        task: 'Review copy brief, dimensions, and brand palette; sketch two thumbnail layouts.',
      },
      {
        window: 'Days 3–5',
        task: 'Build primary A3 poster draft, refine typography scale, and verify contrast.',
      },
      {
        window: 'Days 6–7',
        task: 'Adapt social square version, gather peer feedback, and export final assets.',
      },
    ],
    prepChecklist: [
      'Download event copy and logo lockup details',
      'Draft two wireframe grid options for readability',
      'Verify headline and caption contrast before final export',
    ],
  },
  2: {
    level: 'Beginner',
    weeklyHours: '5–6 hrs',
    hostTeam: 'Academic Commons & Archive Team',
    summary:
      'Audit, deduplicate, and standardize resource catalog entries for the engineering study wing so students can locate reference manuals accurately.',
    context:
      'Years of manual spreadsheets have introduced inconsistent ISBN formats, missing shelf tags, and duplicate edition entries across three reading rooms.',
    skills: ['Spreadsheet Cleanup', 'Data Validation', 'Metadata Tagging', 'QA Auditing'],
    deliverables: [
      'Normalized CSV catalog covering 450+ reference textbooks and lab manuals',
      'Duplicate-resolution log documenting merged or retired shelf records',
      'One-page naming convention guide for future student volunteers',
    ],
    learningOutcomes: [
      'Spot and fix inconsistent date, edition, and shelf-code formats systematically',
      'Document reproducible cleanup rules so teammates can audit changes safely',
      'Translate messy real-world records into structured, searchable tables',
    ],
    milestones: [
      {
        window: 'Days 1–4',
        task: 'Walk reading rooms on campus to inspect physical shelf codes against export.',
      },
      {
        window: 'Days 5–10',
        task: 'Normalize ISBNs, resolve duplicates, and apply standardized category tags.',
      },
      {
        window: 'Days 11–14',
        task: 'Spot-check 10% random sample on shelves and publish the style guide.',
      },
    ],
    prepChecklist: [
      'Review current shelf-labeling scheme in the study wing',
      'Back up raw catalog export before running deduplication',
      'Define standard column rules for ISBN, Edition, and Wing',
    ],
  },
  3: {
    level: 'Intermediate',
    weeklyHours: '6–8 hrs',
    hostTeam: 'Campus Builders Guild',
    summary:
      'Build a fast, mobile-first multi-section website for a student technology club featuring upcoming workshops, project showcases, and an officer directory.',
    context:
      'The club currently relies on scattered chat links for onboarding new members. A clean static React site will serve as their central public hub.',
    skills: ['React Components', 'Responsive CSS', 'Semantic HTML', 'Git Workflow'],
    deliverables: [
      'Responsive landing, events schedule, and showcase sections tested from 320px up',
      'Reusable EventCard and MemberProfile React components with clean props',
      'Deployment-ready Vite production build and concise README setup guide',
    ],
    learningOutcomes: [
      'Break a multi-section webpage into maintainable, reusable React components',
      'Use CSS Grid and Flexbox cleanly without horizontal overflow on small phones',
      'Run ESLint and Vite build checks to catch regressions before publishing',
    ],
    milestones: [
      {
        window: 'Days 1–6',
        task: 'Finalize sitemap, wireframe mobile/desktop views, and scaffold Vite components.',
      },
      {
        window: 'Days 7–15',
        task: 'Implement schedule filter, project showcase cards, and responsive styling.',
      },
      {
        window: 'Days 16–21',
        task: 'Run keyboard & mobile QA pass, fix ESLint warnings, and publish repo.',
      },
    ],
    prepChecklist: [
      'Gather club logo, workshop dates, and member bios',
      'Sketch 320px mobile layout before writing desktop grid CSS',
      'Verify every interactive button and navigation link via Tab key',
    ],
  },
  4: {
    level: 'Beginner',
    weeklyHours: '5–6 hrs',
    hostTeam: 'Student Entrepreneurship Cell',
    summary:
      'Coordinate venue logistics, check-in desk workflow, speaker timing cues, and post-event feedback collection for a 150-attendee campus career panel.',
    context:
      'Smooth operations keep speakers on schedule and eliminate entry bottlenecks during the 15-minute student check-in window between classes.',
    skills: ['Run-of-Show Planning', 'Check-in Flow', 'Stakeholder Comms', 'Risk Checklists'],
    deliverables: [
      'Minute-by-minute Run-of-Show timeline shared with speakers and volunteers',
      'Two-lane badge & QR check-in layout plan for the main auditorium lobby',
      'Post-event summary sheet capturing attendance metrics and attendee feedback',
    ],
    learningOutcomes: [
      'Sequence dependencies across venue AV, signage, catering, and registration',
      'Write calm, unambiguous escalation steps for live event day surprises',
      'Synthesize attendee feedback into actionable improvements for next semester',
    ],
    milestones: [
      {
        window: 'Days 1–2',
        task: 'Inspect auditorium lobby, confirm mic/AV setup, and draft volunteer shifts.',
      },
      {
        window: 'Days 3–5',
        task: 'Lock Run-of-Show schedule, brief check-in volunteers, and print signage.',
      },
      {
        window: 'Days 6–7',
        task: 'Execute live event check-in, manage stage cues, and compile debrief notes.',
      },
    ],
    prepChecklist: [
      'Confirm auditorium access times and microphone count',
      'Assign backup volunteer roles for registration desk peaks',
      'Prepare short 3-question QR feedback form for closing remarks',
    ],
  },
  5: {
    level: 'Intermediate',
    weeklyHours: '5–6 hrs',
    hostTeam: 'Digital Inclusion Lab',
    summary:
      'Evaluate a student portal prototype against WCAG 2.1 AA guidelines, documenting keyboard navigation gaps, contrast defects, and ARIA fixes.',
    context:
      'Several interactive filter bars and modal dialogs were shipped quickly without keyboard focus rings or descriptive labels for screen-reader users.',
    skills: ['WCAG 2.1 AA', 'Keyboard Testing', 'ARIA Semantics', 'Color Contrast'],
    deliverables: [
      'Prioritized issue tracker covering keyboard, focus order, contrast, and labels',
      'Before/after HTML & CSS code snippets demonstrating semantic button fixes',
      'Re-verification checklist confirming zero keyboard traps across viewports',
    ],
    learningOutcomes: [
      'Audit real interfaces using keyboard-only navigation (Tab, Shift+Tab, Enter)',
      'Distinguish when native HTML elements solve issues better than custom ARIA',
      'Write clear, actionable bug reports with reproduction steps and impact notes',
    ],
    milestones: [
      {
        window: 'Days 1–3',
        task: 'Run full keyboard walkthrough and automated contrast/heading inspection.',
      },
      {
        window: 'Days 4–7',
        task: 'Test screen-reader announcements, form labels, and dynamic live regions.',
      },
      {
        window: 'Days 8–10',
        task: 'Draft developer fix recommendations and compile final audit report.',
      },
    ],
    prepChecklist: [
      'Prepare keyboard test script covering every route and modal',
      'Check contrast ratios for text, borders, and focus outlines',
      'Verify every icon-only button has an explicit accessible name',
    ],
  },
  6: {
    level: 'Beginner',
    weeklyHours: '3–4 hrs',
    hostTeam: 'Campus Editorial & Media Desk',
    summary:
      'Craft a modular weekly email newsletter template highlighting student spotlights, project deadlines, and workshop recaps with crisp mobile readability.',
    context:
      'Over 70% of students read campus updates on phones between lectures, so single-column scannability and clear section dividers are essential.',
    skills: ['Email Layout', 'Visual Rhythm', 'Microcopy', 'Responsive Preview'],
    deliverables: [
      'Reusable 3-section newsletter layout (Lead Story, Quick Deadlines, Spotlight)',
      'Header banner graphic and consistent typographic scale for mobile screens',
      'Pre-send QA checklist covering plain-text fallback, link labels, and alt text',
    ],
    learningOutcomes: [
      'Design scannable editorial blocks tailored for narrow mobile viewports',
      'Pair concise microcopy with clear call-to-action links (avoiding generic text)',
      'Test layout consistency across light-mode and dark-mode email clients',
    ],
    milestones: [
      {
        window: 'Days 1–2',
        task: 'Outline section cadence, gather issue stories, and sketch mobile hierarchy.',
      },
      {
        window: 'Days 3–5',
        task: 'Design header graphic, style content blocks, and refine link typography.',
      },
      {
        window: 'Days 6–7',
        task: 'Preview on 375px phone screens, proofread copy, and export final template.',
      },
    ],
    prepChecklist: [
      'Collect verified dates and descriptive link titles for all spotlights',
      'Check body font size (>= 15px) and line spacing for mobile reading',
      'Add descriptive alt text to header and spotlight visuals',
    ],
  },
};

export const OPPORTUNITIES = RAW_OPPORTUNITIES.map((rawItem) => ({
  ...rawItem,
  ...(OPPORTUNITY_ENRICHMENT[rawItem.id] ?? {}),
}));

/**
 * Allowed category filter options (in display order).
 */
export const CATEGORIES = ['All', 'Design', 'Data', 'Tech', 'Business'];

/**
 * Delivery mode filter options.
 */
export const MODES = ['All', 'Remote', 'Campus'];

/**
 * Skill level filter options.
 */
export const LEVELS = ['All', 'Beginner', 'Intermediate'];
