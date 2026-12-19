// All site content lives here, so updates never require touching the layout code.

export const profile = {
  name: 'Ayusha Kar',
  role: 'Software Engineer · MSc Computer Science & Engineering @ TU/e',
  tagline:
    'I turn slow, manual processes into reliable software and AI tools that people actually use. Formerly Software Engineer 2 at Dell Technologies, now pursuing a Master of Science in Computer Science and Engineering at TU Eindhoven.',
  location: 'Eindhoven, Netherlands',
  email: 'ayushakar1@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ayusha-kar-98b488207/',
  github: 'https://github.com/ayushakar1',
  cv: 'https://drive.google.com/drive/folders/1qd9ZUYSJxxF2pbCB1-DJideUoy3BdOUi',
  photo: '/profile.jpg',
  openTo: 'Open to working student roles (16 hrs/week) and summer 2027 internships',
}

export const stats = [
  ['2.5 yrs', 'at Dell Technologies'],
  ['200+', 'monthly users of my AI assistant'],
  ['69K+', 'code vulnerabilities resolved'],
  ['50+', 'junior engineers mentored'],
]

export const about = [
  'I am a software engineer who enjoys the moment a tedious task disappears and people get time back for real work. At Dell Technologies I spent two and a half years in the CI/CD and DevOps team, building AI tooling, self-service portals and automated tests, and I was promoted to Software Engineer 2.',
  'Today I am doing my MSc in Computer Science and Engineering (Systems Intelligence) at TU Eindhoven, focusing on data-intensive, distributed and real-time systems. Outside engineering I have always built communities, from leading Google Developer Student Clubs to bringing more women into tech as a Microsoft Learn Student Ambassador.',
]

export const experience = [
  {
    role: 'Software Engineer 2',
    org: 'Dell Technologies',
    place: 'Bengaluru, India',
    id: 'dell',
    period: 'Aug 2024 – Aug 2026',
    note: 'Promoted from Software Engineer 1 in Feb 2026 · CI/CD & DevOps team',
    points: [
      'Built an internal AI assistant with LLM pipelines, used by 200+ engineers every month to generate CI/CD configurations.',
      'Replaced a manual, manager-approved access process with a self-service portal (C#/.NET Core, React), saving 1–2 working days per request.',
      'Led the re-architecture of a monolithic DevOps platform into 14+ independently deployable modules, cutting load time by ~35%.',
      'Delivered security compliance features that resolved 69K+ code vulnerabilities, and wrote 100+ end-to-end and integration tests.',
      'Development Committee Lead of the IT Development Program: ran hackathons and mentored 50+ junior engineers.',
    ],
  },
  {
    role: 'Software Development Engineer Intern',
    org: 'Dell Technologies',
    place: 'Bengaluru, India',
    id: 'services',
    period: 'Jan 2024 – May 2024',
    points: [
      'Redesigned the legacy dell.com services page with React and .NET 6, reaching the projected 40% increase in customer engagement within two weeks.',
    ],
  },
  {
    role: 'Undergraduate Intern · Core Shopping Experience',
    org: 'Dell Technologies',
    place: 'Hyderabad, India',
    id: 'validation',
    period: 'May 2023 – Jul 2023',
    points: [
      'Built a full-stack product validation tool for dell.com (.NET 6, WCF, REST API, React) that flags failures before customers see them, reducing incidents.',
    ],
  },
]

export const projects = [
  {
    id: 'estimator',
    title: 'Graph Query Cardinality Estimator',
    tags: ['C++', 'Statistics', 'Databases'],
    text: 'Team project at TU/e: a statistical estimator that predicts query result sizes for an in-memory graph database, using Markov-chain statistics, sampling and a Bloom filter.',
    result: 'Mean q-error 1.41 at 0.17 µs per estimate · benchmark score 68,877 → 7.85',
  },
  {
    id: 'assistant',
    title: 'DevOps AI Assistant',
    tags: ['LLMs', 'LangChain', 'Automation'],
    text: 'An internal assistant at Dell that turns plain-language requests into ready-to-use CI/CD configurations, removing repetitive set-up work.',
    result: 'Used by 200+ engineers every month',
  },
  {
    id: 'gaze',
    title: 'Eye-Gaze Estimation under Low-Quality Imaging',
    tags: ['Python', 'PyTorch', 'Computer Vision'],
    text: "Bachelor's research: CNN models for gaze estimation that stay robust to poor lighting and occlusion, with a real-time Streamlit demo.",
    result: 'Proposed squint-based gaze estimation as a new direction',
  },
  {
    id: 'stereo',
    title: 'AR/VR Mentoring Platform',
    tags: ['Hackathon', 'AR/VR', 'Accessibility'],
    text: 'A mentoring platform for students with special needs, built for the Smart India Hackathon (Ministry of Education, Govt. of India).',
    result: 'Grand Finalist, selected from 30,000+ entries',
  },
]

