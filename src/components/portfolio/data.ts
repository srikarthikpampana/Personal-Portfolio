import {
  Bot,
  Cloud,
  Network,
  ShieldCheck,
  Terminal,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export const SITE_URL = "https://srikarthikpampana.vercel.app";
export const PROFILE = {
  name: "Sri Karthik Pampana",
  title: "DevOps Engineer focused on DevSecOps & Cloud Security",
  subtitle:
    "I build AWS infrastructure and CI/CD pipelines, and automate container and application vulnerability remediation.",
  email: "srikarthikpampana@gmail.com",
  github: "https://github.com/srikarthikpampana",
  linkedin: "https://linkedin.com/in/srikarthikpampana",
  location: "Chennai, India",
  resume: "/resume.pdf",
};

export const NAV_LINKS = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#resume", label: "Resume" },
  { href: "#contact", label: "Contact" },
];

export type Experience = {
  company: string;
  role: string;
  dates: string;
  current: boolean;
  summary: string;
  areas?: { title: string; text: string }[];
  contributions: string[];
  tags: string[];
};
export const EXPERIENCE: Experience[] = [
  {
    company: "A3 Transforms",
    role: "DevOps Engineer",
    dates: "October 2025 – Present",
    current: true,
    summary:
      "I build the AWS infrastructure and pipelines our applications run on, and work on AI agents that help fix their vulnerabilities.",
    areas: [
      {
        title: "CI/CD",
        text: "Build and maintain GitHub Actions pipelines end to end. They sign in to AWS through OIDC, so no long-lived keys are stored.",
      },
      {
        title: "Cloud infrastructure",
        text: "Design and deploy AWS infrastructure with CDK across multiple applications, using reusable patterns for ECS services and tightly scoped IAM roles.",
      },
      {
        title: "Security automation",
        text: "Work on AI-assisted remediation that scans containers and applications, patches what it finds, and raises the fix as a pull request.",
      },
      {
        title: "AI agents",
        text: "Contribute to multi-agent orchestration built with Strands and deployed to Bedrock AgentCore.",
      },
      {
        title: "MLOps",
        text: "Provision SageMaker and MLflow infrastructure, and maintain a pipeline that trains, registers, deploys and tests models across environments.",
      },
      {
        title: "Operations",
        text: "Run applications on AWS, manage configuration for each environment, and debug deployment problems to keep releases moving.",
      },
    ],
    contributions: [],
    tags: [
      "AWS CDK",
      "GitHub Actions",
      "ECS",
      "IAM",
      "Docker",
      "SageMaker",
      "MLflow",
      "Bedrock AgentCore",
      "Strands",
    ],
  },
  {
    company: "CSG Lab · IIITH",
    role: "Deep Learning Intern",
    dates: "July 2024 – December 2024",
    current: false,
    summary: "Applied deep learning to a smart-city system for route planning and traffic control.",
    contributions: [
      "Designed and applied deep learning models on a real-time project using Raspberry Pi, APIs, and VPS servers.",
      "Optimized models for efficiency and practical deployment.",
    ],
    tags: ["Deep learning", "Raspberry Pi", "APIs", "VPS"],
  },
  {
    company: "Cyber Rakshak Org",
    role: "Digital Forensics Intern",
    dates: "May 2024 – July 2024",
    current: false,
    summary:
      "Supported digital investigations, evidence preservation, and incident response documentation.",
    contributions: [
      "Carried out data recovery, log analysis, and evidence preservation.",
      "Used Autopsy, FTK, Burp Suite, and Wireshark for case analysis.",
      "Prepared forensic reports and documentation to support incident response.",
    ],
    tags: ["Autopsy", "FTK", "Wireshark", "Burp Suite"],
  },
];

export type SkillGroup = { icon: LucideIcon; title: string; context: string; items: string[] };
export const SKILL_GROUPS: SkillGroup[] = [
  {
    icon: Cloud,
    title: "AWS infrastructure",
    context: "Professional experience",
    items: ["AWS CDK", "ECS", "EC2", "IAM", "ECR", "VPC", "Amplify"],
  },
  {
    icon: Workflow,
    title: "Delivery & containers",
    context: "Professional experience",
    items: ["GitHub Actions", "Docker", "OIDC", "CI/CD pipeline design"],
  },
  {
    icon: ShieldCheck,
    title: "Application security",
    context: "Professional experience",
    items: [
      "Container scanning",
      "Vulnerability remediation",
      "AppSec",
      "Secrets management",
      "Secure SDLC",
    ],
  },
  {
    icon: Bot,
    title: "AI & MLOps",
    context: "Professional experience",
    items: ["Bedrock AgentCore", "Strands", "SageMaker", "MLflow"],
  },
  {
    icon: Terminal,
    title: "Languages & cloud",
    context: "Professional and project experience",
    items: ["Python", "Bash", "C", "SQL", "GCP", "Azure (basics)"],
  },
  {
    icon: Network,
    title: "Security & forensics",
    context: "Internship and project experience",
    items: ["Autopsy", "FTK", "Wireshark", "Burp Suite", "Nmap", "Metasploit"],
  },
];

