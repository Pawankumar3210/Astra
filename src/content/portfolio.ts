/**
 * Central content configuration for ASTRA.
 * Update this file to change copy, projects, links, skills, and timeline
 * entries without editing UI components.
 *
 * Leave a URL as an empty string to hide that link from the public site.
 * Never invent metrics, testimonials, or contact details here.
 */

export type NavItem = {
  id: string
  label: string
  href: string
}

export type IdentityLabel = {
  label: string
  detail: string
}

export type Project = {
  id: string
  missionId: string
  title: string
  shortDescription: string
  problem: string
  solution: string
  role: string
  featured: boolean
  technologies: string[]
  features: string[]
  repositoryUrl: string
  liveUrl: string
  screenshot: string
  imageAlt: string
  contributions: { label: string; href?: string }[]
  architecture: { label: string; detail: string }[]
}

export type TechItem = {
  name: string
  context: string
}

export type TechCategory = {
  id: string
  title: string
  shortTitle: string
  items: TechItem[]
}

export type MilestoneCategory =
  | 'education'
  | 'project'
  | 'opensource'
  | 'hackathon'
  | 'milestone'
  | 'learning'
  | 'future'

export type Milestone = {
  id: string
  period: string
  title: string
  description: string
  category: MilestoneCategory
  href: string
}

export type TrajectoryItem = {
  id: string
  title: string
  shortLabel: string
  description: string
  related?: string
}

export type ContactChannel = {
  id: string
  label: string
  href: string
}

export type Portfolio = {
  brand: string
  motto: string
  mottoLines: [string, string]
  owner: {
    name: string
    shortName: string
    title: string
    greeting: string
    summary: string
    availability: string
    about: string[]
    identityLabels: IdentityLabel[]
  }
  seo: {
    title: string
    description: string
    ogImage: string
    ogImageAlt: string
    lastModified: string
  }
  /** Confirmed production origin used for deployment metadata. */
  now: {
    updated: string
    items: { label: string; detail: string }[]
  }
  siteUrl: string
  resumeUrl: string
  nav: NavItem[]
  projects: Project[]
  tech: TechCategory[]
  journey: Milestone[]
  trajectory: TrajectoryItem[]
  contact: {
    heading: string
    body: string
    channels: ContactChannel[]
  }
  paletteShortcut: string
  terminalShortcut: string
}

