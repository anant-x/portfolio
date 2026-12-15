import type { Project, ProjectCategory } from "@/data/types";

export const projectCategories: Array<"All" | ProjectCategory> = [
  "All",
  "AI",
  "Web applications",
  "Sports technology",
  "Automation",
  "Experiments",
];

export const projects: Project[] = [
  {
    title: "Placement Prep AI",
    slug: "placement-prep-ai",
    summary:
      "A structured AI-powered interview preparation workspace for engineering students and graduates.",
    longDescription:
      "Placement Prep AI explores how one focused product can replace a scattered preparation process. The concept combines topic-based technical practice, HR preparation, explanations, and progress visibility inside a modern dashboard designed to help students know what to do next.",
    problem:
      "Students often prepare from disconnected question lists, videos, and notes. That makes it difficult to follow a plan, identify weak areas, or receive useful feedback at the moment it is needed.",
    solution:
      "A unified preparation experience that organises practice by topic, uses AI to make explanations more useful, and gives each student a clear sense of progress and next steps.",
    features: [
      "Technical interview question library",
      "HR interview practice",
      "Topic-based preparation paths",
      "AI-generated explanations",
      "Personalised practice sessions",
      "Progress tracking",
      "Modern student dashboard",
      "Commercial subscription concept",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "AI API",
      "Database",
      "Vercel",
    ],
    status: "Active prototype",
    year: "Current",
    image: "/projects/screens/placement-prep-ai.jpg",
    imageAlt: "PrepSetu placement interview product landing page",
    visuals: [
      {
        src: "/projects/screens/placement-prep-ai.jpg",
        alt: "PrepSetu product landing page for campus interview preparation",
        label: "Product overview",
      },
      {
        src: "/projects/screens/placement-prep-report.jpg",
        alt: "Placement readiness report with score breakdown and recommendations",
        label: "Readiness report",
      },
      {
        src: "/projects/screens/placement-prep-setup.jpg",
        alt: "Mock interview setup flow for role and company selection",
        label: "Interview setup",
      },
    ],
    liveUrl: "https://placement-prep-ai-one.vercel.app/",
    githubUrl: "https://github.com/anant-x/placement-prep-ai",
    featured: true,
    category: "AI",
    role: "Solo product design and full-stack development",
    scope: "Interview setup, mock session, scoring, and readiness report",
    featureDetails: [
      {
        title: "Configure a realistic mock",
        detail:
          "Candidates choose a role, company, interview round, and difficulty before starting a short three-question session.",
      },
      {
        title: "Score the answer, not just the topic",
        detail:
          "The report breaks performance into dimensions and ties feedback to evidence from the candidate's response.",
      },
      {
        title: "Turn feedback into the next session",
        detail:
          "Missed concepts and weak topics are surfaced as specific revision priorities instead of a single overall score.",
      },
    ],
    architecture: [
      {
        label: "Next.js interface",
        detail:
          "Public product pages, interview setup, the active session, and report views.",
      },
      {
        label: "Interview state",
        detail:
          "A controlled setup → question → answer → follow-up → completion sequence.",
      },
      {
        label: "AI evaluation",
        detail:
          "Question generation, rubric scoring, and evidence-backed feedback for each answer.",
      },
      {
        label: "Accounts and history",
        detail:
          "Authentication gates mock sessions and creates a place for attempts and reports.",
      },
    ],
    decisions: [
      "Require sign-in only when a candidate starts a mock, while keeping the product explanation and sample report public.",
      "Keep the first mock deliberately short so the full setup-to-report loop can be tested before expanding the question bank.",
    ],
    outcome:
      "The current prototype supports the complete setup-to-report journey and includes a public sample report. The next work is calibrating scores and testing feedback quality with more students.",
    lessons: [
      "A strong AI feature still needs a clear product workflow around it.",
      "Progress indicators should guide behaviour, not merely decorate a dashboard.",
      "Preparing content architecture early makes personalisation easier later.",
    ],
    metrics: [
      { label: "Stage", value: "Active prototype" },
      { label: "Primary user", value: "Placement candidate" },
      { label: "Core loop", value: "Practise → explain → improve" },
    ],
    process: [
      "Mapped the fragmented preparation journey and identified the smallest complete practice loop.",
      "Designed the information architecture around subjects, question types, and visible progress.",
      "Prototyped the dashboard and explanation experience before expanding the feature set.",
      "Continued refining the balance between structure, personalisation, and commercial scope.",
    ],
    challenges: [
      "Keeping AI responses focused, useful, and appropriate for a learner's current level.",
      "Avoiding dashboard complexity while still showing meaningful preparation progress.",
    ],
  },
  {
    title: "Ball-by-Ball Cricket Predictor",
    slug: "ball-by-ball-cricket-predictor",
    summary:
      "A live prediction experience where cricket fans call every ball and compete on leaderboards.",
    longDescription:
      "This sports-technology prototype turns passive match viewing into a rapid prediction game. Users submit a call before each delivery, while an administrator controls match state, locking, actual results, innings, and leaderboard scoring.",
    problem:
      "Most cricket prediction products focus on match-level outcomes or long fantasy cycles, leaving little room for the immediate tension and tactical rhythm of each ball.",
    solution:
      "A responsive, admin-controlled prediction system that opens and locks entries at the correct moment, records the real outcome, and updates match and overall rankings.",
    features: [
      "User accounts",
      "Live ball prediction",
      "Admin-controlled match state",
      "Prediction opening and locking",
      "Actual-result management",
      "Configurable prediction overs",
      "Points system",
      "Match and overall leaderboards",
      "Multiple innings",
      "Responsive match interface",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Database",
      "Real-time updates",
      "Tailwind CSS",
      "Vercel",
    ],
    status: "Functional prototype",
    year: "Current",
    image: "/projects/screens/cricket-predictor.jpg",
    imageAlt: "Boundary Battle cricket match leaderboard",
    visuals: [
      {
        src: "/projects/screens/cricket-predictor.jpg",
        alt: "Boundary Battle leaderboard for India versus Australia",
        label: "Live leaderboard",
      },
      {
        src: "/projects/screens/cricket-predictor-join.jpg",
        alt: "Boundary Battle live-match entry screen",
        label: "Prediction entry",
      },
      {
        src: "/projects/cricket-predictor.svg",
        alt: "Cricket prediction state and scoring system illustration",
        label: "System model",
      },
    ],
    liveUrl:
      "https://cricket-predictor-beta.vercel.app/predict/boundary-battle-2026-ind-aus",
    githubUrl: null,
    featured: true,
    category: "Sports technology",
    role: "Solo product design and full-stack development",
    scope: "Participant flow, match controls, scoring, and leaderboards",
    featureDetails: [
      {
        title: "Predict one delivery at a time",
        detail:
          "A participant joins the live match, reads the current ball state, and submits a call before the prediction window closes.",
      },
      {
        title: "Run the match from an admin view",
        detail:
          "The administrator opens and locks predictions, records the actual outcome, and advances innings and overs.",
      },
      {
        title: "Score the completed cycle",
        detail:
          "Correct calls feed both a match leaderboard and an overall ranking without interrupting the next prediction.",
      },
    ],
    architecture: [
      {
        label: "Match record",
        detail:
          "Teams, innings, over, ball, and the actual result form the shared source of truth.",
      },
      {
        label: "Admin state controls",
        detail:
          "Explicit actions open, lock, resolve, and advance each prediction window.",
      },
      {
        label: "Participant writes",
        detail:
          "Predictions are accepted only while the current delivery is open.",
      },
      {
        label: "Scoring aggregation",
        detail:
          "Resolved deliveries update match totals and the overall leaderboard.",
      },
    ],
    decisions: [
      "Model opening and locking as explicit match states so the participant interface never has to infer whether a prediction is late.",
      "Treat the admin screen as a first-class product surface because every participant interaction depends on its accuracy.",
    ],
    outcome:
      "The functional prototype exposes a public match route and leaderboard. The next engineering pass is focused on stronger real-time synchronisation and tighter authorisation around admin controls.",
    lessons: [
      "Real-time products depend on precise state transitions more than visual speed alone.",
      "Admin workflows are part of the core product, not an afterthought.",
      "A scoring system must be understandable before it can feel competitive.",
    ],
    metrics: [
      { label: "Stage", value: "Functional prototype" },
      { label: "Interaction", value: "Every delivery" },
      { label: "Modes", value: "Match + overall ranks" },
    ],
    process: [
      "Modelled a match as a set of controlled states for innings, overs, balls, predictions, and outcomes.",
      "Built the participant flow and the administrator flow as two connected product surfaces.",
      "Added scoring and leaderboard logic around completed prediction cycles.",
      "Refined the responsive match view for fast reading and low-friction input.",
    ],
    challenges: [
      "Preventing late predictions when live match state changes quickly.",
      "Keeping user, admin, innings, and leaderboard state consistent across the product.",
    ],
  },
  {
    title: "AI Video-Creation Platform",
    slug: "ai-video-creation-platform",
    summary:
      "An independent product experiment for turning an idea into a structured short-form video workflow.",
    longDescription:
      "This independent experiment studies the product layers between a prompt and a finished short-form video: writing, scene planning, voice, captions, media, timing, and rendering. It is not affiliated with any existing AI-video company.",
    problem:
      "Creating short-form video can require several disconnected tools and repeated manual decisions, even when the original idea is simple.",
    solution:
      "A guided workspace that turns an idea into an editable script, scene plan, voiceover, captions, media sequence, and final render without hiding the creative structure from the user.",
    features: [
      "Prompt-to-video workflow",
      "Script generation",
      "Scene planning",
      "Voiceover support",
      "Caption generation",
      "Reusable templates",
      "Media asset management",
      "Timeline-based editing",
      "Video rendering",
      "Project dashboard",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "AI APIs",
      "Media workflows",
      "Tailwind CSS",
    ],
    status: "In development",
    year: "Current",
    image: "/projects/screens/ai-video-platform.jpg",
    imageAlt:
      "AI video creation workspace with generated candidates and scene controls",
    visuals: [
      {
        src: "/projects/screens/ai-video-platform.jpg",
        alt: "AI video workspace showing generated candidates and scene controls",
        label: "Generation workspace",
      },
      {
        src: "/projects/screens/ai-video-create.jpg",
        alt: "Eight-stage AI video creation workflow",
        label: "Creation flow",
      },
      {
        src: "/projects/ai-video-platform.svg",
        alt: "AI video scene and rendering architecture illustration",
        label: "Workflow model",
      },
    ],
    liveUrl: "https://fastlane-steel.vercel.app/app/home",
    githubUrl: null,
    featured: true,
    category: "AI",
    role: "Solo product design and product architecture",
    scope: "Intake, AI planning, scene editing, generation, and review",
    featureDetails: [
      {
        title: "Start with useful source material",
        detail:
          "The workflow accepts a product URL or brand context before asking the model to propose video directions.",
      },
      {
        title: "Plan the video as scenes",
        detail:
          "Script, voice, captions, media, and timing stay attached to editable scenes rather than disappearing inside one prompt.",
      },
      {
        title: "Review candidates before export",
        detail:
          "Generated options remain visible side by side so a user can compare, revise, and choose an output deliberately.",
      },
    ],
    architecture: [
      {
        label: "Product intake",
        detail:
          "A URL, goal, and brand inputs create the working context for the project.",
      },
      {
        label: "AI planning",
        detail:
          "The system proposes concepts, scripts, and a scene structure rather than one opaque result.",
      },
      {
        label: "Scene assets",
        detail:
          "Voice, captions, visuals, and timing are stored as revisable scene-level choices.",
      },
      {
        label: "Render pipeline",
        detail:
          "Long-running media work is separated from editing and returns progress and candidate outputs.",
      },
    ],
    decisions: [
      "Use scenes as the smallest editable unit so generated work can be corrected without restarting the whole video.",
      "Expose the eight-stage creation path in the interface because rendering is asynchronous and users need to know what is happening.",
    ],
    outcome:
      "The current workspace covers the eight-stage path from source material to candidate review. It remains in development while the render pipeline and asset persistence are tested.",
    lessons: [
      "Generated media still needs transparent structure and user control.",
      "A scene is a better product unit than one undifferentiated prompt.",
      "Long-running workflows need explicit states, progress, and recoverable steps.",
    ],
    metrics: [
      { label: "Stage", value: "In development" },
      { label: "Creative unit", value: "Editable scenes" },
      { label: "Focus", value: "Structured generation" },
    ],
    process: [
      "Decomposed the video-making process into script, scene, voice, caption, media, and render stages.",
      "Explored how AI suggestions and direct editing can coexist in one interface.",
      "Designed project and timeline surfaces around persistent, revisable artefacts.",
      "Continued testing the technical boundaries of media generation and rendering.",
    ],
    challenges: [
      "Coordinating long-running generation steps without making the interface feel blocked.",
      "Keeping outputs editable so the user remains the author of the final video.",
    ],
  },
  {
    title: "Sports Arena Tournaments",
    slug: "cricket-tournament-platform",
    summary:
      "A live multi-sport tournament platform for discovery, registration, payments, fixtures, results, and player profiles.",
    longDescription:
      "Sports Arena Tournaments brings the participant journey into one responsive product. Players can discover local cricket, badminton, tennis, football, and turf events, register, pay an advance, follow fixtures and live scores, and return to their own tournament history.",
    problem:
      "Small tournaments often distribute important information across messages, posters, and spreadsheets, making it hard for players and followers to find the latest version.",
    solution:
      "A multi-sport hosting app that connects tournament discovery, team registration, advance payments, match information, standings, and player records.",
    features: [
      "Tournament directory",
      "Team registration",
      "Advance payments",
      "Fixtures and live scores",
      "Results and standings",
      "Player profiles",
      "Shareable match cards",
      "Responsive interface",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    status: "Live product",
    year: "2026",
    image: "/projects/screens/sports-arena-tournaments.png",
    imageAlt: "Sports Arena Tournaments event poster used in the live product",
    visuals: [
      {
        src: "/projects/screens/sports-arena-tournaments.png",
        alt: "Turf Premier League tournament poster from Sports Arena Tournaments",
        label: "Tournament identity",
      },
      {
        src: "/projects/screens/sports-arena-boundary-battle.png",
        alt: "Boundary Battle 2026 registration poster",
        label: "Open registration campaign",
      },
      {
        src: "/projects/screens/sports-arena-logo.png",
        alt: "Sports Arena Tournaments logo",
        label: "Product identity",
      },
    ],
    liveUrl: "https://cricket-tournament-snowy.vercel.app/",
    githubUrl: null,
    featured: false,
    category: "Sports technology",
    role: "Solo product design and full-stack development",
    scope:
      "Discovery, registration, payments, fixtures, live scores, and player records",
    featureDetails: [
      {
        title: "Discover tournaments across sports",
        detail:
          "The live directory covers cricket, badminton, tennis, football, and turf events, with registration status and available places visible before opening a tournament.",
      },
      {
        title: "Register and pay in one flow",
        detail:
          "A participant can choose an event, save player or team details, register, and pay the advance amount without leaving the tournament context.",
      },
      {
        title: "Return for the full match cycle",
        detail:
          "Fixtures, live scores, results, standings, shareable match cards, and player history keep the product useful after registration closes.",
      },
    ],
    architecture: [
      {
        label: "Tournament catalogue",
        detail:
          "Seven tournament routes expose sport, format, location, date, registration status, advance amount, and places left.",
      },
      {
        label: "Participant records",
        detail:
          "Registration and account flows connect players and teams to their tournament history.",
      },
      {
        label: "Competition views",
        detail:
          "Fixtures, live scores, results, leaderboards, and points tables reuse the same match information.",
      },
      {
        label: "Next.js delivery",
        detail:
          "The multi-route application is rendered responsively and deployed on Vercel.",
      },
    ],
    decisions: [
      "Keep registration availability, date, location, and advance amount together so a player can judge an event before starting the form.",
      "Treat post-registration features as part of the same product: the participant returns for fixtures, live scores, results, and their own tournament record.",
    ],
    outcome:
      "The product is live with seven tournament routes, four sports, registration and advance-payment flows, fixtures, live scores, results, leaderboards, player profiles, and organiser support. The next step is replacing the remaining sample tournament data with production operations.",
    lessons: [
      "Sports information becomes easier to trust when its hierarchy is consistent.",
      "Tournament identity and operational clarity can share one design system.",
    ],
    metrics: [
      { label: "Stage", value: "Live product" },
      { label: "Coverage", value: "4 sports · 7 tournaments" },
      { label: "Core loop", value: "Discover → register → follow" },
    ],
    process: [
      "Mapped the journey from discovering an open tournament through registration, payment, and match-day follow-up.",
      "Built reusable tournament, team, fixture, result, leaderboard, and player views across multiple sports.",
      "Added shareable result cards and a My Tournament search so the product remains useful after the event.",
    ],
    challenges: [
      "Presenting dense competition data cleanly on smaller screens.",
      "Separating organiser actions from the public tournament experience.",
    ],
  },
  {
    title: "AI Travel Itinerary Website",
    slug: "ai-travel-itinerary-website",
    summary:
      "A personalised day-by-day travel planner shaped by destination, time, budget, and interests.",
    longDescription:
      "An AI-assisted planning concept designed to turn a few practical trip constraints into a readable itinerary. The emphasis is on making the generated plan understandable, adjustable, and useful throughout the day.",
    problem:
      "Planning a trip involves comparing too many sources while balancing distance, budget, pace, opening hours, and individual interests.",
    solution:
      "A compact input flow that generates an organised daily schedule with activity ideas and space for the traveller to refine the result.",
    features: [
      "Destination input",
      "Budget selection",
      "Trip-duration input",
      "AI itinerary generation",
      "Voice input",
      "Day-by-day schedule",
      "Activity suggestions",
      "Responsive design",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "AI API",
      "Voice input",
      "Tailwind CSS",
    ],
    status: "Prototype",
    year: "Recent",
    image: "/projects/travel-itinerary.svg",
    imageAlt: "Abstract day-by-day travel itinerary interface",
    liveUrl: null,
    githubUrl: null,
    featured: false,
    category: "Experiments",
    role: "Solo product design and front-end prototype",
    scope: "Trip constraints, itinerary generation, and mobile reading",
    featureDetails: [
      {
        title: "Capture the constraints first",
        detail:
          "Destination, duration, budget, and interests provide a compact brief before any itinerary is generated.",
      },
      {
        title: "Return a day-by-day plan",
        detail:
          "Activities are grouped by day and time so the output reads like a usable schedule rather than a list of recommendations.",
      },
      {
        title: "Accept text or voice input",
        detail:
          "Voice input tests a lower-friction way to describe a trip while keeping the same editable form values underneath.",
      },
    ],
    architecture: [
      {
        label: "Trip brief",
        detail:
          "Structured destination, duration, budget, and interest fields form the generation input.",
      },
      {
        label: "Planning prompt",
        detail:
          "Constraints are translated into a request for grouped days and realistic activity pacing.",
      },
      {
        label: "Itinerary model",
        detail:
          "The response is rendered as days, time blocks, and activity suggestions.",
      },
      {
        label: "Input adapters",
        detail:
          "Typed and transcribed voice input update the same trip brief before generation.",
      },
    ],
    decisions: [
      "Keep generated assumptions visible in the itinerary so a traveller can identify what needs changing.",
      "Optimise the result for mobile scanning because the plan is most useful while the traveller is moving.",
    ],
    outcome:
      "The prototype proves the brief-to-itinerary interaction and a mobile-friendly daily structure. Live place data and itinerary editing remain outside the current scope.",
    lessons: [
      "Good generated plans make assumptions visible and easy to change.",
      "Travel information needs strong grouping to remain useful on the move.",
    ],
    metrics: [
      { label: "Stage", value: "Prototype" },
      { label: "Output", value: "Day-by-day plan" },
      { label: "Input modes", value: "Text + voice" },
    ],
    process: [
      "Reduced the planning input to destination, duration, budget, and interests.",
      "Structured generated output into scannable days and activity blocks.",
      "Added voice input as an experiment in lower-friction planning.",
    ],
    challenges: [
      "Balancing useful detail with the uncertainty of generated suggestions.",
      "Making a long itinerary readable without overwhelming a mobile screen.",
    ],
  },
  {
    title: "YouTube Shorts Automation",
    slug: "youtube-shorts-automation",
    summary:
      "An automation workflow for streamlining repetitive short-form video production and publishing steps.",
    longDescription:
      "An automation experiment used to understand the practical sequence behind selecting topics, writing scripts, creating voiceovers, assembling vertical media, and publishing short-form video more consistently.",
    problem:
      "Repeated media preparation and publishing steps can interrupt the creative process and make consistent output harder to sustain.",
    solution:
      "A modular Python and GitHub Actions pipeline that automates repeatable production steps while protecting API secrets and preserving manual workflow controls.",
    features: [
      "Topic selection",
      "Short script generation",
      "Voiceover creation",
      "9:16 video assembly",
      "YouTube API upload",
      "Scheduled and manual workflow runs",
      "OAuth token handling",
      "Fallback content generation",
    ],
    technologies: [
      "Python",
      "GitHub Actions",
      "YouTube API",
      "Automation",
      "Media processing",
    ],
    status: "Automation experiment",
    year: "Recent",
    image: "/projects/shorts-automation.svg",
    imageAlt: "Abstract short-form video automation pipeline",
    liveUrl: null,
    githubUrl: "https://github.com/anant-x/youtube-shorts-automation",
    featured: false,
    category: "Automation",
    role: "Solo automation design and Python development",
    scope: "Script, voice, media assembly, workflow runs, and upload",
    featureDetails: [
      {
        title: "Separate creative and mechanical work",
        detail:
          "Topic selection and script review remain visible decisions while repeatable voice and media steps can run automatically.",
      },
      {
        title: "Assemble for the 9:16 format",
        detail:
          "The pipeline combines the approved script, voiceover, and media into a vertical short before publishing.",
      },
      {
        title: "Support scheduled and manual runs",
        detail:
          "GitHub Actions can trigger the workflow on a schedule or on demand without storing credentials in the repository.",
      },
    ],
    architecture: [
      {
        label: "Content input",
        detail:
          "A topic becomes a short script with a deliberate review point.",
      },
      {
        label: "Media processing",
        detail:
          "Voiceover and vertical visual assets are prepared as independent pipeline outputs.",
      },
      {
        label: "Workflow runner",
        detail:
          "Python modules are orchestrated by scheduled or manually dispatched GitHub Actions.",
      },
      {
        label: "YouTube upload",
        detail:
          "OAuth credentials are injected as secrets only at the publishing step.",
      },
    ],
    decisions: [
      "Keep OAuth tokens and API credentials in repository secrets and make the public workflow runnable without exposing them.",
      "Preserve a manual trigger and review boundary so automation does not publish an unchecked creative output.",
    ],
    outcome:
      "The public repository documents a modular create → process → publish workflow and has passed a credential scan. It remains an automation experiment, not a production publishing service.",
    lessons: [
      "Automation is most useful when each step has a clear input, output, and review point.",
      "Private experiments still benefit from documentation and safe credential handling.",
    ],
    metrics: [
      { label: "Stage", value: "Automation experiment" },
      { label: "Workflow", value: "Create → process → publish" },
      { label: "Repository", value: "Public · credential scan passed" },
    ],
    process: [
      "Mapped recurring production actions and separated creative decisions from mechanical steps.",
      "Tested workflow ideas in small modules before connecting them.",
      "Protected OAuth tokens and API secrets while documenting the public workflow.",
    ],
    challenges: [
      "Keeping platform credentials and publishing access isolated from workflow code.",
      "Designing automation that always leaves room for human review.",
    ],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getRelatedProjects(project: Project, limit = 2) {
  return projects
    .filter(
      (candidate) =>
        candidate.slug !== project.slug &&
        (candidate.category === project.category || candidate.featured),
    )
    .slice(0, limit);
}
