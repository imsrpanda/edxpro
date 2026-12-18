import { ResumeData } from '../types/resume';

export const sampleSeniorEngineer: ResumeData = {
  personal: {
    fullName: 'Sarah Chen',
    title: 'Staff Full-Stack & Distributed Systems Architect',
    email: 'sarah.chen@devmail.com',
    phone: '+1 (415) 890-4321',
    location: 'San Francisco, CA (Open to Remote)',
    website: 'https://sarahchen.dev',
    github: 'github.com/sarahchen-io',
    linkedin: 'linkedin.com/in/sarah-chen-architect',
    summary: 'Distributed systems architect and polyglot engineer with 9+ years of experience leading cross-functional teams in high-concurrency cloud environments. Architected microservices serving 45M+ MAU with 99.99% uptime. Specialist in TypeScript, Go, React, Kubernetes, and event-driven architectures.',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    showAvatar: true
  },
  experiences: [
    {
      id: 'exp-1',
      company: 'Stripe Payments Infrastructure',
      role: 'Staff Software Engineer & Technical Lead',
      location: 'San Francisco, CA',
      startDate: '2022',
      endDate: 'Present',
      isCurrent: true,
      description: 'Lead the Global Ledger & Event Streaming team processing over $12B in monthly transaction volume.',
      bullets: [
        'Designed an idempotent distributed event-sourcing engine in Go & Kafka, reducing payment sync latency from 1.4s to 85ms.',
        'Spearheaded migration of legacy core services to TypeScript 5.x with strict type boundaries, slashing runtime TypeErrors by 94%.',
        'Mentored 14 senior engineers and established org-wide RFC review frameworks adopted across 3 engineering divisions.'
      ]
    },
    {
      id: 'exp-2',
      company: 'Uber Marketplace Platforms',
      role: 'Senior Software Engineer',
      location: 'Sunnyvale, CA',
      startDate: '2019',
      endDate: '2022',
      isCurrent: false,
      description: 'Built real-time dispatch and geo-spatial tracking services.',
      bullets: [
        'Architected real-time WebSocket connection pool handling 450,000 concurrent driver locations with zero packet drop.',
        'Redesigned matching algorithm pipeline using Redis clusters and gRPC, saving $1.8M annually in compute overhead.',
        'Created high-performance internal React dashboards rendering 60 FPS real-time vector maps for operations.'
      ]
    },
    {
      id: 'exp-3',
      company: 'Cloudflare Edge Applications',
      role: 'Full Stack Software Engineer',
      location: 'San Francisco, CA',
      startDate: '2016',
      endDate: '2019',
      isCurrent: false,
      description: 'Edge computing runtime and serverless frontend tools.',
      bullets: [
        'Built Cloudflare Workers developer tooling using WebAssembly and Rust, reducing cold-start times to under 5ms.',
        'Developed end-to-end telemetry observability dashboard using TypeScript, D3.js, and Tailwind CSS.'
      ]
    }
  ],
  educations: [
    {
      id: 'edu-1',
      institution: 'University of California, Berkeley',
      degree: 'B.S. in Electrical Engineering & Computer Sciences (EECS)',
      fieldOfStudy: 'Distributed Systems & Compilers',
      location: 'Berkeley, CA',
      startDate: '2012',
      endDate: '2016',
      gpa: '3.92 / 4.0',
      honors: 'Summa Cum Laude, Tau Beta Pi Honor Society'
    }
  ],
  skillCategories: [
    {
      id: 'sk-1',
      name: 'Languages & Core',
      skills: ['TypeScript 5.8+', 'JavaScript (ESNext)', 'Go (Golang)', 'Rust', 'Python', 'SQL (Postgres)', 'HTML5 / CSS3']
    },
    {
      id: 'sk-2',
      name: 'Frameworks & Frontend',
      skills: ['React 19', 'Next.js 15', 'Tailwind CSS', 'Redux Toolkit / Zustand', 'Vue.js', 'Vite', 'Node.js']
    },
    {
      id: 'sk-3',
      name: 'Cloud & Infrastructure',
      skills: ['AWS (ECS, Lambda, S3, RDS)', 'Kubernetes (K8s)', 'Docker', 'Kafka', 'Redis', 'Terraform', 'GraphQL / gRPC']
    },
    {
      id: 'sk-4',
      name: 'Architecture & Practices',
      skills: ['Distributed Systems', 'Event-Driven Microservices', 'CI/CD Pipelines', 'TDD & Automated Testing', 'System Profiling']
    }
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'HyperQueue — Low-Latency Distributed Queue',
      subtitle: 'Open Source Distributed Message Broker',
      liveUrl: 'https://hyperqueue.io',
      githubUrl: 'github.com/sarahchen-io/hyperqueue',
      techStack: ['Go', 'Raft Consensus', 'gRPC', 'RocksDB'],
      bullets: [
        'Implemented Raft consensus protocol with persistent write-ahead logs achieving 120,000 op/sec throughput.',
        'Over 3,400+ GitHub stars with active community contributors across 12 countries.'
      ]
    },
    {
      id: 'proj-2',
      title: 'TS-AST-Lens — Visual TypeScript Compiler Profiler',
      subtitle: 'Developer Tool for TypeScript Monorepos',
      liveUrl: 'https://ts-ast-lens.dev',
      githubUrl: 'github.com/sarahchen-io/ts-lens',
      techStack: ['TypeScript', 'Compiler API', 'React Flow', 'Vite'],
      bullets: [
        'Visualizes AST token trees and detects union bottlenecks and instantiation hotspots in large codebases.'
      ]
    }
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'AWS Certified Solutions Architect – Professional (SAP-C02)',
      issuer: 'Amazon Web Services',
      date: '2024',
      url: 'https://aws.amazon.com/verification'
    },
    {
      id: 'cert-2',
      name: 'Certified Kubernetes Administrator (CKA)',
      issuer: 'Cloud Native Computing Foundation (CNCF)',
      date: '2023',
      url: 'https://cncf.io/verify'
    }
  ],
  customSections: [
    {
      id: 'cs-1',
      heading: 'Speaking & Publications',
      items: [
        {
          id: 'cs-item-1',
          title: 'Keynote: Scaling Real-Time WebSocket Clusters to 10M Devices',
          subtitle: 'QCon San Francisco',
          date: 'Nov 2023',
          description: 'Presented architectural deep-dive on memory optimization, connection throttling, and TCP socket lifecycle.'
        }
      ]
    }
  ]
};

