import type { ClientAccount, Quote, VideoTestimonial } from './schema'

export const proofPage = {
  eyebrow: 'Experience',
  titleThin: 'Support across',
  titleBold: 'teams and systems.',
  bands: { videos: 'Client clips', quotes: 'Feedback', clients: 'Selected experience' },
  lede: 'I help teams stay organized behind the scenes, combining hands-on operations support with technical writing, document management, and knowledge-base experience.',
}

export const clientAccounts: ClientAccount[] = [
  {
    label: 'Upwork · 2026',
    role: 'Executive Virtual Assistant',
    responsibilities: [
      'Support the founder and creative lead of an independent media and entertainment company.',
      'Coordinate production, publishing, marketing, and business development projects.',
      'Compare vendor quotes and turn research into recommendations for the founder.',
      'Follow up with partners and track approved tasks through completion.',
    ],
    tags: ['Executive support', 'Project coordination', 'Business research', 'Vendor sourcing'],
  },
  {
    label: 'Upwork · 2026',
    role: 'Creative Operations Assistant',
    responsibilities: [
      'Track deadlines and production schedules in shared spreadsheets.',
      'Prepare checklists and organize files for recurring content projects.',
      'Update task lists to reflect feedback and schedule changes.',
    ],
    tags: ['Operations support', 'Project coordination', 'Tracking'],
  },
  {
    label: 'Upwork · 2026',
    role: 'Creative Project Assistant',
    responsibilities: [
      'Organized character files and visual references for an original anime and manga project.',
      'Checked scripts against story timelines and flagged inconsistencies.',
      'Prepared production notes and checklists for writers and artists.',
    ],
    tags: ['Project support', 'File organization', 'Content coordination'],
  },
  {
    label: 'Upwork · 2026',
    role: 'SaaS Product Technical Writer',
    responsibilities: [
      'Wrote help articles, product guides, and release notes for SaaS users.',
      'Kept internal and customer-facing documentation up to date.',
      'Tracked article status and organized the knowledge base in Airtable.',
    ],
    tags: ['SaaS documentation', 'Help center articles', 'Knowledge base', 'Airtable'],
  },
  {
    label: 'Upwork · 2026',
    role: 'Virtual Assistant – Administrative Support',
    responsibilities: [
      'Organized assigned tasks and files for a growing business.',
      'Designed client materials in Canva and prepared final files for handoff.',
    ],
    tags: ['Virtual assistance', 'Administrative support', 'Canva'],
  },
  {
    label: 'Yempo Solutions · 2024',
    role: 'Technical Writer – Document Management & ISO Compliance',
    responsibilities: [
      'Maintain controlled documents in Confluence and register document IDs in Airtable.',
      'Track requests in Jira and coordinate document reviews across teams.',
      'Update procedures as workflows change to support ISO 9001 compliance.',
    ],
    tags: ['Technical writing', 'Document management', 'ISO compliance'],
  },
  {
    label: 'Concentrix · 2023–2024',
    role: 'Knowledge Base Technical Writer',
    responsibilities: [
      'Maintained 100+ articles in an internal knowledge base.',
      'Coordinated content reviews and approvals with subject matter experts.',
      'Updated instructions to reflect changes in team processes.',
    ],
    tags: ['Knowledge base', 'Technical writing', 'Content governance'],
  },
  {
    label: 'RT Lawrence · 2021–2023',
    role: 'Document Specialist & Product Team Coordinator',
    responsibilities: [
      'Wrote software manuals, installation guides, and training materials.',
      'Developed documentation standards for the team.',
      'Coordinated daily tasks for a nine-person team across product, development, QA, and documentation.',
    ],
    tags: ['Documentation', 'Software manuals', 'Team coordination', 'Administrative support'],
  },
  {
    label: 'Freelance · 2017–2021',
    role: 'Freelance Writer & Editor',
    responsibilities: [
      'Researched topics and wrote content based on client briefs.',
      'Edited drafts for clarity and proofread the final copy.',
      'Organized revisions and delivered finished work to clients.',
    ],
    tags: ['Content writing', 'Editing', 'Client support'],
  },
]

/** Real client clips and direct quotes can be added once portfolio-safe versions are supplied. */
export const videoTestimonials: VideoTestimonial[] = []
export const communityQuotes: Quote[] = []
