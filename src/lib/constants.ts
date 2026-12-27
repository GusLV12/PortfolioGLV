import type { Experience, Page, Site } from './types'

export const LINKS = {
  github: 'https://github.com/GusLV12/',
  linkedin: 'https://www.linkedin.com/in/gustavo-linares-villegas-5a39a325a/',
  cv: '/CV-ats-GLV.pdf',
  mail: 'mailto:guslinaresv@gmail.com',
  instagram: 'https://www.instagram.com/ancap.tattoo/',
  medium: '#',
  discord: '#',
}

// Global
export const SITE: Site = {
  TITLE: 'Astro Sphere',
  DESCRIPTION:
    'Welcome to Astro Sphere, a portfolio and blog for designers and developers.',
  AUTHOR: 'Mark Horn',
}

// Work Page
export const WORK: Page = {
  TITLE: 'Work',
  DESCRIPTION: 'Places I have worked.',
}

// Blog Page
export const BLOG: Page = {
  TITLE: 'Blog',
  DESCRIPTION: 'Writing on topics I am passionate about.',
}

// Projects Page
export const PROJECTS: Page = {
  TITLE: 'Projects',
  DESCRIPTION: 'Recent projects I have worked on.',
}

// Search Page
export const SEARCH: Page = {
  TITLE: 'Search',
  DESCRIPTION: 'Search all posts and projects by keyword.',
}

// Study Page
export const STUDIES = [
  {
    title: '...',
    institution: 'Udemy',
    link: 'https://www.udemy.com/',
    date: '2018 - 2022',
  },
  {
    title: '...',
    institution: 'Youtube',
    link: 'https://www.youtube.com/@midulive',
    date: '2018 - 2022',
  },
  {
    title: '...',
    institution: 'ESCOM',
    link: 'https://www.escom.ipn.mx/',
    date: '2023 - Present',
  },
]

export const EXPERIENCE: Experience[] = [
  {
    company: 'Compuevolución',
    position: 'Full Stack .NET Developer',
    start: 'March 2025',
    end: 'Present',
    tasks: [
      'Developed and maintained full stack solutions with C#, .NET 10, ASP.NET Core, REST APIs and TypeScript, keeping internal and customer workflows reliable.',
      'Fixed CFDI electronic invoicing and stamping errors, reducing administrative mistakes.',
      'Corrected the subscription license validity logic, improving visibility of renewals.',
      'Reviewed and documented licensing data in Microsoft Partner Center to detect inconsistencies.',
      'Implemented an audit trail linked to support tickets to make changes traceable.',
      'Resolved data persistence defects through root cause analysis.',
      'Designed interface mockups and the home dashboard of an internal management platform.',
    ],
    highlights: [
      {
        title: 'Full stack delivery',
        text: 'C#, .NET 10, ASP.NET Core, REST APIs and TypeScript behind internal and customer workflows.',
      },
      {
        title: 'Electronic invoicing',
        text: 'Fixed CFDI and stamping errors, reducing administrative mistakes.',
      },
      {
        title: 'Subscription licensing',
        text: 'Corrected the validity logic, so renewals are easier to track.',
      },
      {
        title: 'Traceability',
        text: 'Built an audit trail linked to support tickets.',
      },
    ],
    stack: ['C#', '.NET 10', 'TypeScript'],
  },
  {
    company: 'WebDeCero',
    position: 'Web Developer',
    start: 'January 2024',
    end: 'February 2025',
    tasks: [
      'Optimized the performance and accessibility of web applications, applying UI/UX principles and WCAG standards.',
      'Designed, developed and maintained APIs and microservices to integrate systems.',
      'Built responsive interfaces for mobile and desktop with React, Vue, Svelte and Next.js.',
      'Developed and optimized databases to ensure integrity and performance.',
      'Deployed and maintained applications on AWS, Azure, Google Cloud, DigitalOcean and Plesk, automating CI/CD processes.',
    ],
    highlights: [
      {
        title: 'Interfaces',
        text: 'Responsive web apps with React, Vue, Svelte and Next.js.',
      },
      {
        title: 'APIs and data',
        text: 'APIs, microservices and databases that connect systems.',
      },
      {
        title: 'Speed and accessibility',
        text: 'Faster pages that follow WCAG standards.',
      },
      {
        title: 'Cloud',
        text: 'Deployments and CI/CD on AWS, Azure and Google Cloud.',
      },
    ],
    stack: [
      'React',
      'Vue',
      'Svelte',
      'Next.js',
      'AWS',
      'Azure',
      'Google Cloud',
    ],
  },
  {
    company: 'NISSAN',
    position: 'Data Analysis Intern',
    start: 'July 2023',
    end: 'December 2023',
    tasks: [
      'Analyzed data at the Mexico City (CDMX) level using Python, PyTorch and Excel.',
    ],
    highlights: [
      {
        title: 'Data analysis',
        text: 'Analyzed data at the Mexico City level with Python, PyTorch and Excel.',
      },
    ],
    stack: ['Python', 'PyTorch', 'Excel'],
  },
]