export const sampleProductManager: ResumeData = {
  personal: {
    fullName: 'Alex Morgan',
    title: 'Principal Product Manager — AI & Growth Platforms',
    email: 'alex.morgan@productvision.io',
    phone: '+1 (206) 555-7890',
    location: 'Seattle, WA',
    website: 'https://alexmorgan.pm',
    linkedin: 'linkedin.com/in/alex-morgan-pm',
    summary: 'Data-driven Product Leader with 8+ years scaling consumer and B2B SaaS products from 0-to-1 and $5M to $120M ARR. Expert in Generative AI product integrations, funnel conversion optimization, and cross-functional team leadership.',
    showAvatar: false
  },
  experiences: [
    {
      id: 'exp-1',
      company: 'Notion Labs',
      role: 'Principal Product Manager, AI Workspaces',
      location: 'Seattle, WA',
      startDate: '2023',
      endDate: 'Present',
      isCurrent: true,
      bullets: [
        'Led product strategy and execution for Notion AI Q&A across 30M+ workspace users, driving a 38% increase in paid tier retention.',
        'Collaborated with ML engineering to evaluate LLM latency and accuracy benchmarks, slashing token response time by 45%.',
        'Defined monetization and pricing model generating $18M in incremental annual recurring revenue within the first 6 months.'
      ]
    },
    {
      id: 'exp-2',
      company: 'Figma (Adobe)',
      role: 'Senior Product Manager, Team Collaboration',
      location: 'San Francisco, CA',
      startDate: '2020',
      endDate: '2023',
      isCurrent: false,
      bullets: [
        'Owned core real-time commenting and multiplayer collaboration features, elevating DAU/MAU ratio from 42% to 57%.',
        'Spearheaded enterprise governance rollout including SSO, SOC2 compliance, and audit logging for Fortune 500 customers.'
      ]
    }
  ],
  educations: [
    {
      id: 'edu-1',
      institution: 'Stanford University',
      degree: 'M.S. in Management Science & Engineering',
      fieldOfStudy: 'Product Strategy & Decision Analysis',
      location: 'Stanford, CA',
      startDate: '2016',
      endDate: '2018'
    },
    {
      id: 'edu-2',
      institution: 'University of Washington',
      degree: 'B.S. in Informatics',
      fieldOfStudy: 'Human-Computer Interaction',
      location: 'Seattle, WA',
      startDate: '2012',
      endDate: '2016'
    }
  ],
  skillCategories: [
    {
      id: 'sk-1',
      name: 'Product Strategy',
      skills: ['Product Discovery', '0-to-1 Strategy', 'Roadmapping', 'GTM Planning', 'Monetization & Pricing', 'Competitive Moats']
    },
    {
      id: 'sk-2',
      name: 'Data & Experimentation',
      skills: ['A/B Testing (Amplitude/Mixpanel)', 'SQL & Snowflake', 'Cohort Retention', 'Funnel Optimization', 'Customer Interviews']
    },
    {
      id: 'sk-3',
      name: 'Technical & AI',
      skills: ['LLM Orchestration', 'Prompt Engineering', 'API Design & Integrations', 'Figma', 'System Architecture Fundamentals']
    }
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'AI Workflow Copilot Framework',
      subtitle: 'Open Product Benchmark Framework',
      techStack: ['Claude 3.5', 'OpenAI API', 'Vector DBs', 'RAG'],
      bullets: [
        'Created a standard rubric for evaluating context recall and hallucination frequency in enterprise search systems.'
      ]
    }
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'Reforge Advanced Product Strategy & Growth',
      issuer: 'Reforge',
      date: '2021'
    }
  ],
  customSections: []
};

