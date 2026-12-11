export interface Project {
  title: string;
  description: string;
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
  highlight?: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
  tech: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const portfolioData = {
  name: "Shreesha Sathish",
  role: "Software Engineer",
  tagline: "Building reliable distributed systems and fast web applications.",
  bio: "I'm a software engineer focused on full-stack TypeScript, cloud-native backends, and developer tooling. I care about clean architecture, measurable performance, and shipping products that scale.",
  location: "Bengaluru, India",
  availability: "Open to new opportunities",
  email: "shreeshasathish07@gmail.com",
  socials: {
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    x: "https://x.com/yourusername",
  },
  experiences: [
    {
      role: "Senior Software Engineer",
      company: "CloudScale Systems",
      period: "2024 — Present",
      location: "Remote",
      highlights: [
        "Architected event-driven ingestion pipelines processing 50M+ daily events with sub-100ms p99 latency.",
        "Led migration of core customer dashboard from legacy monolith to Next.js App Router, cutting LCP by 42%.",
        "Mentored 4 engineers and established automated CI/CD preview environments.",
      ],
      tech: ["TypeScript", "Next.js", "Go", "GCP", "PostgreSQL"],
    },
    {
      role: "Software Engineer",
      company: "DevFlow Labs",
      period: "2021 — 2024",
      location: "San Francisco, CA",
      highlights: [
        "Built real-time collaborative workspace features using WebSockets and CRDTs.",
        "Designed REST and GraphQL APIs serving 120k+ monthly active developers.",
        "Reduced cloud infrastructure spend by 28% through container rightsizing and query optimization.",
      ],
      tech: ["React", "Node.js", "GraphQL", "Docker", "Redis"],
    },
  ] satisfies Experience[],
  projects: [
    {
      title: "PulseMQ",
      description:
        "Lightweight distributed message broker written in Go with Raft consensus, dead-letter queues, and a real-time observability UI.",
      tech: ["Go", "Raft", "Next.js", "WebSockets"],
      githubUrl: "https://github.com/yourusername/pulsemq",
      liveUrl: "https://pulsemq.example.com",
      highlight: "1.4k+ GitHub stars",
    },
    {
      title: "EdgeCache",
      description:
        "Zero-config edge caching proxy for static and API responses with instant cache invalidation via webhooks.",
      tech: ["TypeScript", "Cloudflare Workers", "Redis"],
      githubUrl: "https://github.com/yourusername/edgecache",
      highlight: "< 15ms global TTFB",
    },
    {
      title: "SchemaDiff",
      description:
        "CLI tool and GitHub Action that detects breaking PostgreSQL migration changes before they hit production.",
      tech: ["Rust", "PostgreSQL", "GitHub Actions"],
      githubUrl: "https://github.com/yourusername/schemadiff",
    },
    {
      title: "DevMetrics",
      description:
        "Minimalist engineering analytics dashboard tracking DORA metrics, PR cycle times, and deployment frequency.",
      tech: ["Next.js", "Tailwind CSS", "PostgreSQL", "Firebase"],
      githubUrl: "https://github.com/yourusername/devmetrics",
      liveUrl: "https://devmetrics.example.com",
    },
  ] satisfies Project[],
  skills: [
    {
      category: "Languages",
      items: ["TypeScript", "JavaScript", "Go", "Python", "SQL", "Rust"],
    },
    {
      category: "Frontend",
      items: ["Next.js", "React", "Tailwind CSS", "HTML/CSS", "Accessibility"],
    },
    {
      category: "Backend & Cloud",
      items: ["Node.js", "PostgreSQL", "Redis", "GCP", "Firebase", "REST & GraphQL"],
    },
    {
      category: "Infrastructure & Tools",
      items: ["Docker", "Kubernetes", "GitHub Actions", "Terraform", "Linux"],
    },
  ] satisfies SkillGroup[],
};
