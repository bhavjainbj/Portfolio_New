export const profile = {
  name: "Bhavya Jain",
  title: "Software Engineer",
  tagline: "Building scalable systems & elegant interfaces",
  bio: "Passionate software engineer with 3+ years of experience building scalable backend systems and responsive frontend applications. — turning complex problems into clean, maintainable solutions.",
  location: "bhilwara, Rajasthan, India",
  email: "heyitsbhav@gmail.com",
  github: "https://github.com/bhavjainbj/bhavjainbj",
  linkedin: "https://www.linkedin.com/in/bhavjain08/",

  experience: [
    {
      id: 1,
      company: "Nirvana Solutions",
      role: "Software Engineer",
      period: "2023 — Present",
      location: "Gurugram, Haryana",
      description: "Backoffice Automation Project – Process Optimization, FIX Certification Hub – Automation & ATDL Validation Platform",
      achievements: [
        "Streamlined post-trading activities, significantly reducing manual intervention and operational turnaround time for Client Support teams.",
        "Designed and developed scalable Power Automate workflows to ensure consistent, reliable, and efficient data processing.",
        "Contributed to the development of an automation platform to streamline FIX message matching and trade validation using fix logs replayers for algorithmic trading.",
        "Automated the manual verification process of algorithmic trades and ATDL validation, significantly reducing testing efforts.",
        "Implemented automated Azure ticket creation for failed cases and exception scenarios, enabling faster issue tracking and resolution."
      ],
      tech: ["C#", ".Net Framework", "ASP.Net Web API", "Web Services", "Microsoft PowerAutomate", "TypeScript", "Scripting"]
    },
    {
      id: 2,
      company: "Nirvana Solutions",
      role: "Software Engineer - Trainee",
      period: "Jan 2023 — Jul 2023",
      location: "Gurugram, Haryana",
      description: "Developed and maintained automated testing suites for the Samsara Web Trading Platform",
      achievements: [
        "Developed 100+ automated test scripts using Selenium and C#",
        "Contributed to the React front-end of the trading dashboard, resolving 15+ UI/UX bugs to improve data visualization for real-time market feeds.",
        "Executed end-to-end (E2E) testing on the Samsara platform, identifying critical bottlenecks in the order execution workflow prior to production release."
      ],
      tech: ["Selenium", "C#", "ReactJs", ".NET Core", "Samsara API", "Git"]
    },
    {
      id: 3,
      company: "Udaan Aeromodelling Club",
      role: "Captain",
      period: "2019 — 2021",
      location: "Jaipur, Rajasthan",
      description: "Captain of the aeromodelling club of the college",
      achievements: [
        "Led a 30-member team in the design and flight testing of RC aircraft and UAVs.",
        "1st Place (IIT Kharagpur): Secured top honors at the Boeing National Aeromodelling Competition, outperforming 50+ teams in payload and maneuverability trials.",
        "Mentored junior members in flight physics and electronics, leading to a 100% successful flight-ready rate for competition entries."
      ],
      tech: []
    }
  ],

  projects: [
    {
      id: 1,
      title: "NeuralDeploy",
      description: "Open-source ML model deployment platform with auto-scaling, A/B testing, and real-time monitoring. Used by 500+ engineers at startups and enterprises.",
      longDescription: "A production-grade MLOps platform that simplifies model serving infrastructure. Features include one-click deployment, automatic canary rollouts, shadow mode testing, and a beautiful observability dashboard.",
      tech: ["Go", "Kubernetes", "Prometheus", "React", "TypeScript", "Helm"],
      github: "https://github.com/alexrivera/neuraldeploy",
      live: "https://neuraldeploy.io",
      stars: 2400,
      category: "Infrastructure"
    },
    {
      id: 2,
      title: "Synthwave UI",
      description: "A dark-themed React component library with 80+ components, animations, and a fully typed design system. 4k+ weekly npm downloads.",
      longDescription: "Production-ready UI library built for speed and developer experience. Zero runtime dependencies, tree-shakeable, and fully accessible. Includes Storybook docs, visual regression tests, and Figma tokens.",
      tech: ["React", "TypeScript", "CSS-in-JS", "Storybook", "Vitest"],
      github: "https://github.com/alexrivera/synthwave-ui",
      live: "https://synthwave-ui.dev",
      stars: 1800,
      category: "Frontend"
    },
    {
      id: 3,
      title: "QueryForge",
      description: "AI-powered SQL query builder that translates natural language to optimized SQL. Supports 12 database dialects with intelligent schema awareness.",
      longDescription: "Uses GPT-4 with fine-tuned prompting to generate, explain, and optimize SQL queries from plain English. Features a visual query builder, query history, and one-click export to multiple formats.",
      tech: ["Python", "FastAPI", "OpenAI API", "Next.js", "Prisma", "PostgreSQL"],
      github: "https://github.com/alexrivera/queryforge",
      live: "https://queryforge.app",
      stars: 3100,
      category: "AI/ML"
    },
    {
      id: 4,
      title: "Chronos Cache",
      description: "Distributed caching library with TTL-aware eviction policies, write-through/behind support, and sub-millisecond read times.",
      longDescription: "A high-performance distributed caching solution built in Rust with a Go client. Features consistent hashing, hot key detection, and a built-in cache analytics dashboard.",
      tech: ["Rust", "Go", "Redis Protocol", "gRPC", "Tokio"],
      github: "https://github.com/alexrivera/chronos-cache",
      live: null,
      stars: 950,
      category: "Infrastructure"
    }
  ],

  skills: {
    languages: ["Go", "Python", "TypeScript", "JavaScript", "Rust", "Java", "SQL"],
    frontend: ["React", "Next.js", "GraphQL", "CSS/SCSS", "WebGL", "D3.js", "Three.js"],
    backend: ["Node.js", "FastAPI", "gRPC", "REST APIs", "WebSockets", "Kafka"],
    infra: ["Kubernetes", "Docker", "AWS", "GCP", "Terraform", "Prometheus", "Grafana"],
    databases: ["PostgreSQL", "Redis", "Elasticsearch", "Cassandra", "MongoDB"],
    practices: ["System Design", "TDD", "CI/CD", "Code Review", "Agile", "DDD"]
  },

  education: {
    degree: "B.Tech. Computer Engineering",
    school: "Poornima Group of Institutions",
    year: "2019 - 2023",
    honors: "Grade: 9.5 CGPA"
  }
};
