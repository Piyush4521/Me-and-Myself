export const roadmapMonths = ["June", "July", "August", "September", "October"];

export const checklistTracks = [
  "Computer Basics",
  "Programming Foundations",
  "Problem Solving",
  "Web Development",
  "Dev Tools",
  "Embedded Systems",
  "Communication Protocols",
  "Networking",
  "Operating Systems",
  "Advanced Embedded",
  "Cloud + DevOps",
  "AI / ML",
  "Projects",
  "Interview Preparation",
  "Professional Level",
  "Custom",
];

export const priorityOptions = ["Critical", "High", "Medium", "Low"];
export const moodOptions = ["Focused", "Calm", "Driven", "Tired", "Restless"];

export const focusPresets = [
  {
    id: "sprint",
    name: "Sprint",
    minutes: 25,
    description: "Fast execution burst for coding, admin, or review work.",
  },
  {
    id: "deep-build",
    name: "Deep Build",
    minutes: 50,
    description: "Longer session for architecture, debugging, or feature work.",
  },
  {
    id: "immersion",
    name: "Immersion",
    minutes: 90,
    description: "Maximum-focus block for learning, embedded work, or flagship builds.",
  },
];

export const defaultProfile = {
  name: "",
  role: "",
  location: "",
  mission: "",
  education: "",
  ambition: "",
  skills: [],
  highlights: [],
  achievements: [],
  socials: [],
};

export const defaultFocusState = {
  selectedPresetId: "deep-build",
  completedSessions: 0,
  mood: "Focused",
  mantra: "Protect the current session. Future clarity is built inside today's uninterrupted block.",
  rituals: [
    { label: "Silence notifications", checked: false },
    { label: "Open only mission-critical tabs", checked: false },
    { label: "Set one measurable objective", checked: false },
    { label: "Log the result after the session", checked: false },
  ],
};

export const defaultBlogDraft = {
  title: "",
  category: "Dev Log",
  tagsText: "",
  content: "",
};
