import type { Project } from '@/types';

export const projects: Project[] = [
  {
    slug: 'zi-money',
    name: 'Zi Money',
    tagline: 'International Money Transfer Platform',
    description:
      'A secure cross-border remittance system with full KYC and identity verification workflows, built for regulatory compliance and financial-grade reliability.',
    stack: ['Laravel', 'MySQL', 'AWS', 'Third-Party APIs'],
    highlights: [
      'Built a secure cross-border remittance system with full KYC and identity verification workflows.',
      'Integrated multiple payment gateways with compliance rules and immutable audit logging for regulatory reporting.',
    ],
  },
  {
    slug: 'wellness-bali',
    name: 'Wellness Bali',
    tagline: 'Booking & Real-Time Platform',
    description:
      'An appointment booking engine with real-time confirmation, live availability, and location-aware notifications for a wellness services business.',
    stack: ['Laravel', 'MySQL', 'Firebase'],
    highlights: [
      'Developed an appointment booking engine with real-time confirmation and availability handling.',
      'Implemented live chat, push notifications, and real-time location tracking via Firebase.',
    ],
  },
  {
    slug: 'rizyd-system',
    name: 'Rizyd System',
    tagline: 'Real Estate Platform',
    description:
      'A multi-role real estate platform coordinating customers, agents, surveyors, valuers, and lawyers through a structured case workflow.',
    stack: ['Laravel', 'MySQL', 'Vue.js', 'Firebase'],
    highlights: [
      'Designed a five-role platform (Customers, Agents, Surveyors, Valuers, Lawyers) with granular role-based access control.',
      'Built multi-stage workflow management routing property cases between roles with state validation.',
    ],
  },
  {
    slug: 'elev-system',
    name: 'ELEV System',
    tagline: 'Driving School Platform',
    description:
      'Backend services and REST APIs powering a driving school’s web and mobile clients, with automated, two-way lesson scheduling.',
    stack: ['Laravel', 'MySQL', 'Google APIs'],
    highlights: [
      'Developed backend services and REST APIs powering both web and mobile clients.',
      'Integrated Google Calendar API for automated lesson scheduling and two-way synchronisation.',
    ],
    link: 'https://www.elev-system.dk',
  },
];