export type ArchitectureStep = { label: string; detail: string };
export type CaseStudy = {
  slug: string;
  icon: LucideIcon;
  title: string;
  category: "Personal project";
  description: string;
  contribution: string;
  highlight: string;
  tools: string[];
  problem: string;
  approach: string;
  outcome: string;
  decisions: string[];
  validation?: string;
  architecture: ArchitectureStep[];
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "secureship",
    icon: ShieldCheck,
    title: "SecureShip",
    category: "Personal project",
    description:
      "Takes a security finding all the way to a tested fix. It reads scanner reports, works out a safe upgrade, tests it in a sandbox, and opens a pull request only when every check passes.",
    contribution:
      "Designed and built the API, remediation worker, sandbox, GitHub integration, and dashboard as an independent project.",
    highlight: "Load tested with 248,000 findings and zero errors",
    tools: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Celery",
      "Redis",
      "Docker",
      "Next.js",
      "Trivy",
      "Semgrep",
      "Checkov",
      "GitHub Actions",
    ],
    problem:
      "Scanners produce long lists of vulnerabilities, but finding a fix that doesn't break the application is still slow manual work.",
    approach:
      "SecureShip collects and deduplicates findings, then ranks them by severity, known exploitation, and likelihood of attack. For dependency and container findings it prepares an upgrade, runs the application's tests in a disposable sandbox, and scans again. If anything fails, it escalates to a person instead of proposing a broken fix.",
    outcome:
      "A working platform that covers Python, Node, Go, and Java dependencies as well as container images. It is under active development.",
    validation:
      "Backend, dashboard, and end-to-end tests cover the workflow. In a local load test on one laptop, it ingested 248,000 findings across 500 repositories with no errors, and 95% of findings-list requests finished within 323 ms.",
    decisions: [
      "The AI only advises. Patches come from fixed rules, so model output is never applied as code.",
      "Untrusted code runs in a sandbox with no credentials and restricted network access.",
      "Nothing is pushed to the main branch. A person reviews and merges every fix.",
      "A finding counts as fixed only when a later scan no longer reports it.",
    ],
    architecture: [
      { label: "Scan", detail: "Findings from CI" },
      { label: "Prioritise", detail: "Rank by real risk" },
      { label: "Test the fix", detail: "Disposable sandbox" },
      { label: "Pull request", detail: "A person reviews" },
    ],
  },
  {
    slug: "deepnet-guardian",
    icon: Network,
    title: "DeepNet Guardian",
    category: "Personal project",
    description:
      "A real-time network intrusion detection project that spots port scans, DoS traffic, and web attacks using custom LSTM models.",
    contribution:
      "Built the detection framework, live capture, parallel execution, and automated model deployment workflow.",
    highlight: "Live capture · LSTM-based intrusion detection",
    tools: ["Python", "LSTM", "Scapy", "Multithreading", "GitHub Actions"],
    problem:
      "Network traffic needs to be inspected as it arrives to identify potential port scans, denial-of-service traffic, and web-based attacks.",
    approach:
      "Scapy captures live packets for a custom-trained LSTM-based detection framework. Multithreading supports parallel execution. A GitHub Actions pipeline automates model deployment and updates, with monitoring and logging in the cloud environment.",
    outcome:
      "A deployed framework combines live traffic capture, model-based detection, and automated model updates.",
    decisions: [
      "Multithreading separates parallel work in the live detection framework.",
      "Automated model deployment supports repeatable updates.",
      "Monitoring and logging support operation of the deployed framework.",
    ],
    architecture: [
      { label: "Network traffic", detail: "Live packets" },
      { label: "Scapy", detail: "Packet capture" },
      { label: "LSTM model", detail: "Detection" },
      { label: "Monitoring", detail: "Logs and operations" },
    ],
  },
  {
    slug: "gcp-ctfd-deployment",
    icon: Cloud,
    title: "CTFd deployment on GCP",
    category: "Personal project",
    description:
      "A CTFd website deployed on an Ubuntu VM, with Cloud DNS domain mapping and HTTPS access.",
    contribution: "Deployed CTFd on Google Cloud and configured the domain and SSL setup.",
    highlight: "Ubuntu VM · domain mapping · HTTPS",
    tools: ["GCP", "Ubuntu", "CTFd", "Cloud DNS", "SSL"],
    problem:
      "A capture-the-flag platform needed a cloud deployment that participants could reach through a domain using encrypted connections.",
    approach:
      "Deployed CTFd on an Ubuntu VM in Google Cloud Platform, configured Cloud DNS for domain mapping, and set up SSL for HTTPS access.",
    outcome: "A functional CTFd website accessible through a configured domain and HTTPS.",
    decisions: [
      "HTTPS encrypts browser connections to the site.",
      "Cloud DNS manages the domain mapping.",
      "Ubuntu provides the VM environment for the application.",
    ],
    architecture: [
      { label: "Browser", detail: "HTTPS request" },
      { label: "Cloud DNS", detail: "Domain resolution" },
      { label: "Ubuntu VM", detail: "GCP compute" },
      { label: "CTFd", detail: "Challenge platform" },
    ],
  },
];

export const CERTIFICATIONS = [
  { title: "Google Cyber Security Professional Certificate", issuer: "Google" },
  { title: "Networking Basics", issuer: "Cisco Networking Academy" },
  { title: "Getting Started with Cloud", issuer: "Juniper Networks" },
  { title: "Crash Course for Python", issuer: "Google" },
];
export const LEARNING = ["CompTIA Security+", "AWS CloudOps", "AWS Security Specialty"];

// Retained for the standalone Security section; the homepage now folds these themes into case studies.
export const SECURITY_FOCUS = [
  {
    title: "Container Hardening",
    body: "Minimal base images, non-root users, and patched dependencies.",
  },
  {
    title: "Vulnerability Remediation",
    body: "Scan, patch, verify, and raise changes for review.",
  },
  { title: "Least Privilege", body: "Scoped IAM roles defined in infrastructure as code." },
];
