import type { Role } from '../types';

/**
 * Certifications and completed training, most relevant first.
 * Uses the Role shape so it renders like the rows above it. Leave
 * `points` empty when there is nothing to add beyond the title.
 */
export const certifications: Role[] = [
  {
    title: 'CompTIA A+',
    org: 'CompTIA',
    period: 'In progress',
    points: [],
  },
  {
    title: 'AWS Academy Graduate, Cloud Foundations',
    org: 'Amazon Web Services',
    period: 'Completed',
    points: [],
  },
  {
    title: 'Anthropic Academy',
    org: 'Anthropic',
    period: 'May 2026',
    points: [
      'Completed AI Fluency, Claude 101, Claude Code 101, Claude Code in Action, and Introduction to Agent Skills.',
    ],
  },
];
