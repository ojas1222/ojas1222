export interface SkillGroup {
  label: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    label: 'Languages',
    items: ['Java', 'C', 'C++', 'Python', 'JavaScript','TypeScript', 'SQL', 'HTML5', 'R', 'MATLAB'],
  },
  {
    label: 'Cloud & Databases',
    items: ['PostgreSQL', 'Supabase', 'MongoDB', 'Neo4j', 'Docker', 'Kubernetes', 'GitHub Actions'],
  },
  {
    label: 'Tools & Frameworks',
    items: ['Git', 'Linux', 'Node.js', 'React', 'Pandas', 'NumPy', 'Jupyter'],
  },
  {
    label: 'Core CS',
    items: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'DBMS',
      'Computer Networks',
      'OOP',
      'Cloud Architecture',
    ],
  },
];