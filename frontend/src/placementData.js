export const navItems = [
  { label: 'Overview', path: '/dashboard' },
  { label: 'Knowledge Hub', path: '/knowledge-hub' },
  { label: 'Placement Hub', path: '/placement-hub' },
  { label: 'Resume Analyzer', path: '/resume-analyzer' },
  { label: 'Forum', path: '/discussion-forum' },
  { label: 'Analytics', path: '/analytics' },
]

export const getCompanySlug = (companyName) => companyName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

export const companies = [
  {
    name: 'TCS Digital',
    role: 'Software Engineer',
    package: '7 LPA',
    status: 'Applications open',
    stack: ['Aptitude', 'Java', 'SQL'],
    description: 'Focus on coding basics, DBMS, OOP, and communication rounds.',
    roadmap: [
      'Practice timed aptitude sets and verbal reasoning daily.',
      'Revise Java OOP, exception handling, collections, and basic debugging.',
      'Solve SQL joins, grouping, subqueries, and normalization questions.',
      'Prepare project explanations with role, impact, and technical tradeoffs.',
      'Run one technical and one HR mock before the final interview.',
    ],
  },
  {
    name: 'Infosys',
    role: 'Systems Engineer',
    package: '5 LPA',
    status: 'Drive soon',
    stack: ['Python', 'DBMS', 'HR'],
    description: 'Practice problem solving, pseudo code, and project explanations.',
    roadmap: [
      'Build speed in pseudo code, pattern questions, and basic problem solving.',
      'Revise Python fundamentals, functions, strings, lists, and dictionaries.',
      'Prepare DBMS basics with keys, joins, transactions, and indexing concepts.',
      'Create crisp answers for strengths, projects, relocation, and role fit.',
      'Attempt two full mock tests before the drive window opens.',
    ],
  },
  {
    name: 'Accenture',
    role: 'Associate Developer',
    package: '4.5 LPA',
    status: 'Prep track active',
    stack: ['Aptitude', 'Verbal', 'Coding'],
    description: 'Revise quantitative aptitude, English, and array/string questions.',
    roadmap: [
      'Complete quantitative aptitude drills for percentages, time, work, and profit.',
      'Practice reading comprehension, sentence correction, and business communication.',
      'Solve beginner array, string, loop, and function-based coding problems.',
      'Prepare scenario answers for teamwork, conflict, and learning agility.',
      'Review resume projects and map each project to a business outcome.',
    ],
  },
  {
    name: 'Zoho',
    role: 'Member Technical Staff',
    package: '8 LPA',
    status: 'High priority',
    stack: ['DSA', 'C++', 'Projects'],
    description: 'Prepare recursion, dynamic programming, debugging, and low-level design basics.',
    roadmap: [
      'Strengthen arrays, strings, recursion, backtracking, and dynamic programming.',
      'Practice debugging existing code and explaining time and space complexity.',
      'Revise C++ STL, classes, memory basics, and clean function design.',
      'Prepare one deep project walkthrough with architecture and edge cases.',
      'Take a whiteboard-style mock focused on problem breakdown and communication.',
    ],
  },
]

export const interviewExperiences = [
  {
    company: 'Zoho',
    author: 'Final year CSE',
    rounds: '5 rounds',
    takeaway: 'Arrays, recursion, SQL joins, and a detailed project discussion were repeated themes.',
  },
  {
    company: 'TCS Digital',
    author: 'ECE senior',
    rounds: '3 rounds',
    takeaway: 'Aptitude speed mattered, followed by Java OOP concepts and confident HR answers.',
  },
  {
    company: 'Accenture',
    author: 'IT senior',
    rounds: '4 rounds',
    takeaway: 'Communication, basic coding, and scenario-based questions carried the interview.',
  },
]

export const roadmaps = [
  {
    title: 'DSA Interview Track',
    progress: '72%',
    steps: ['Arrays and strings', 'Stacks and queues', 'Trees and graphs', 'Dynamic programming'],
  },
  {
    title: 'Product Company Track',
    progress: '48%',
    steps: ['Core CS', 'System design basics', 'Resume projects', 'Mock interviews'],
  },
  {
    title: 'Service Company Track',
    progress: '84%',
    steps: ['Aptitude', 'Verbal ability', 'Coding basics', 'HR preparation'],
  },
]
