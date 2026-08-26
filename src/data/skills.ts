import type { SkillGroup } from '@/types';

export const skillGroups: SkillGroup[] = [
  {
    title: 'Backend',
    items: [
      'PHP',
      'Laravel',
      'REST APIs',
      'MySQL',
      'PostgreSQL',
      'JWT Authentication',
      'Laravel Sanctum',
      'Third-Party API Integration',
      'Role & Permission Systems',
    ],
  },
  {
    title: 'Frontend',
    items: ['React', 'JavaScript', 'Tailwind CSS', 'HTML', 'CSS', 'Vite'],
  },
  {
    title: 'Laravel Ecosystem',
    items: ['Livewire', 'Filament', 'Spatie Permission'],
  },
  {
    title: 'Other',
    items: ['Git', 'GitHub', 'GitLab', 'Docker', 'Redis', 'Pusher'],
  },
];
