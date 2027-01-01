import { github } from './links'

export type Project = {
  id: string
  name: string
  category: string
  pitch: string
  story: string
  stack: string[]
  link?: string
  repository?: string
  example: {
    title: string
    choices: { label: string; detail: string; source: string }[]
  }
}

export const projects: Project[] = [
  {
    id: 'vision',
    name: 'VISION',
    category: 'Open-source AI assistant',
    pitch: 'Run Windows tasks by voice and check progress from Android.',
    story:
      'I built VISION to keep tasks running when an AI provider hits a limit. The Windows app keeps track of completed steps. In review mode, you approve each click or keystroke.',
    stack: ['Python', 'FastAPI', 'Playwright', 'Android'],
    repository: github + '/VISION',
    example: {
      title: 'Find release notes',
      choices: [
        {
          label: 'Provider switch',
          detail:
            'When Gemini hits a rate limit, NVIDIA picks up the task with the downloads page still open.',
          source: 'Gemini → NVIDIA · Same browser session',
        },
        {
          label: 'Review the click',
          detail:
            'NVIDIA suggests opening “Release notes”. VISION waits for you to approve this one click.',
          source: 'Awaiting approval · Expires in 5 minutes',
        },
      ],
    },
  },
  {
    id: 'disargency',
    name: 'DISARGENCY',
    category: 'Offline field notes for humanitarian teams',
    pitch: 'Record a request offline and hand over encrypted field notes.',
    story:
      'I built DISARGENCY for field teams working without a network. With permission, a responder records a request, checks the transcript with the speaker and shares an encrypted notebook with the next team. Speech recognition runs on the device in eight languages, including Urdu, English and Arabic.',
    stack: ['Rust', 'SQLite', 'tinyasr', 'Android', 'SwiftUI'],
    repository: github + '/DISARGENCY',
    example: {
      title: 'Confirm a request for drinking water',
      choices: [
        {
          label: 'Check the transcript',
          detail:
            '“We need drinking water near the school.” The responder reads the note back and checks which entrance the speaker means.',
          source: 'On-device transcription · No connection required',
        },
        {
          label: 'Hand over notes',
          detail:
            'The speaker confirms the east gate. With permission to share the notebook, the responder exports an encrypted file and sends the passphrase separately.',
          source: 'Encrypted notebook · Reviewed by the receiving team',
        },
      ],
    },
  },
  {
    id: 'convobrain',
    name: 'ConvoBrain',
    category: 'Document search',
    pitch: 'Ask a question across uploaded documents.',
    story:
      'I built a chat interface for people who have a question but don’t know which file to open. A Node.js service handles the requests to OpenAI, keeping the API key out of the browser.',
    stack: ['TypeScript', 'React', 'Node.js', 'OpenAI'],
    repository: github + '/CONVO-BRAIN-AI',
    example: {
      title: 'Ask the team handbook',
      choices: [
        {
          label: 'What can I expense?',
          detail:
            'You can expense up to $500 for a desk, chair or monitor. Include a receipt with your request.',
          source: 'Team handbook · Home office, p. 12',
        },
        {
          label: 'When are expenses paid?',
          detail: 'Submit your receipts by the 20th to get reimbursed in the same month’s payroll.',
          source: 'Team handbook · Payroll, p. 14',
        },
      ],
    },
  },
  {
    id: 'neurocalm',
    name: 'NeuroCalm',
    category: 'AI coaching',
    pitch: 'Track daily habits and talk through a difficult day.',
    story:
      'A habit tracker can tell you how yesterday went. I wanted to make the next step easier, too. NeuroCalm combines daily mood and habit logs with an AI coach so people can try a small exercise and track changes over time.',
    stack: ['React', 'OpenAI', 'Firebase'],
    link: 'https://neuro-calm.vercel.app/',
    example: {
      title: 'Check in with the coach',
      choices: [
        {
          label: 'I keep getting distracted',
          detail:
            'Pick one task and write down its first step. Close your other tabs and give just that step five minutes.',
          source: 'Focus · Single-task exercise',
        },
        {
          label: 'I want to build a habit',
          detail:
            'Choose a routine you already have. What’s one small thing you can do right after it, like taking a walk after lunch?',
          source: 'Habits · Pairing routines',
        },
      ],
    },
  },
  {
    id: 'pilot',
    name: 'Support Pilot',
    category: 'Shopify automation',
    pitch: 'Answer routine questions about orders and returns.',
    story:
      '“Where’s my order?” is a simple question that can send a support rep through three different tabs. I built a Shopify assistant that uses store and order details to answer common customer questions in the conversation.',
    stack: ['Next.js', 'Shopify', 'Supabase', 'TypeScript'],
    repository: github + '/Support-Pilot',
    example: {
      title: 'Ask about order #1042',
      choices: [
        {
          label: 'Where’s my order?',
          detail:
            'Your package left the warehouse this morning. The courier expects to deliver it on Friday, between 10 am and 2 pm.',
          source: 'Order #1042 · In transit',
        },
        {
          label: 'Can I return it?',
          detail:
            'Yes. You can return this item in its original packaging for up to 30 days after delivery.',
          source: 'Store policy · Standard returns',
        },
      ],
    },
  },
  {
    id: 'goldtrack',
    name: 'GoldTrack',
    category: 'Market analytics',
    pitch: 'Compare precious metals and track a portfolio.',
    story:
      'I put market prices, daily movement and portfolio tracking in one dashboard. Investors can switch between gold and silver, check the day’s range and explore AI-assisted market analysis.',
    stack: ['Vite', 'Firebase', 'Gemini'],
    link: 'https://goldtrack.lovable.app/',
    example: {
      title: 'Compare the trading range',
      choices: [
        {
          label: 'Gold',
          detail: '$2,078.97 per oz · +2.23%',
          source: '24 hours · Low $2,043.20 / High $2,089.50',
        },
        {
          label: 'Silver',
          detail: '$26.14 per oz · +3.08%',
          source: '24 hours · Low $25.31 / High $26.40',
        },
      ],
    },
  },
  {
    id: 'navigator',
    name: 'Career Navigator',
    category: 'Interactive data visualization',
    pitch: 'Explore career paths and the skills they have in common.',
    story:
      'I turned a career questionnaire into a map you can explore. A scoring system matches interests to roles, and a D3 graph connects each role to the skills behind it.',
    stack: ['React', 'TypeScript', 'D3.js'],
    link: 'https://warraich-11.github.io/CAREER-PATH-NAVIGATOR-AI/',
    repository: github + '/CAREER-PATH-NAVIGATOR-AI',
    example: {
      title: 'Explore a career path',
      choices: [
        {
          label: 'Frontend developer',
          detail: 'Start with JavaScript and CSS, then build a small interface in React. Design sense helps you turn a layout into a usable product.',
          source: 'Skill map · Programming and design',
        },
        {
          label: 'UX designer',
          detail: 'Start with user research, sketch a workflow and test a prototype in Figma. The next step is to watch someone use it.',
          source: 'Skill map · Research and prototyping',
        },
      ],
    },
  },
  {
    id: 'solarspark',
    name: 'SolarSpark',
    category: 'Solar energy calculator',
    pitch: 'Turn a monthly electricity bill into a solar sizing estimate.',
    story:
      'I built a calculator for households in Pakistan comparing solar plans. Visitors enter their electricity bill in rupees, see a suggested system size and can share the estimate with an installer.',
    stack: ['React', 'TypeScript', 'Express', 'Framer Motion'],
    link: 'https://warraich-11.github.io/SOLARSPARK/',
    repository: github + '/SOLARSPARK',
    example: {
      title: 'Choose a monthly bill',
      choices: [
        {
          label: 'PKR 12,000',
          detail: 'The Starter plan suggests a 3–5 kW system. At the calculator’s assumed 85% savings rate, that works out to PKR 10,200 a month.',
          source: 'Illustrative estimate · PKR 122,400 per year',
        },
        {
          label: 'PKR 30,000',
          detail: 'The Premium plan suggests a 7–10 kW system. At the same assumed 85% savings rate, that works out to PKR 25,500 a month.',
          source: 'Illustrative estimate · PKR 306,000 per year',
        },
      ],
    },
  },
]

export function projectPath(project: Project) {
  return '/work/' + project.id + '/'
}

export function projectAt(path: string) {
  const normalized = path.replace(/index\.html$/, '').replace(/\/?$/, '/')
  return projects.find(project => projectPath(project) === normalized)
}
