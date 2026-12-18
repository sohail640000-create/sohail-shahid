import type { LucideIcon } from "lucide-react";
import {
  Activity,
  BarChart3,
  ChartNoAxesCombined,
  ClipboardCheck,
  Cog,
  Factory,
  Gauge,
  Settings,
  ShieldCheck,
  Users,
} from "lucide-react";

export type Stat = {
  id: string;
  start?: string;
  end: string;
  suffix?: string;
  label: string;
  note: string;
};

export type Skill = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type CaseStudy = {
  number: string;
  title: string;
  category: string;
  challenge: string;
  action: string;
  result: string;
  visual: "efficiency" | "uptime" | "layout" | "delivery";
  before?: number;
  after?: number;
};

export const portfolio = {
  identity: {
    name: "M Sohail Shahid",
    initials: "SS",
    role: "Head of Industrial Engineering & Maintenance",
    location: "Faisalabad, Pakistan",
    email: "m.sohailshahid23@gmail.com",
    phone: "03111725105",
    phoneDisplay: "+92 311 1725105",
    cvPath: "/M_Sohail_CV.pdf",
    availability: "Open to senior IE / Operations Excellence roles",
  },
  seo: {
    title: "M Sohail Shahid — Industrial Engineering & Operations Excellence",
    description:
      "Results-driven apparel manufacturing leader in industrial engineering and maintenance. Driving measurable gains in line efficiency, machine uptime, and delivery.",
    keywords: [
      "Industrial Engineering",
      "Apparel Manufacturing",
      "Operations Excellence",
      "Line Balancing",
      "Maintenance Management",
      "Faisalabad",
    ],
  },
  navigation: {
    ariaLabel: "Main navigation",
    homeLabel: "Home",
    menuLabel: "Toggle navigation menu",
    themeLabel: "Toggle color theme",
    download: "Download CV",
    downloadNote: "Add the real CV PDF at public/M_Sohail_CV.pdf.",
    links: [
      { label: "About", href: "#about" },
      { label: "Expertise", href: "#expertise" },
      { label: "Experience", href: "#experience" },
      { label: "Results", href: "#results" },
      { label: "Contact", href: "#contact" },
    ],
  },
  hero: {
    eyebrow: "Industrial Engineering  /  Apparel Manufacturing",
    illustration: {
      upperLeft: "IE / MNT",
      upperRight: "FAISALABAD / PK",
      center: "Operational excellence",
      flow: "01 / FLOW",
      reliability: "02 / RELIABILITY",
      vertical: "MEASURE  ·  IMPROVE  ·  SUSTAIN",
      lowerLeft: "PRODUCTION SYSTEMS",
      lowerRight: "EST. 3–4 YRS LEADERSHIP",
    },
    headline: "M Sohail Shahid",
    title: "Head of Industrial Engineering & Maintenance",
    specialties:
      "Apparel Manufacturing  |  Line Balancing  |  Methods Engineering  |  Machine Reliability",
    summary:
      "I turn production data into practical shop-floor improvements—raising efficiency, strengthening machine reliability, and helping teams deliver with confidence.",
    primaryCta: "View Results",
    secondaryCta: "Contact Me",
    scrollLabel: "Scroll to explore",
  },
  stats: {
    eyebrow: "The impact, in numbers",
    title: "Progress you can measure.",
    items: [
      {
        id: "efficiency",
        start: "40",
        end: "85",
        suffix: "%",
        label: "Average line efficiency",
        note: "40% → 85% through line balancing",
      },
      {
        id: "uptime",
        start: "55",
        end: "90",
        suffix: "%",
        label: "Machine uptime",
        note: "Preventive maintenance & reliability",
      },
      {
        id: "ramp-up",
        end: "25",
        suffix: " days",
        label: "Average style ramp-up",
        note: "To target efficiency on new styles",
      },
      {
        id: "delivery",
        end: "98",
        suffix: "%",
        label: "On-time delivery",
        note: "Capacity aligned with order loading",
      },
      {
        id: "experience",
        end: "3.5",
        suffix: " yrs",
        label: "Leading IE & maintenance",
        note: "Apparel manufacturing",
      },
    ] satisfies Stat[],
  },
  about: {
    index: "01",
    eyebrow: "About",
    title: "Better systems. Stronger teams. Measurable results.",
    paragraphs: [
      "Results-driven Industrial Engineering and Maintenance Department Head with 3–4 years’ experience leading IE and engineering maintenance teams in apparel manufacturing.",
      "Experienced in line balancing, time study, GSD/PMTS-based methods engineering, production planning, and layout optimization—alongside machine reliability and maintenance management. The focus is practical improvement in efficiency, uptime, quality, and cost.",
      "Skilled at translating data into shop-floor action, coaching supervisors and engineers, and working across Production, Quality, Planning, and Merchandising to meet buyer delivery and compliance requirements.",
    ],
    calloutLabel: "Currently seeking",
    callout:
      "A senior IE / Operations Excellence role driving productivity and continuous improvement at scale.",
    sideLabel: "How I work",
    principles: [
      "Data translated into shop-floor action",
      "Cross-functional, delivery-focused decisions",
      "Teams coached to sustain better methods",
    ],
  },
  expertise: {
    index: "02",
    eyebrow: "Expertise",
    title: "Engineering the way work gets done.",
    description:
      "A connected set of capabilities across production methods, equipment reliability, and people.",
    skills: [
      {
        title: "Methods Engineering",
        description:
          "GSD / PMTS-based time study, SMV development, operation bulletins, and standardized work.",
        icon: ClipboardCheck,
      },
      {
        title: "Line Balancing & Efficiency",
        description:
          "Balance operations to demand, improve flow, and set clear, achievable efficiency targets.",
        icon: ChartNoAxesCombined,
      },
      {
        title: "Production Planning",
        description:
          "Align line capacity and order loading with production priorities and delivery commitments.",
        icon: BarChart3,
      },
      {
        title: "Layout & Facility Optimization",
        description:
          "Optimize factory and line layouts to support material flow and reduce work in progress.",
        icon: Factory,
      },
      {
        title: "Quality & Process Control",
        description:
          "Partner with Quality to embed process controls at source and reduce defects.",
        icon: ShieldCheck,
      },
      {
        title: "Maintenance Management",
        description:
          "Establish preventive maintenance, breakdown tracking, and root-cause problem solving.",
        icon: Settings,
      },
      {
        title: "Equipment & Utilities",
        description:
          "Select, install, and commission machinery and line equipment for capacity growth.",
        icon: Cog,
      },
      {
        title: "Lean & Continuous Improvement",
        description:
          "Standardize methods, remove avoidable delays, and build repeatable improvement habits.",
        icon: Activity,
      },
      {
        title: "Leadership",
        description:
          "Set team objectives and KPIs, mentor engineers, and coach supervisors and technicians.",
        icon: Users,
      },
    ] satisfies Skill[],
    toolsLabel: "Tools & systems",
    tools: ["GSD Software", "Excel (Advanced)", "ERP", "Power BI"],
  },
  experience: {
    index: "03",
    eyebrow: "Experience",
    title: "Leading improvement across the factory.",
    employer: "Huqas Apparel Private Limited",
    location: "Faisalabad, Pakistan",
    role: "Head of IE and Maintenance Departments",
    duration: "3–4 years",
    intro:
      "Leading industrial engineering and maintenance teams, with shared objectives across productivity, equipment availability, and delivery.",
    tabsLabel: "Department responsibilities",
    tabs: [
      {
        id: "industrial-engineering",
        label: "Industrial Engineering",
        icon: Gauge,
        bullets: [
          "Lead industrial engineers, time study officers, maintenance engineers, and technicians across both departments; set objectives and KPIs.",
          "Develop and maintain GSD-based SMVs and operation bulletins across styles, improving costing accuracy and target setting.",
          "Redesign line balancing across lines, raising average line efficiency from 25% to 65%.",
          "Reduce style changeover time through method standardization and pre-production planning.",
          "Optimize factory and line layouts to improve material flow and cut WIP.",
          "Work with Quality to embed process controls at source and reduce defects.",
          "Partner with Planning to align capacity with order loading, improving on-time delivery to 80%.",
          "Train and mentor engineers and supervisors in time study, work aids, and method improvement.",
          "Support buyer audits and new-style development with accurate capacity, SMV, and line set-up data.",
        ],
      },
      {
        id: "maintenance",
        label: "Maintenance",
        icon: Cog,
        bullets: [
          "Implement preventive maintenance schedules, reducing breakdown time and increasing machine availability.",
          "Introduce breakdown tracking and root-cause analysis to lower repeat failures.",
          "Control spare-parts inventory and vendor service contracts.",
          "Align maintenance planning with production schedules and line balancing to minimize unplanned stoppages and protect delivery dates.",
          "Select, install, and commission machines and equipment, including LED and laser lights, for new lines and expansion.",
          "Train mechanics and technicians in machine setup, preventive care, and safe working practices.",
        ],
      },
    ],
  },
  results: {
    index: "04",
    eyebrow: "Selected results",
    title: "Operational challenges, turned into progress.",
    description:
      "A sample of improvements delivered through coordinated engineering, maintenance, and production planning.",
    detailLabels: {
      challenge: "Challenge",
      action: "Action",
      result: "Result",
    },
    chart: {
      efficiency: "LINE EFFICIENCY",
      uptime: "MACHINE UPTIME",
      delivery: "ON-TIME DELIVERY",
      start: "0%",
      end: "100%",
      layoutStages: ["CUT", "SEW", "FINISH"],
    },
    items: [
      {
        number: "01",
        title: "Line balancing & efficiency",
        category: "Industrial engineering",
        challenge:
          "Average line efficiency was 25%, limiting productive capacity across lines.",
        action:
          "Redesigned line balancing and standardized methods, supported by GSD-based SMVs and pre-production planning.",
        result: "40% → 85%",
        visual: "efficiency",
        before: 40,
        after: 85,
      },
      {
        number: "02",
        title: "Preventive maintenance & uptime",
        category: "Machine reliability",
        challenge:
          "Breakdowns reduced the availability of production machinery.",
        action:
          "Introduced preventive maintenance schedules, breakdown tracking, and root-cause analysis.",
        result: "55% → 90% machine uptime",
        visual: "uptime",
        before: 55,
        after: 90,
      },
      {
        number: "03",
        title: "Layout optimization & WIP",
        category: "Factory layout",
        challenge:
          "Factory and line layouts needed to support smoother material flow.",
        action:
          "Optimized factory and line layouts to improve material movement through production.",
        result: "Improved material flow and reduced WIP",
        visual: "layout",
      },
      {
        number: "04",
        title: "Planning alignment & delivery",
        category: "Production planning",
        challenge:
          "Order loading needed to reflect available production capacity.",
        action:
          "Partnered with Planning to align capacity with order loading and production priorities.",
        result: "98% on-time delivery",
        visual: "delivery",
        after: 98,
      },
    ] satisfies CaseStudy[],
  },
  education: {
    index: "05",
    eyebrow: "Beyond the factory",
    title: "Grounded in data. Focused on progress.",
    educationLabel: "Education",
    degree: "BSc Statistics",
    institution: "Govt College of Science Faisalabad",
    languagesLabel: "Languages",
    languages: ["English", "Urdu"],
    interestLabel: "Always improving",
    interest: "Continuous Improvement",
  },
  contact: {
    index: "06",
    eyebrow: "Contact",
    title: "Let’s work together.",
    description:
      "If you’re building a more productive, reliable operation, I’d be glad to talk.",
    emailLabel: "Email",
    phoneLabel: "Phone",
    locationLabel: "Location",
    form: {
      nameLabel: "Your name",
      namePlaceholder: "Name",
      emailLabel: "Your email",
      emailPlaceholder: "you@example.com",
      messageLabel: "How can I help?",
      messagePlaceholder: "Tell me a little about the opportunity...",
      submitLabel: "Send message",
      sendingLabel: "Sending…",
      successMessage: "Thanks for reaching out. Your message is ready for follow-up.",
      errorMessage: "Your message could not be sent. Please email me directly.",
      serviceUnavailableMessage:
        "The contact form is not connected yet. Please email me directly.",
      validationMessage: "Please complete each field with a valid email address.",
      mailtoLabel: "Email me directly",
    },
  },
  footer: {
    copyrightMark: "©",
    year: 2026,
    copyright: "Industrial Engineering & Operations Excellence",
    backToTop: "Back to top",
  },
  accessibility: {
    skipToContent: "Skip to content",
  },
} as const;

// TODO: confirm DHU figures before publishing any numerical defect-rate claim.
// TODO: confirm the historical efficiency figures; 25% → 65% is the only efficiency claim shown.
