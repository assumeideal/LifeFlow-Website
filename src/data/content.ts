export interface TaskItem {
  id: string;
  title: string;
  category: string;
  taskType: 'deadline' | 'maintenance' | 'general';
  urgencyScore: number;
  urgencyLabel: 'Critical' | 'High' | 'Medium' | 'Low';
  daysRemaining?: number;
  cadenceDays?: number;
  stalenessRatio?: number;
  dueDate?: string;
  leadTimeDays?: number;
  timeEstimateMinutes?: number;
}

export interface HabitItem {
  id: string;
  title: string;
  category: string;
  color: string;
  frequency: string;
  currentStreak: number;
  bestStreak: number;
  completionRate30d: number;
  isCompletedToday: boolean;
  history: boolean[]; // 21 days
}

export interface BriefingData {
  greeting: string;
  scheduleRhythm: string;
  topPriorities: string[];
  maintenanceSpotlight: {
    title: string;
    stalenessText: string;
    suggestedAction: string;
  };
  upcomingRadar: string[];
}

export const APP_METADATA = {
  name: "LifeFlow",
  tagline: "Mobile Life Operating System",
  version: "Coming Soon",
  targetAndroid: "Android 10+ (API 29+)",
  packageId: "com.matth.lifeflow",
  earlyAccessUrl: "#early-access",
};

export const VALUE_PROPS = [
  {
    icon: "Calculator",
    title: "Mathematical Urgency, Not Chaos",
    tag: "Exponential Decay Engine",
    color: "#6366F1",
    description:
      "Tasks ramp dynamically starting 21 days before deadlines. Household chores follow scientific staleness curves. Chores at home stay suppressed by 85% while you're at the office.",
    bullets: [
      "21-Day Advance Ramp for stress-free preparation",
      "4 Non-Linear Staleness Profiles (Standard, Aggressive, Linear, Step)",
      "Dynamic Location Context (WFH vs. On-Site Office auto-weighting)",
    ],
  },
  {
    icon: "Mic",
    title: "One Voice Note. Everything Organized.",
    tag: "Gemini 3.1 Pro Intelligence",
    color: "#10B981",
    description:
      "Speak naturally for 30 seconds. Multimodal AI separates mixed thoughts into 6 supermarket aisles, reschedules tasks, and extracts lead-time deadlines in a single pass.",
    bullets: [
      "Automated aisle grouping (Produce, Dairy, Bakery, Pantry, etc.)",
      "Natural language reschedule & conflict resolution",
      "Direct REST streaming with custom API key support",
    ],
  },
  {
    icon: "CalendarCheck2",
    title: "Your Calendar Stays Free",
    tag: "Schedule Protection",
    color: "#F59E0B",
    description:
      "We strictly cap automated time blocks to 1–2 per day. LifeFlow analyzes your Google Calendar and protects open personal time to avoid schedule burnout.",
    bullets: [
      "Strict 1–2 automated task blocks/day maximum",
      "14-Day Calendar Lookahead without double-booking",
      "Native Google Play Services SDK (Zero browser redirects)",
    ],
  },
];

export const MOCK_BRIEFING: BriefingData = {
  greeting: "Good Morning, Matthew. Ready for Thursday rhythm.",
  scheduleRhythm: "On-Site Office Day • 3h 30m open focus time after 5:30 PM",
  topPriorities: [
    "Quarterly Strategy Slide Deck (Due tomorrow at 5:00 PM)",
    "Book MOT & Car Service (Lead ramp day 14 of 21)",
  ],
  maintenanceSpotlight: {
    title: "HVAC & Dust Filter Cleaning",
    stalenessText: "14 days overdue (Cadence 30d)",
    suggestedAction: "Suggested for Saturday 10:30 AM open slot",
  },
  upcomingRadar: [
    "🎂 Mom's 60th Birthday in 12 days (Gift planning ramp active)",
    "✈️ Flight to Edinburgh in 18 days (Check boarding pass)",
  ],
};

export const INITIAL_HABITS: HabitItem[] = [
  {
    id: "habit-1",
    title: "Morning 20m Focused Reading",
    category: "Mind & Growth",
    color: "#6366F1",
    frequency: "Daily",
    currentStreak: 14,
    bestStreak: 28,
    completionRate30d: 93,
    isCompletedToday: true,
    history: [true, true, true, false, true, true, true, true, true, true, true, false, true, true, true, true, true, true, true, true, true],
  },
  {
    id: "habit-2",
    title: "Hydration Target (2.5 Litres)",
    category: "Health & Vitality",
    color: "#10B981",
    frequency: "Daily",
    currentStreak: 21,
    bestStreak: 21,
    completionRate30d: 97,
    isCompletedToday: false,
    history: [true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, false],
  },
  {
    id: "habit-3",
    title: "Evening Digital Sunset (10:00 PM)",
    category: "Rest & Sleep",
    color: "#F59E0B",
    frequency: "Weekdays",
    currentStreak: 7,
    bestStreak: 12,
    completionRate30d: 84,
    isCompletedToday: false,
    history: [true, false, true, true, true, false, true, true, true, true, true, false, false, true, true, true, true, true, true, true, false],
  },
];