export const sampleEntryGraduate: ResumeData = {
  personal: {
    fullName: 'Leo Martinez',
    title: 'Associate Software Engineer / CS Graduate',
    email: 'leo.martinez.dev@gmail.com',
    phone: '+1 (512) 345-6789',
    location: 'Austin, TX (Open to Relocation)',
    website: 'https://leomartinez.dev',
    github: 'github.com/leomartinez-dev',
    linkedin: 'linkedin.com/in/leo-martinez-cs',
    summary: 'Enthusiastic Computer Science graduate with hands-on internship experience in full-stack web development, RESTful APIs, and cloud microservices. Passionate about clean code, modern frontend frameworks (React, Tailwind), and backend engineering.',
    showAvatar: false
  },
  experiences: [
    {
      id: 'exp-1',
      company: 'Dell Technologies',
      role: 'Software Engineering Intern',
      location: 'Round Rock, TX',
      startDate: 'May 2024',
      endDate: 'Aug 2024',
      isCurrent: false,
      bullets: [
        'Engineered an internal telemetry dashboard in React and TypeScript that monitored 120+ microservice health statuses.',
        'Refactored legacy SQL query bottlenecks, improving API response times across customer asset tracking endpoints by 32%.',
        'Wrote 85+ unit and integration tests using Jest and React Testing Library, boosting code coverage from 68% to 92%.'
      ]
    }
  ],
  educations: [
    {
      id: 'edu-1',
      institution: 'University of Texas at Austin',
      degree: 'B.S. in Computer Science',
      fieldOfStudy: 'Software Engineering & Databases',
      location: 'Austin, TX',
      startDate: '2020',
      endDate: '2024',
      gpa: '3.84 / 4.0',
      honors: 'Dean’s Honor List (All Semesters)'
    }
  ],
  skillCategories: [
    {
      id: 'sk-1',
      name: 'Programming Languages',
      skills: ['Python', 'TypeScript', 'JavaScript', 'Java', 'C++', 'SQL']
    },
    {
      id: 'sk-2',
      name: 'Frameworks & Tools',
      skills: ['React', 'Node.js', 'Express', 'Tailwind CSS', 'Git & GitHub', 'PostgreSQL', 'Docker', 'Linux']
    }
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'CampusRide — Peer-to-Peer Student Carpool App',
      subtitle: 'Senior Capstone Project',
      liveUrl: 'https://campusride.vercel.app',
      githubUrl: 'github.com/leomartinez-dev/campus-ride',
      techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Google Maps API'],
      bullets: [
        'Built full-stack ride sharing platform used by 1,200+ UT Austin students during finals week.',
        'Implemented JWT authentication, real-time push notifications, and route matching algorithms.'
      ]
    }
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      date: '2024'
    }
  ],
  customSections: []
};

export const emptyResume: ResumeData = {
  personal: {
    fullName: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    summary: '',
    showAvatar: false
  },
  experiences: [],
  educations: [],
  skillCategories: [],
  projects: [],
  certifications: [],
  customSections: []
};
