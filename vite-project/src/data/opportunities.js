/**
 * 12 curated CareerSwami student opportunities (3 per category: Design, Data, Tech, Business).
 * Preserves the original 6 core opportunities (IDs 1–6) and adds 6 complementary
 * campus and remote student projects (IDs 7–12) with rich briefs, deliverables,
 * skills, milestones, and preparation checklists.
 */
export const OPPORTUNITIES = [
  {
    id: 1,
    title: 'Community poster',
    category: 'Design',
    mode: 'Remote',
    days: 7,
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
  {
    id: 2,
    title: 'Library cleanup',
    category: 'Data',
    mode: 'Campus',
    days: 14,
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
  {
    id: 3,
    title: 'Club website',
    category: 'Tech',
    mode: 'Remote',
    days: 21,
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
  {
    id: 4,
    title: 'Event operations',
    category: 'Business',
    mode: 'Campus',
    days: 7,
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
  {
    id: 5,
    title: 'Accessibility audit',
    category: 'Tech',
    mode: 'Remote',
    days: 10,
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
  {
    id: 6,
    title: 'Newsletter',
    category: 'Design',
    mode: 'Remote',
    days: 7,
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
  {
    id: 7,
    title: 'Wayfinding icon set',
    category: 'Design',
    mode: 'Campus',
    days: 12,
    level: 'Beginner',
    weeklyHours: '4–5 hrs',
    hostTeam: 'Student Union & Facilities Office',
    summary:
      'Create a unified 16-icon signage system for study pods, accessibility ramps, quiet zones, and bike docks across the Student Union building.',
    context:
      'First-year visitors struggle to distinguish quiet study rooms from collaborative labs because existing floor signs mix three inconsistent icon styles.',
    skills: ['Icon Grids', 'SVG Vectors', 'Signage Clarity', 'Visual Systems'],
    deliverables: [
      '16 pixel-aligned vector icons built on a uniform 24px grid and 2px stroke',
      'Light and dark corridor placard mockups tested at hallway viewing distance',
      'Component specification sheet detailing minimum scale and clear-space rules',
    ],
    learningOutcomes: [
      'Maintain consistent stroke weight, corner radius, and optical balance across icons',
      'Walk physical corridors to validate sign legibility under varied lighting',
      'Deliver clean, optimized SVGs free of redundant transform groups',
    ],
    milestones: [
      {
        window: 'Days 1–4',
        task: 'Walk Student Union floors, inventory needed labels, and sketch symbol concepts.',
      },
      {
        window: 'Days 5–9',
        task: 'Vectorize all 16 symbols on a shared grid and test corridor printouts.',
      },
      {
        window: 'Days 10–12',
        task: 'Incorporate student comprehension test feedback and package final SVG kit.',
      },
    ],
    prepChecklist: [
      'Confirm list of 16 high-traffic union zones with facilities coordinator',
      'Set up a strict 24×24px keyline template before drawing icons',
      'Test printed icon drafts with 5 unfamiliar students for instant recognition',
    ],
  },
  {
    id: 8,
    title: 'Student survey metrics',
    category: 'Data',
    mode: 'Remote',
    days: 10,
    level: 'Intermediate',
    weeklyHours: '5–6 hrs',
    hostTeam: 'Campus Student Life Analytics',
    summary:
      'Clean and summarize 600 anonymized student feedback responses on club timing, workshop formats, and mentoring preferences into clear visual insights.',
    context:
      'Open-ended text replies and duplicate timestamp rows make it hard for student leaders to spot why attendance drops during mid-semester.',
    skills: ['Survey Aggregation', 'Chart Selection', 'Insight Writing', 'CSV Cleaning'],
    deliverables: [
      'Cleaned dataset with standardized multi-select tags and zero duplicate entries',
      'Executive summary deck featuring 5 accessible, high-contrast summary charts',
      'Actionable scheduling recommendations backed by participation percentages',
    ],
    learningOutcomes: [
      'Normalize multi-select survey responses without losing edge-case replies',
      'Choose honest chart types and clear axis labels instead of cluttered visuals',
      'Communicate quantitative findings concisely for non-technical club leads',
    ],
    milestones: [
      {
        window: 'Days 1–3',
        task: 'Inspect raw survey export, handle blank values, and remove test submissions.',
      },
      {
        window: 'Days 4–7',
        task: 'Group open-ended comments into themes and calculate response breakdowns.',
      },
      {
        window: 'Days 8–10',
        task: 'Build summary charts, verify every total, and publish recommendation brief.',
      },
    ],
    prepChecklist: [
      'Verify survey file contains zero personally identifiable student info',
      'Document how partial or skipped questions will be counted',
      'Cross-check chart percentages against raw row totals',
    ],
  },
  {
    id: 9,
    title: 'Makerspace inventory',
    category: 'Data',
    mode: 'Campus',
    days: 18,
    level: 'Beginner',
    weeklyHours: '4–5 hrs',
    hostTeam: 'Engineering Makerspace Lab',
    summary:
      'Build a structured hardware checkout and consumable stock sheet for 3D printers, microcontrollers, soldering kits, and safety gear in the student lab.',
    context:
      'Lab mentors currently track resistor packs and loaner boards on clipboards, causing unexpected stockouts right before project demo week.',
    skills: ['Asset Tagging', 'Stock Auditing', 'Condition Logs', 'Sheet Formulas'],
    deliverables: [
      'Categorized inventory workbook covering 200+ tools, kits, and consumables',
      'Automated low-stock alert thresholds and reorder lead-time columns',
      'QR shelf-bin label templates aligned with lab cabinet bays',
    ],
    learningOutcomes: [
      'Design clean relational IDs linking equipment kits to shelf locations',
      'Apply conditional formatting and lookup formulas to flag overdue checkouts',
      'Verify digital records against physical lab drawers systematically',
    ],
    milestones: [
      {
        window: 'Days 1–6',
        task: 'Audit cabinet bays on campus and standardize part names and SKU codes.',
      },
      {
        window: 'Days 7–13',
        task: 'Configure reorder thresholds, loan status columns, and summary counts.',
      },
      {
        window: 'Days 14–18',
        task: 'Print bin labels, run pilot checkout with lab mentors, and finalize guide.',
      },
    ],
    prepChecklist: [
      'Schedule physical bay access hours with the makerspace supervisor',
      'Agree on consistent naming rules for loaner kits vs. consumables',
      'Test low-stock alert formulas with sample zero-quantity entries',
    ],
  },
  {
    id: 10,
    title: 'Study group matcher',
    category: 'Tech',
    mode: 'Remote',
    days: 28,
    level: 'Intermediate',
    weeklyHours: '6–8 hrs',
    hostTeam: 'Peer Learning Engineering Collective',
    summary:
      'Develop a frontend prototype that lets students filter peer study pods by subject, weekly time slot, and preferred collaboration style with saved bookmarks.',
    context:
      'Introductory course students often want small 3–4 person study pods matched by schedule availability rather than noisy 300-member group chats.',
    skills: ['React State', 'Matching Logic', 'Accessible Forms', 'Local Storage'],
    deliverables: [
      'Interactive React filter and availability-matching interface with clean state',
      'Accessible pod creation form with real-time validation and clear error messages',
      'Persistent Local Storage bookmarking tested across browser reloads',
    ],
    learningOutcomes: [
      'Model multi-filter UI state without duplicating derived arrays in React',
      'Write resilient browser persistence hooks with safe JSON error handling',
      'Design clear empty states and keyboard-friendly form controls',
    ],
    milestones: [
      {
        window: 'Days 1–8',
        task: 'Define pod schema, component tree, and accessible filter controls.',
      },
      {
        window: 'Days 9–20',
        task: 'Build matching filters, pod detail view, and Local Storage persistence.',
      },
      {
        window: 'Days 21–28',
        task: 'Perform 320px responsive and keyboard QA, polish CSS, and verify build.',
      },
    ],
    prepChecklist: [
      'Sketch state ownership diagram before writing component files',
      'Define strict validation rules for form fields and time slots',
      'Verify zero horizontal overflow and clear focus rings on mobile',
    ],
  },
  {
    id: 11,
    title: 'Sponsor outreach kit',
    category: 'Business',
    mode: 'Remote',
    days: 12,
    level: 'Beginner',
    weeklyHours: '4–5 hrs',
    hostTeam: 'Annual Hackathon Partnerships Team',
    summary:
      'Prepare a polished partnership prospect list, tiered sponsorship breakdown, and personalized outreach templates for the upcoming spring student hackathon.',
    context:
      'Local tech startups and developer-tool teams often support student hackathons when benefits, audience reach, and mentorship tiers are clearly framed.',
    skills: ['Tier Packaging', 'Partner Research', 'Outreach Copy', 'CRM Tracking'],
    deliverables: [
      'Three clear sponsorship tiers (Community, Workshop, Title) with cost/value table',
      'Vetted list of 25 relevant regional partners with verified contact channels',
      'Customizable cold and warm follow-up email templates with tracking sheet',
    ],
    learningOutcomes: [
      'Align event sponsorship benefits with what developer-focused teams value most',
      'Write concise, respectful outreach notes tailored to partner priorities',
      'Track follow-up stages cleanly in a lightweight outreach pipeline sheet',
    ],
    milestones: [
      {
        window: 'Days 1–4',
        task: 'Research prior hackathon outcomes and define transparent sponsorship tiers.',
      },
      {
        window: 'Days 5–9',
        task: 'Compile 25 target partners and draft tailored initial + follow-up templates.',
      },
      {
        window: 'Days 10–12',
        task: 'Review copy with student organizers and finalize outreach tracker.',
      },
    ],
    prepChecklist: [
      'Gather expected student attendee count and last year demo stats',
      'Verify all partner names and official community contact pages',
      'Keep outreach emails scannable under 150 words with one clear ask',
    ],
  },
  {
    id: 12,
    title: 'Club budget planner',
    category: 'Business',
    mode: 'Campus',
    days: 15,
    level: 'Intermediate',
    weeklyHours: '5–6 hrs',
    hostTeam: 'Student Council Finance Desk',
    summary:
      'Standardize semester budget request templates and expense tracking sheets for 12 campus societies applying for annual student union grants.',
    context:
      'Grant approvals get delayed every semester because student treasurers submit inconsistent expense categories and miss vendor quote documentation.',
    skills: ['Cost Forecasting', 'Expense Tracking', 'Grant Reporting', 'Vendor Quotes'],
    deliverables: [
      'Standardized semester budget template with fixed vs. variable cost categories',
      'Pre-submission checklist verifying vendor quotes and receipt requirements',
      'Sample filled-out workshop budget demonstrating break-even & buffer rules',
    ],
    learningOutcomes: [
      'Separate one-time capital purchases from recurring semester operating costs',
      'Design foolproof budget sheets that prevent formula errors for new treasurers',
      'Present financial proposals clearly for student council review boards',
    ],
    milestones: [
      {
        window: 'Days 1–5',
        task: 'Meet student treasurers on campus to review past grant rejection reasons.',
      },
      {
        window: 'Days 6–11',
        task: 'Build standardized workbook, summary tabs, and example workshop budget.',
      },
      {
        window: 'Days 12–15',
        task: 'Pilot template with two club treasurers and refine instruction notes.',
      },
    ],
    prepChecklist: [
      'Obtain current semester student union grant cap and receipt rules',
      'Identify the 5 most common treasurer submission mistakes',
      'Test spreadsheet formulas against missing or zero-dollar line items',
    ],
  },
];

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