export const MOCK_TASKS: TaskItem[] = [
  {
    id: "task-1",
    title: "Finalize Executive Pitch Deck",
    category: "Career",
    taskType: "deadline",
    urgencyScore: 1240,
    urgencyLabel: "Critical",
    daysRemaining: 1,
    dueDate: "Tomorrow, 5:00 PM",
    leadTimeDays: 7,
    timeEstimateMinutes: 60,
  },
  {
    id: "task-2",
    title: "Order Mom's 60th Birthday Hamper",
    category: "Family",
    taskType: "deadline",
    urgencyScore: 480,
    urgencyLabel: "High",
    daysRemaining: 12,
    dueDate: "In 12 days",
    leadTimeDays: 21,
    timeEstimateMinutes: 20,
  },
  {
    id: "task-3",
    title: "Clean Kitchen Extractor & Filter",
    category: "Home Upkeep",
    taskType: "maintenance",
    urgencyScore: 365,
    urgencyLabel: "Medium",
    cadenceDays: 14,
    stalenessRatio: 1.45,
    timeEstimateMinutes: 30,
  },
  {
    id: "task-4",
    title: "Renew Vehicle Insurance Policy",
    category: "Admin",
    taskType: "deadline",
    urgencyScore: 190,
    urgencyLabel: "Low",
    daysRemaining: 24,
    dueDate: "In 24 days",
    leadTimeDays: 30,
    timeEstimateMinutes: 25,
  },
];

export const GROCERY_AISLES = [
  {
    name: "Produce & Fresh",
    icon: "Apple",
    color: "#10B981",
    items: [
      { name: "Organic Hass Avocados (x3)", checked: true },
      { name: "Baby Spinach leaves", checked: true },
      { name: "Blueberries (250g)", checked: false },
    ],
  },
  {
    name: "Dairy & Plant Milks",
    icon: "Milk",
    color: "#38BDF8",
    items: [
      { name: "Oat Milk (Barista edition)", checked: false },
      { name: "Greek Style Yogurt 0%", checked: true },
    ],
  },
  {
    name: "Bakery & Grains",
    icon: "Wheat",
    color: "#F59E0B",
    items: [
      { name: "Artisan Sourdough Loaf", checked: false },
    ],
  },
  {
    name: "Household & Upkeep",
    icon: "Sparkles",
    color: "#818CF8",
    items: [
      { name: "Eco Dishwasher Tablets", checked: false },
      { name: "Microfibre Cloth Pack", checked: false },
    ],
  },
];

export const FAQS = [
  {
    q: "How does LifeFlow calculate task urgency mathematically?",
    a: "Unlike typical to-do apps where tasks have static 'P1/P2/P3' flags, LifeFlow runs an exponential lead-time ramp algorithm. Starting up to 21 days before a deadline, priority scales upward as the date nears. Maintenance tasks follow non-linear staleness curves (Standard β=1.8, Aggressive β=2.5) that stay quiet during fresh periods and surge smoothly as chores decay.",
  },
  {
    q: "Is LifeFlow cloud-dependent or offline-first?",
    a: "100% offline-first. All data, urgency mathematics, daily habit history, and 3:00 AM briefing syntheses run locally inside a high-speed SQLite WAL database on your Android device. No accounts, no external tracking, and zero telemetry.",
  },
  {
    q: "How does the multimodal voice dictation work?",
    a: "You can record a 30-second mixed voice note. LifeFlow connects directly via Gemini 3.1 Pro streaming REST API to extract structured grocery items categorized into 6 supermarket aisles, identify deadlines with custom lead-time windows, detect recurring chores, and parse schedule shifts in a single pass.",
  },
  {
    q: "Can I sync with my existing Google Calendar?",
    a: "Yes! LifeFlow integrates directly with Google Play Services natively (@react-native-google-signin/google-signin). It scans your calendar 14 days out without requiring third-party cloud bridges, detects free time pockets, and proposes max 1–2 task blocks per day to protect your schedule.",
  },
  {
    q: "When is the downloadable version available?",
    a: "The downloadable Android app is currently in private testing and the public release is coming soon! You can join the early access waitlist on this page to be notified the moment the public release goes live.",
  },
];
