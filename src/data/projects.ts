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
        'Built a Kafka-inspired distributed message broker with a custom binary protocol supporting 4 request types and concurrent request handling via a 10-thread worker pool, achieving up to 10000 messages/sec single-broker throughput.',
      'Implemented leader-follower replication with offset validation, synchronous replication acknowledgments, and automatic replica catch-up, sustaining up to 7,500 messages/sec at 20 ms average produce latency on a multi-broker local setup.',
      'Developed persistent partition storage using 1 MB log segments, 16-byte offset index entries, and restart-time offset recovery.',
      'Integrated ZooKeeper-based broker discovery and controller election with a Yahoo Finance market-data pipeline, fetching stock prices every second and calculating returns.',
      'Benchmarked on AMD Ryzen 7 AI 350 (8-core processor)',
    ],
    repoUrl: 'https://github.com/ojas1222/Quanta',
  },
  {
    id: 'credilink',
    title: 'CrediLink – Financial Trust Intelligence Platform',
    date: 'Sep 2026',
    category: 'fullstack',
    summary:
      'A financial trust intelligence platform that evaluates business credibility through transaction history, payment behaviour, and cash-flow insights.Enables businesses to showcase financial reliability through data-driven trust assessments.',
    tech: ['React.js', 'JavaScript', 'CSS', 'Supabase', 'PostgreSQL'],
    details: [
      'Spearheaded frontend development of 3 out of 6 core modules, independently building the main dashboard, transaction management form, and counterparty profile, including the application navigation and sidebar.',
      'Designed and implemented the platforms Supabase backend architecture using PostgreSQL, creating a relational database with 9+ tables to structure business, transaction, and counterparty data.',
      'Integrated frontend components with Supabase to enable dynamic data retrieval and transaction management, testing succesfully over a database of 100–500 transaction records and establishing the data foundation for financial monitoring and trust analytics.',
    ],
    repoUrl: 'https://github.com/riyagumaste/CrediLink',
  },
  {
    id: 'fluxflow',
    title: 'FluxFlow — Energy-Sharing Platform',
    date: 'Jul 2026 (Ongoing)',
    category: 'fullstack',
    summary:
      'End-to-end software platform for an intelligent energy-sharing system featuring real-time energy monitoring, digital token accounting, and automated transaction workflows.',
    tech: ['Vanilla JS', 'Vite', 'PostgreSQL', 'Supabase', 'REST API'],
    details: [
      'Designed the relational database schema, authentication flows, and RESTful APIs to support secure peer-to-peer energy transactions.',
      'Integrated real-time energy monitoring and data synchronization between client dashboards and backend state.',
      'Managed version control and collaborative workflows through GitHub.',
    ],
    repoUrl: 'https://github.com/ojas1222/FluxFlow',
  },
  {
    id: 'network',
    title: 'Network Intrusion Detection using Machine Learning',
    date: 'Dec 2026 (Ongoing)',
    category: 'fullstack',
    summary:
      'A financial trust intelligence platform that evaluates business credibility through transaction history, payment behaviour, and cash-flow insights.Enables businesses to showcase financial reliability through data-driven trust assessments.',
    tech: ['Python', 'Scikit-learn', 'Pandas', 'XGBoost', 'Imbalanced-learn', 'Matplotlib'],
    details: [
      'Developed a machine learning-based intrusion detection system using the NSL-KDD dataset, processing 41 network traffic features to identify malicious and legitimate connections.',
      'Implemented 2 classification approaches (Binary and Multi-class) and evaluated 5 ML algorithms: Logistic Regression, Decision Tree, Random Forest, Gradient Boosting, and XGBoost.',
      'Engineered a preprocessing pipeline using One-Hot Encoding, Standard Scaling, and ColumnTransformer, followed by class imbalance handling through class weighting and Random OverSampling.',
      'Conducted comparative model evaluation using Precision, Recall, F1-score, and Confusion Matrices, including failure analysis to investigate false positives and false negatives across attack categories.',
    ],
    repoUrl: 'https://github.com/ojas1222/Explainable-ML-Network-Intrusion-Detection',
  },
];