export const skills = [
  ['Languages', ['Python', 'C#', 'C++', 'TypeScript', 'JavaScript', 'SQL', 'Bash']],
  ['Backend & Frontend', ['.NET Core', 'REST APIs', 'Microservices', 'React', 'Micro-frontends', 'Cassandra']],
  ['AI & Data', ['LLM pipelines', 'LangChain', 'LangGraph', 'PyTorch', 'scikit-learn', 'Power BI', 'Excel']],
  ['Cloud & DevOps', ['Microsoft Azure', 'AWS', 'CI/CD', 'Docker', 'Git', 'Playwright', 'Jest', 'Agile/Scrum']],
]

export const leadership = [
  ['Google Developer Student Clubs Lead', 'IIIT Bhubaneswar · 2022–23', 'Built and led a core team that was 70% women; ran ML and app development workshops.'],
  ['Microsoft Learn Student Ambassador', 'Microsoft · 2021–present', "Grew women's participation in campus tech events by 125%."],
  ['Social Media Lead, E-Cell', 'IIIT Bhubaneswar · 2021–23', "Led social media and supported marketing and PR for the entrepreneurship cell's events."],
  ['Placement Coordinator', 'IIIT Bhubaneswar · 2022–24', 'The link between recruiting companies and students during campus hiring.'],
]

export const education = [
  ['MSc Computer Science and Engineering', 'Eindhoven University of Technology (TU/e)', 'Sep 2026 – Aug 2028 (expected) · Systems Intelligence track'],
  ['B.Tech Computer Engineering', 'International Institute of Information Technology, Bhubaneswar', '2020 – 2024 · CGPA 8.73/10'],
]

export const languages = 'English (C1, IELTS 7.5) · Odia (native) · Hindi · Dutch (learning)'

// --- Interactive graphics -------------------------------------------------

export const cluster = {
  healthy: 'A model of a fault-tolerant system. Select a node to take it offline.',
  broken: (n) => `${n} ${n === 1 ? 'node' : 'nodes'} offline. Traffic has been rerouted.`,
  action: 'Simulate a failure',
}

// The demos next to each project. The key matches the project `id`.
export const demos = {
  estimator: {
    label: 'A grid of table rows with the sampled rows highlighted',
    rate: 'Sample size',
    again: 'New sample',
    sampled: 'Rows sampled',
    estimate: 'Estimated matches',
    actual: 'Actual matches',
    error: 'Q-error (1 is perfect)',
    note: 'A simplified view of sampling, one of the techniques in the project.',
  },
  assistant: {
    label: 'Example requests',
    note: 'A scripted illustration of the idea, not the internal Dell tool.',
    requests: [
      {
        ask: 'Run the tests on every pull request',
        config: 'on: pull_request\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm ci\n      - run: npm test',
      },
      {
        ask: 'Build a Docker image when main changes',
        config: 'on:\n  push:\n    branches: [main]\njobs:\n  image:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: docker build -t app .',
      },
      {
        ask: 'Deploy every night at 2 am UTC',
        config: "on:\n  schedule:\n    - cron: '0 2 * * *'\njobs:\n  deploy:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: ./deploy.sh",
      },
    ],
  },
  gaze: {
    label: 'Two wireframe eyes whose gaze follows your pointer',
    light: 'Light level',
    note: 'Gaze vectors follow your pointer. Lower the light to add image noise.',
  },
  stereo: {
    label: 'A small virtual scene, drawn once for each eye',
    note: 'A stereo scene, rendered once per eye. Move across it to look around.',
  },
}

// Which work used which skill. Only list links that the text above supports.
export const skillMap = {
  start: 'React',
  hint: 'Select a highlighted skill to see where I used it.',
  heading: (skill) => `Where I used ${skill}`,
  work: [
    { id: 'estimator', title: 'Graph query cardinality estimator', href: '#estimator' },
    { id: 'assistant', title: 'DevOps AI assistant', href: '#assistant' },
    { id: 'portal', title: 'Self-service access portal', href: '#dell' },
    { id: 'services', title: 'dell.com services page', href: '#services' },
    { id: 'validation', title: 'Product validation tool', href: '#validation' },
    { id: 'gaze', title: 'Eye-gaze estimation', href: '#gaze' },
  ],
  usedIn: {
    Python: ['gaze'],
    'C#': ['portal'],
    'C++': ['estimator'],
    '.NET Core': ['portal'],
    'REST APIs': ['validation'],
    React: ['portal', 'services', 'validation'],
    'LLM pipelines': ['assistant'],
    LangChain: ['assistant'],
    PyTorch: ['gaze'],
    'CI/CD': ['assistant'],
  },
}
