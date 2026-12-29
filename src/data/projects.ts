export type ProjectCategory = 'all' | 'systems' | 'fullstack';

export interface Project {
  id: string;
  title: string;
  date: string;
  category: Exclude<ProjectCategory, 'all'>;
  summary: string;
  tech: string[];
  details: string[];
  repoUrl?: string;
}

export const projects: Project[] = [
  {
    id: 'market-data-broker',
    title: 'Quantitative Market-Data Message Broker',
    date: 'Oct 2026',
    category: 'systems',
    summary:
      'A Kafka-inspired distributed message broker built from scratch in Java for reliable producer-consumer communication under real-time market-data workloads.',
    tech: ['Java 17', 'Apache ZooKeeper', 'Maven', 'Distributed Systems'],
    details: [
      'Engineered a fault-tolerant broker-centric event-processing architecture supporting concurrent, decoupled publishing and consumption across distributed nodes.',
      'Implemented ZooKeeper-based broker discovery, node controller election, and partition leadership management.',
      'Built active broker membership monitoring and controller-driven partition rebalancing to handle node failures cleanly.',
    ],
    repoUrl: 'https://github.com/ojas1222',
  },
  {
    id: 'fluxflow',
    title: 'FluxFlow — Energy-Sharing Platform',
    date: 'Jul 2026',
    category: 'fullstack',
    summary:
      'End-to-end software platform for an intelligent energy-sharing system featuring real-time energy monitoring, digital token accounting, and automated transaction workflows.',
    tech: ['Vanilla JS', 'Vite', 'PostgreSQL', 'Supabase', 'REST API'],
    details: [
      'Designed the relational database schema, authentication flows, and RESTful APIs to support secure peer-to-peer energy transactions.',
      'Integrated real-time energy monitoring and data synchronization between client dashboards and backend state.',
      'Managed version control and collaborative workflows through GitHub.',
    ],
    repoUrl: 'https://github.com/ojas1222',
  },
];