import { DeviceData, FeatureCardData, MetricData, PricingTier, DeviceType } from "@/types";

export const devices: DeviceData[] = [
  {
    id: "mobile",
    title: "Mobile Workspace",
    subtitle: "Fast decisions on the go.",
    imageSrc: "/apple_phone.png",
    features: [
      "Fast resume scan",
      "AI job matching",
      "One-tap application tracking",
      "Optimized for quick decisions"
    ]
  },
  {
    id: "tablet",
    title: "Tablet Command Center",
    subtitle: "Focus and prepare anywhere.",
    imageSrc: "/apple_tab.png",
    features: [
      "Career dashboard",
      "Skill roadmap",
      "Interview preparation",
      "Better multitasking layout"
    ]
  },
  {
    id: "laptop",
    title: "Laptop Intelligence",
    subtitle: "The ultimate AI career studio.",
    imageSrc: "/apple_laptop.png",
    features: [
      "Full AI career studio",
      "Resume builder",
      "Job analytics",
      "Advanced automation workflow"
    ]
  }
];

export const deviceFeatures: Record<DeviceType, FeatureCardData[]> = {
  mobile: [
    { title: "Quick Scan", description: "Instantly scan job descriptions on the go and see your match score.", icon: "Zap" },
    { title: "One-Tap Apply", description: "Submit your optimized resume with a single tap from your phone.", icon: "Pointer" },
    { title: "Real-time Alerts", description: "Get instant push notifications for interview requests and hot jobs.", icon: "Bell" },
    { title: "Pocket Prep", description: "Review flashcards and quick interview tips while commuting.", icon: "BookOpen" }
  ],
  tablet: [
    { title: "Visual Roadmap", description: "Map out your career trajectory with beautiful, interactive charts.", icon: "Map" },
    { title: "Side-by-side Review", description: "Compare your resume against job requirements simultaneously.", icon: "Columns" },
    { title: "Mock Interviews", description: "Conduct AI video interviews with the perfect front-facing camera.", icon: "Video" },
    { title: "Skill Analytics", description: "Dive deep into your skill gaps with comprehensive data visualization.", icon: "PieChart" }
  ],
  laptop: [
    { title: "AI Resume Builder", description: "Construct the perfect ATS-friendly resume with our powerful editor.", icon: "FileText" },
    { title: "Deep Analytics", description: "Analyze market trends and salary data with desktop-grade power.", icon: "TrendingUp" },
    { title: "Application Kanban", description: "Manage hundreds of applications in a massive, detailed workspace.", icon: "Kanban" },
    { title: "Cover Letter Gen", description: "Automatically generate tailored cover letters using advanced LLMs.", icon: "PenTool" }
  ]
};

export const deviceMetrics: Record<DeviceType, MetricData[]> = {
  mobile: [
    { value: "5s", label: "Average time to apply" },
    { value: "100%", label: "Mobile-optimized templates" },
    { value: "24/7", label: "Instant push notifications" },
    { value: "3x", label: "Faster response times" }
  ],
  tablet: [
    { value: "92%", label: "Interview success rate" },
    { value: "50+", label: "Interactive modules" },
    { value: "1080p", label: "HD Video coaching" },
    { value: "2x", label: "Better focus retention" }
  ],
  laptop: [
    { value: "40+", label: "Data points analyzed per job" },
    { value: "99%", label: "ATS pass rate" },
    { value: "10k+", label: "Market salaries tracked" },
    { value: "Infinity", label: "Customizable workflows" }
  ]
};

export const deviceWorkflows: Record<DeviceType, { title: string, desc: string, icon: string }[]> = {
  mobile: [
    { title: "Swipe Jobs", desc: "Tinder-style job matching.", icon: "Smartphone" },
    { title: "Quick Read", desc: "AI summarizes the description.", icon: "FileText" },
    { title: "Tap Apply", desc: "Your default resume is sent.", icon: "Send" },
    { title: "Track", desc: "Watch the status update.", icon: "Activity" }
  ],
  tablet: [
    { title: "Split Screen", desc: "Job on left, resume on right.", icon: "Layout" },
    { title: "AI Polish", desc: "Highlight and let AI rewrite.", icon: "Wand2" },
    { title: "Prep", desc: "Run a quick mock interview.", icon: "Mic" },
    { title: "Review", desc: "Analyze the video feedback.", icon: "PlaySquare" }
  ],
  laptop: [
    { title: "Import", desc: "Sync your entire work history.", icon: "Database" },
    { title: "Architect", desc: "Build multiple resume versions.", icon: "Layers" },
    { title: "Automate", desc: "Set up auto-applications.", icon: "Cpu" },
    { title: "Analyze", desc: "View advanced success metrics.", icon: "BarChart" }
  ]
};

export const pricing: PricingTier[] = [
  {
    name: "Starter",
    price: "$0",
    description: "Perfect for casual job seekers exploring opportunities.",
    features: ["Basic resume scan", "5 Job match scores/mo", "Application tracking"]
  },
  {
    name: "Pro",
    price: "$19",
    description: "For serious professionals actively looking to level up.",
    features: ["Advanced AI resume builder", "Unlimited match scores", "Interview preparation", "Skill gap analysis"],
    highlight: true
  },
  {
    name: "Elite",
    price: "$49",
    description: "The ultimate career accelerator with premium support.",
    features: ["Everything in Pro", "1-on-1 human review", "Priority AI processing", "Salary negotiation coach"]
  }
];