export const portfolio: Portfolio = {
  brand: 'ASTRA',
  motto: 'Per Aspera Ad Astra.',
  mottoLines: ['Per Aspera', 'Ad Astra.'],
  owner: {
    name: 'Pawan Kumar G.',
    shortName: 'Pawan',
    title: 'CSE student & developer',
    greeting: "Hi, I'm Pawan Kumar G.",
    summary:
      "I'm a CSE student and developer exploring full-stack engineering, open source, and AI/ML while building useful digital experiences.",
    availability: 'Available for software engineering internships and early-career roles',
    about: [
        'I study computer science engineering and spend most of my time building software that people can actually use — resume tools, academic resource platforms, ticketing systems, offline utilities, and interfaces for satellite-image analysis.',
      'Curiosity is the through-line. I like understanding how a system fits together, then improving the part that is slow, unclear, or unnecessarily complicated. Open source is where that habit meets collaboration: reading other people’s code, shipping a focused contribution, and learning from review. I also serve as Organization Lead at SLUG, Sapthagiri’s libre-software community, where students learn Linux and open-source practice together.',
      'The work here is evidence of practice. Each project is a mission I can point to, defend, and keep improving.',
    ],
    identityLabels: [
      {
        label: 'Full-Stack Development',
        detail: 'React, Next.js, and client-side product work',
      },
        {
          label: 'Open Source',
          detail: 'Ten merged DoxDock pull requests and public repositories',
        },
        {
          label: 'Community Leadership',
          detail: 'Organization Lead at Sapthagiri Libre-Software Users Group (SLUG)',
        },
      {
        label: 'AI/ML Exploration',
        detail: 'Model training in StratoSense plus classification and analysis in AeroInsight',
      },
      {
        label: 'Automated Testing',
        detail: 'End-to-end and database-layer coverage in EntryFy',
      },
      {
        label: 'Space Technology',
        detail: 'A long-term interest, not a claimed specialty',
      },
    ],
  },
  now: {
    updated: 'December 2026',
    items: [
      {
        label: 'Structured DSA practice',
        detail: 'Consistent problem solving with a public repository and reviewable notes.',
      },
      {
        label: 'Full-stack product work',
        detail: 'React and Next.js interfaces, FastAPI services, and deployment.',
      },
      {
        label: 'Applied AI/ML',
        detail: 'U-Net cloud segmentation, evaluation flows, and analysis with transparent limits.',
      },
      {
        label: 'Testing discipline',
        detail: 'E2E and database-layer coverage with documented traceability in EntryFy.',
      },
      {
        label: 'Open-source collaboration',
        detail: 'Focused contributions, code review, and improvements that ship.',
      },
    ],
  },
  seo: {
    title: 'Pawan Kumar G. — CSE Student & Full-Stack Developer',
    description:
      'CSE student and developer building full-stack products, contributing to open source, and exploring AI/ML. Explore projects, engineering work, and ways to collaborate.',
    ogImage: '/og-image.v2.jpg',
    ogImageAlt:
      'Pawan Kumar G. portfolio hero with the motto Per Aspera Ad Astra above an Earth horizon.',
    lastModified: '2026-12-21',
  },
  siteUrl: 'https://pawankumarg.vercel.app',
  resumeUrl: '/pawan-kumar-g-resume.pdf',
  nav: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'stack', label: 'Tech Stack', href: '#stack' },
    { id: 'journey', label: 'Journey', href: '#journey' },
    { id: 'trajectory', label: 'Focus', href: '#trajectory' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],
  projects: [
    {
      id: 'stratosense',
      missionId: 'AST-01',
      title: 'StratoSense',
      shortDescription:
        'Satellite cloud segmentation for Landsat 8 imagery, with a measured U-Net model and a React analysis workspace.',
      problem:
        'Cloud cover determines whether a satellite scene is usable. Manual inspection is slow and inconsistent, while published coverage numbers are often reported without saying how nodata pixels were handled.',
      solution:
        'StratoSense segments four-band Red, Green, Blue, and Near-Infrared imagery with a U-Net trained on 38-Cloud. It validates band order, runs overlapping tiled inference, excludes nodata from coverage, and reports results in a FastAPI-backed React workspace with scene comparison and exports.',
      role: 'Open-source project in a public GitHub repository, developed with StratoSense contributors across the ML pipeline, API, and client workspace.',
      featured: true,
      technologies: [
        'Python',
        'PyTorch',
        'U-Net',
        'FastAPI',
        'React',
        'TypeScript',
      ],
      features: [
        'Four-band 16-bit Landsat input with explicit band-order and nodata validation',
        'U-Net trained and evaluated on the real 38-Cloud dataset with scene-level splits',
        'Valid-pixel scene-average IoU 0.6959 and Dice 0.7952 on the 20 official test scenes (0.40 threshold)',
        'FastAPI prediction service with thresholds, image previews, and five export formats',
        'React workspace with zoom, comparison slider, coverage analytics, and session history',
        'Documented limitations: no calibrated probabilities, no shadow modelling, no public hosting yet',
      ],
      repositoryUrl: 'https://github.com/Pawankumar3210/StratoSense',
      liveUrl: '',
      screenshot: '/projects/stratosense.jpg',
      imageAlt: 'StratoSense workspace showing a satellite scene, cloud mask, and coverage analytics',
      architecture: [
        { label: 'Four-band input', detail: 'GeoTIFF validation confirms R, G, B, NIR order and masks nodata.' },
        { label: 'U-Net inference', detail: 'Overlapping 384 px tiles are blended into per-pixel cloud scores.' },
        { label: 'FastAPI service', detail: 'Prediction, threshold recompute, metrics, and checked exports.' },
        { label: 'React workspace', detail: 'Mask reveal, comparison slider, coverage analytics, and history.' },
      ],
      contributions: [],
    },
    {
      id: 'resumint',
      missionId: 'AST-02',
      title: 'ResuMint',
      shortDescription:
        'A privacy-first résumé builder that helps students create ATS-friendly resumes in the browser.',
      problem:
        'Students often need a clean, ATS-readable resume quickly, without creating accounts or uploading personal documents to unknown servers.',
      solution:
        'ResuMint keeps editing, preview, and export on the client. People can build, import, and download a professional resume without login, ads, or watermarks.',
      role: 'Built with Team Udbhav. I contributed to the builder experience, product design, and client-side export flows.',
      featured: false,
      technologies: [
        'Next.js',
        'TypeScript',
        'Tailwind CSS',
        'Framer Motion',
        'React PDF',
      ],
      features: [
        'ATS-oriented layout and structured resume sections',
        'Client-side PDF and DOCX export',
        'Import from existing resume files in the browser',
        'No login, ads, or remote storage of resume data',
      ],
      repositoryUrl: 'https://github.com/Pawankumar3210/ResuMint',
      liveUrl: 'https://resumintneo.vercel.app/',
      screenshot: '/projects/resumint.jpg',
      imageAlt: 'ResuMint résumé builder showing the editor and live preview',
      architecture: [
        { label: 'Client editor', detail: 'React and Next.js keep the document state in the browser.' },
        { label: 'Template engine', detail: 'ATS-oriented sections render into a live preview.' },
        { label: 'Export layer', detail: 'PDF and DOCX files are generated locally.' },
        { label: 'Download', detail: 'No account, upload, or remote resume storage.' },
      ],
      contributions: [],
    },
    {
      id: 'ghostreader',
      missionId: 'AST-03',
      title: 'Ghost Reader',
      shortDescription:
        'A local-first reading workspace that turns public articles, e-paper pages, and uploaded documents into calm, citable editions.',
      problem:
        'Reading public web content and personal documents often means juggling noisy pages, unclear access boundaries, and tools that hide where content came from.',
      solution:
        'Ghost Reader extracts public articles with transparent access verdicts, preserves source evidence, supports e-paper page discovery, and converts PDFs or images into readable editions. Saved editions, notes, and exports stay local to the browser.',
      role: 'Built as an independent project across the reader interface, extraction flow, and local-first library.',
      featured: false,
      technologies: [
        'Next.js',
        'TypeScript',
        'FastAPI',
        'Python',
        'IndexedDB',
        'Tesseract OCR',
      ],
      features: [
        'Safe article extraction with explicit access verdicts and source evidence',
        'Reader and newspaper views with shared themes and print-ready output',
        'Public e-paper page discovery with an in-browser PDF export flow',
        'PDF and image OCR for uploaded documents, including English and Kannada packs',
        'Local-first library for saved editions, notes, tags, and JSON backup',
      ],
      repositoryUrl: 'https://github.com/Pawankumar3210/GhostReader',
      liveUrl: 'https://myghostreader.vercel.app',
      screenshot: '/projects/ghostreader.jpg',
      imageAlt: 'Ghost Reader workspace showing a formatted article and newspaper view',
      architecture: [
        { label: 'Next.js reader', detail: 'Article, newspaper, and document workspaces in the browser.' },
        { label: 'FastAPI service', detail: 'Validation, extraction, access assessment, and image proxying.' },
        { label: 'OCR pipeline', detail: 'Preserves PDF text and runs Tesseract only where needed.' },
        { label: 'Local library', detail: 'IndexedDB stores saved editions, notes, and backups on-device.' },
      ],
      contributions: [],
    },
    {
      id: 'wisdom-vault',
      missionId: 'AST-04',
      title: 'Wisdom Vault',
      shortDescription:
        'A mobile-first academic vault for notes, question banks, and previous-year papers.',
      problem:
        'Course materials for a semester are usually scattered across chats, drives, and unofficial folders, which makes them hard to search and keep current.',
      solution:
        'Wisdom Vault organizes subjects and documents in one interface, with search, in-browser PDF viewing, and an admin workflow for uploads — backed by Supabase.',
      role: 'Built with Team Udbhav. I owned the data model and the student-facing interface, and I am listed as chief architect in the project README.',
      featured: false,
      technologies: ['React', 'Supabase', 'PostgreSQL', 'Framer Motion', 'Vercel'],
      features: [
        'Search across notes, question banks, and papers',
        'In-app PDF viewing and downloads',
        'Admin dashboard for subject and content management',
        'Dark and light themes for long study sessions',
      ],
      repositoryUrl: 'https://github.com/Pawankumar3210/WisdomVault',
      liveUrl: 'https://wisdomvaultnext.vercel.app',
      screenshot: '/projects/wisdom-vault.jpg',
      imageAlt: 'Wisdom Vault subject browser with notes and paper listings',
      architecture: [
        { label: 'React client', detail: 'Mobile-first search and subject browsing.' },
        { label: 'Supabase auth', detail: 'Account access and admin permissions.' },
        { label: 'Postgres vault', detail: 'Subjects, notes, papers, and metadata.' },
        { label: 'PDF delivery', detail: 'In-browser viewing and downloads.' },
      ],
      contributions: [],
    },
    {
      id: 'doxdock',
      missionId: 'AST-05',
      title: 'DoxDock',
      shortDescription:
        'Open-source, offline-first PDF and image utilities that never upload your files.',
      problem:
        'Everyday document tasks often require sending sensitive files to an unknown converter. That is a poor default for contracts, scans, and personal records.',
      solution:
        'DoxDock runs merge, split, compress, conversion, and related tools entirely in the browser. I contributed focused image and document utilities on top of that privacy-first foundation.',
      role: 'Open-source contributor to DoxDock. Public pull requests added new client-side document and image tools on the privacy-first, in-browser foundation.',
      featured: false,
      technologies: ['React', 'JavaScript', 'Browser APIs', 'PWA', 'pdf.js'],
      features: [
        'Client-side document and image processing',
        'No file uploads and no account requirement',
        'Installable web app that can work offline',
      ],
      repositoryUrl: 'https://github.com/mithun-srinivas/DoxDock',
      liveUrl: 'https://doxdock.vercel.app',
      screenshot: '/projects/doxdock.jpg',
      imageAlt: 'DoxDock tool grid with local document and image utilities',
      architecture: [
        { label: 'React interface', detail: 'Tool selection and local file handling.' },
        { label: 'Browser engine', detail: 'Image, PDF, OCR, and conversion work runs on-device.' },
        { label: 'Local output', detail: 'Files are processed and downloaded without upload.' },
      ],
      contributions: [
        {
          label: 'QR code reader',
          href: 'https://github.com/mithun-srinivas/DoxDock/pull/166',
        },
        {
          label: 'Image splitter',
          href: 'https://github.com/mithun-srinivas/DoxDock/pull/175',
        },
        {
          label: 'Color palette extractor',
          href: 'https://github.com/mithun-srinivas/DoxDock/pull/183',
        },
        {
          label: 'Image collage',
          href: 'https://github.com/mithun-srinivas/DoxDock/pull/184',
        },
        {
          label: 'Offline image OCR',
          href: 'https://github.com/mithun-srinivas/DoxDock/pull/192',
        },
        {
          label: 'PowerPoint to PDF converter',
          href: 'https://github.com/mithun-srinivas/DoxDock/pull/194',
        },
        {
          label: 'PDF password protection',
          href: 'https://github.com/mithun-srinivas/DoxDock/pull/209',
        },
        {
          label: 'PDF password removal',
          href: 'https://github.com/mithun-srinivas/DoxDock/pull/210',
        },
        {
          label: 'eBook to PDF converter',
          href: 'https://github.com/mithun-srinivas/DoxDock/pull/213',
        },
        {
          label: 'Document scanner',
          href: 'https://github.com/mithun-srinivas/DoxDock/pull/216',
        },
      ],
    },
    {
      id: 'repowarp',
      missionId: 'AST-06',
      title: 'RepoWarp',
      shortDescription:
        'A 3D time-travel workspace for exploring how a GitHub repository evolved, commit by commit.',
      problem:
        'Commit histories and codebase changes are usually flattened into lists and diffs, which makes it difficult to understand what a repository actually looked like at a given moment.',
      solution:
        'RepoWarp turns public GitHub repositories into interactive 3D commit lanes and codebase snapshots. It preserves view, branch, commit, comparison, and file state in deep links, and surfaces incomplete history instead of inventing missing data.',
      role:
        'Built the product end to end, from the GitHub data flow and 3D scenes to exports, responsive theming, and accessible interactions.',
      featured: false,
      technologies: [
        'React',
        'TypeScript',
        'Three.js',
        'React Three Fiber',
        'Zustand',
        'Vite',
      ],
      features: [
        'Traversable 3D commit spine with branches, merges, tags, filters, and playback',
        'Historical codebase city reconstructed at the selected commit',
        'Shareable deep links for view, branch, commit, comparison, and file',
        'JSON, CSV, and composed PNG exports with completeness metadata',
        'Honest loading, truncation, and GitHub rate-limit states',
      ],
      repositoryUrl: 'https://github.com/Pawankumar3210/RepoWarp',
      liveUrl: 'https://repowarp.vercel.app',
      screenshot: '/projects/repowarp.jpg',
      imageAlt: 'RepoWarp 3D commit workspace with branch lanes and a codebase snapshot',
      architecture: [
        { label: 'GitHub API', detail: 'Public repository and commit history.' },
        { label: 'Commit graph', detail: 'Branches, merges, tags, and snapshots normalized.' },
        { label: '3D workspace', detail: 'React Three Fiber commit lanes and codebase city.' },
        { label: 'Deep links + exports', detail: 'View state, JSON, CSV, and PNG output.' },
      ],
      contributions: [],
    },
    {
      id: 'entryfy',
      missionId: 'AST-07',
      title: 'EntryFy',
      shortDescription:
        'An event registration and smart-ticketing platform with QR check-in, organizer workflows, and a testing-first delivery record.',
      problem:
        'Event registration, payment confirmation, ticket delivery, and door check-in are often split across tools, which makes overbooking, duplicate scans, and unclear attendee state hard to control.',
      solution:
        'EntryFy handles discovery, booking, simulated payments, QR ticketing, and organizer check-in in one Next.js and Supabase system. Business rules are enforced in the database, and the project ships with documented test plans, traceability, and automated coverage.',
      role: 'Built as a five-member Software Testing mini-project. I contributed to the product flow, database rules, and automated test evidence.',
      featured: false,
      technologies: [
        'Next.js',
        'TypeScript',
        'Supabase',
        'PostgreSQL',
        'Playwright',
        'Vitest',
      ],
      features: [
        'Event discovery, booking, waitlist, coupons, and simulated payment flows',
        'QR tickets with exactly-once check-in and live organizer counters',
        'Role-based attendee, organizer, and admin workflows with protected routes',
        'Row-level security and database-enforced booking rules to prevent overbooking',
        'Documented test plan, traceability matrix, defects, and automated E2E/database tests',
      ],
      repositoryUrl: 'https://github.com/Pawankumar3210/Entryfy',
      liveUrl: '',
      screenshot: '/projects/entryfy.jpg',
      imageAlt: 'EntryFy event registration dashboard with ticketing and check-in views',
      architecture: [
        { label: 'Next.js app', detail: 'Attendee, organizer, and admin flows in the App Router.' },
        { label: 'Supabase auth/data', detail: 'PostgreSQL, auth, storage, and row-level security.' },
        { label: 'Booking rules', detail: 'Atomic reservations, holds, waitlist offers, and QR ticket state.' },
        { label: 'Test evidence', detail: 'Vitest, Playwright, traceability, and defect records in-repo.' },
      ],
      contributions: [],
    },
  ],
  tech: [
    {
      id: 'languages',
      title: 'Programming Languages',
      shortTitle: 'Languages',
      items: [
        { name: 'JavaScript', context: 'Application logic across ResuMint, Wisdom Vault, DoxDock, and browser-side utilities.' },
        { name: 'TypeScript', context: 'Typed product and data flows in ResuMint, Ghost Reader, AeroInsight, RepoWarp, and EntryFy.' },
        { name: 'Python', context: 'Model training and evaluation in StratoSense, Ghost Reader services, and AeroInsight analysis.' },
        { name: 'HTML & CSS', context: 'Semantic structure and custom visual systems.' },
      ],
    },
    {
      id: 'frontend',
      title: 'Frontend Development',
      shortTitle: 'Frontend',
      items: [
        { name: 'React', context: 'Component architecture across StratoSense, ResuMint, Ghost Reader, Wisdom Vault, DoxDock, and RepoWarp.' },
        { name: 'Next.js', context: 'ResuMint, Ghost Reader, and EntryFy app routing, theming, and product workflows.' },
        { name: 'Tailwind CSS', context: 'Design-token-driven layouts and theming.' },
        { name: 'Framer Motion', context: 'Restrained motion in product and portfolio interfaces.' },
        { name: 'Three.js / React Three Fiber', context: '3D commit history in RepoWarp.' },
      ],
    },
    {
      id: 'backend',
      title: 'Backend and Data',
      shortTitle: 'Backend',
      items: [
        { name: 'Supabase', context: 'Auth, Postgres, storage, and row-level security for Wisdom Vault and EntryFy.' },
        { name: 'FastAPI', context: 'Prediction and export endpoints in StratoSense, and extraction/OCR services in Ghost Reader.' },
        { name: 'Apache Spark SQL', context: 'Airline review analytics in AeroInsight.' },
        { name: 'REST APIs', context: 'Integrating data services into frontend applications.' },
      ],
    },
    {
      id: 'databases',
      title: 'Databases',
      shortTitle: 'Databases',
      items: [
        { name: 'PostgreSQL', context: 'Relational storage and database-enforced rules via Supabase.' },
      ],
    },
    {
      id: 'tools',
      title: 'Development Tools',
      shortTitle: 'Tooling',
      items: [
        { name: 'Git & GitHub', context: 'Version control, public repositories, and pull-request based work.' },
        { name: 'Vite', context: 'Fast local development and static builds for ASTRA and RepoWarp.' },
        { name: 'Vercel', context: 'Deployment for ResuMint, Ghost Reader, Wisdom Vault, RepoWarp, and ASTRA.' },
        { name: 'Playwright / Vitest', context: 'End-to-end and database-layer test coverage for EntryFy.' },
        { name: 'npm', context: 'Package management and project scripts.' },
      ],
    },
    {
      id: 'foundations',
      title: 'Computer Science Foundations',
      shortTitle: 'Foundations',
      items: [
        { name: 'Data structures & algorithms', context: 'Ongoing practice in a public DSA repository.' },
        { name: 'Client-side architecture', context: 'Privacy-preserving apps that run without a custom backend.' },
        { name: 'IndexedDB / browser storage', context: 'Local-first reading library, notes, and backups in Ghost Reader.' },
        { name: 'OCR / PDF tooling', context: 'Text extraction and image OCR in Ghost Reader and DoxDock.' },
      ],
    },
    {
      id: 'emerging',
      title: 'Emerging Interests',
      shortTitle: 'Emerging',
      items: [
        { name: 'AI / ML', context: 'Exploring pretrained transformers for review classification in AeroInsight.' },
        { name: 'PyTorch / U-Net', context: 'Cloud segmentation in StratoSense, trained and evaluated on 38-Cloud scenes.' },
        { name: 'Data-intensive systems', context: 'Learning how larger datasets are queried and presented.' },
        { name: 'Space technology', context: 'A horizon I want to study, not a completed body of work.' },
      ],
    },
  ],
  journey: [
    {
      id: 'wisdom-vault',
      period: 'May 2026 – Oct 2026',
      title: 'Wisdom Vault with Team Udbhav',
      description:
        'Shipped a mobile-first academic resource platform so CSE classmates can find notes, question banks, and papers in one place.',
      category: 'project',
      href: 'https://github.com/Pawankumar3210/WisdomVault',
    },
    {
      id: 'slug',
      period: 'May 2026 – Present',
      title: 'Organization Lead, SLUG',
      description:
        'Lead the Sapthagiri Libre-Software Users Group, organizing Linux and open-source workshops, hackathons, and student sessions.',
      category: 'opensource',
      href: 'https://www.linkedin.com/company/sapthagiri-libre-software-users-group',
    },
    {
      id: 'doxdock',
      period: 'Aug 2026 – Sep 2026',
      title: 'DoxDock open-source contributions',
      description:
        'Shipped ten merged client-side image and document utilities to DoxDock, including collage, palette extraction, OCR, converters, and a document scanner.',
      category: 'opensource',
      href: 'https://github.com/mithun-srinivas/DoxDock/pulls?q=is%3Apr+author%3APawankumar3210',
    },
    {
      id: 'resumint',
      period: 'Sep 2026 – Oct 2026',
      title: 'ResuMint résumé builder',
      description:
        'Built an ATS-friendly, privacy-first resume product with Team Udbhav, including in-browser editing and export.',
      category: 'project',
      href: 'https://github.com/Pawankumar3210/ResuMint',
    },
    {
      id: 'sih-bis',
      period: 'Oct 2026',
      title: 'SIH-BIS standards assistant',
      description:
        'Contributed to a Smart India Hackathon team build of a BIS standards and compliance assistant, including a multilingual RAG help flow and a containerized stack.',
      category: 'hackathon',
      href: 'https://github.com/Pawankumar3210/SIH-BIS',
    },
    {
      id: 'aeroinsight',
      period: 'Oct 2026',
      title: 'AeroInsight review analysis',
      description:
        'Explored data-intensive analysis of airline passenger reviews using Spark SQL and a pretrained transformer for sentiment labels.',
      category: 'learning',
      href: 'https://github.com/Pawankumar3210/AeroInsight',
    },
    {
      id: 'repowarp',
      period: 'Oct 2026',
      title: 'RepoWarp 3D commit atlas',
      description:
        'Turned public commit histories into traversable 3D lanes and historical codebase snapshots, with deep links and exports.',
      category: 'project',
      href: 'https://github.com/Pawankumar3210/RepoWarp',
    },
    {
      id: 'ghostreader',
      period: 'Nov 2026',
      title: 'Ghost Reader reading workspace',
      description:
        'Built a local-first reader for public articles, e-paper pages, and uploaded documents, with transparent access verdicts, OCR, and on-device library storage.',
      category: 'project',
      href: 'https://github.com/Pawankumar3210/GhostReader',
    },
    {
      id: 'stratosense',
      period: 'Nov 2026',
      title: 'StratoSense cloud segmentation',
      description:
        'Trained and evaluated a U-Net on 38-Cloud satellite imagery, then served it through a FastAPI service and a React analysis workspace with measured test results.',
      category: 'project',
      href: 'https://github.com/Pawankumar3210/StratoSense',
    },
    {
      id: 'entryfy',
      period: 'Nov 2026 – Dec 2026',
      title: 'EntryFy event ticketing platform',
      description:
        'Delivered an event registration and ticketing platform as a five-member Software Testing mini-project, including QR check-in, role-based workflows, and automated test evidence.',
      category: 'project',
      href: 'https://github.com/Pawankumar3210/Entryfy',
    },
    {
      id: 'dsa',
      period: 'Present',
      title: 'CSE study and structured DSA practice',
      description:
        'Core computer science study with a public data structures and algorithms repository for consistent problem-solving practice.',
      category: 'education',
      href: 'https://github.com/Pawankumar3210/DSA',
    },
    {
      id: 'next-orbit',
      period: 'Next',
      title: 'Future focus',
      description:
        'Continued work in software engineering, applied AI/ML, data-intensive systems, open source, and space technology.',
      category: 'future',
      href: '#trajectory',
    },
  ],
  trajectory: [
    {
      id: 'engineering',
      title: 'Advanced software engineering',
      shortLabel: 'Craft',
      description:
        'I want to write software that stays understandable as it grows — clearer architecture, stronger testing habits, and more deliberate APIs.',
      related: 'ResuMint and Wisdom Vault are the current proving ground.',
    },
    {
      id: 'aiml',
      title: 'AI and machine learning',
      shortLabel: 'AI / ML',
      description:
        'I am learning how models can sit beside real products, starting with classification and analysis rather than claiming production ML expertise.',
      related: 'AeroInsight and StratoSense are early experiments in this direction.',
    },
    {
      id: 'data',
      title: 'Data-intensive systems',
      shortLabel: 'Data',
      description:
        'I want a firmer grasp of how larger datasets are stored, queried, and turned into interfaces people can trust.',
      related: 'AeroInsight is the current data-analysis experiment.',
    },
    {
      id: 'oss',
      title: 'Open-source development',
      shortLabel: 'Open source',
      description:
        'I plan to keep contributing focused, reviewable changes — especially tools that protect user data by staying on-device.',
      related: 'DoxDock is the current open-source thread.',
    },
    {
      id: 'space',
      title: 'Space technology and computing',
      shortLabel: 'Space',
      description:
        'Space systems sit at the far edge of this map. I am interested in the computing problems around them and am honest that this is still an interest, not a résumé line.',
    },
  ],
  contact: {
    heading: 'Let’s build something useful',
    body: "I'm open to internships, early-career roles, and collaborations on software that solves real problems.",
    channels: [
      {
        id: 'github',
        label: 'GitHub',
        href: 'https://github.com/Pawankumar3210',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/pawan-kumar-g/',
      },
      {
        id: 'email',
        label: 'Email',
        href: 'mailto:pawankumarg881156@gmail.com',
      },
    ],
  },
  paletteShortcut: 'Ctrl/⌘ + K',
  terminalShortcut: 'Ctrl/⌘ + J',
}

export const publicContact = portfolio.contact.channels.filter(
  (channel) => Boolean(channel.href),
)

export const visibleMilestones = portfolio.journey.filter(
  (item) => item.title.trim() && item.description.trim(),
)
