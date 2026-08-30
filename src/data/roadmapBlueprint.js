const roadmapBlueprint = [
  {
    levelNumber: 0,
    levelTitle: "Absolute Beginner Computer Basics",
    plannedMonth: "June",
    modules: [
      {
        moduleNumber: 1,
        moduleTitle: "Computer Usage Basics",
        items: [
          "folders/files",
          "file extensions (.py, .js, .html)",
          "ZIP/RAR",
          "software installation",
          "drivers",
          "command prompt",
          "terminal basics",
          "keyboard shortcuts",
          "browser developer tools",
        ],
      },
      {
        moduleNumber: 2,
        moduleTitle: "VS Code",
        items: ["extensions", "terminal", "debugging", "formatting", "Git integration"],
      },
      {
        moduleNumber: 3,
        moduleTitle: "Windows + Linux",
        items: [
          "Install Ubuntu VM or prepare for dual boot later",
          "ls",
          "cd",
          "pwd",
          "mkdir",
          "rm",
          "cp",
          "mv",
          "sudo",
          "apt install",
          "nano/vim",
          "chmod",
          "top/htop",
          "ps",
          "grep",
        ],
      },
    ],
  },
  {
    levelNumber: 1,
    levelTitle: "Programming Foundations",
    plannedMonth: "June",
    modules: [
      {
        moduleNumber: 4,
        moduleTitle: "C Programming",
        items: [
          "Basics: variables",
          "Basics: loops",
          "Basics: conditions",
          "Basics: functions",
          "Basics: arrays",
          "Basics: strings",
          "Intermediate: pointers",
          "Intermediate: structures",
          "Intermediate: memory allocation",
          "Intermediate: file handling",
          "Intermediate: recursion",
          "Advanced: bitwise operators",
          "Advanced: macros",
          "Advanced: header files",
          "Advanced: modular programming",
        ],
      },
      {
        moduleNumber: 5,
        moduleTitle: "Python",
        items: [
          "Beginner: variables",
          "Beginner: loops",
          "Beginner: functions",
          "Beginner: lists/dictionaries",
          "Intermediate: OOP",
          "Intermediate: modules",
          "Intermediate: virtual environments",
          "Intermediate: file handling",
          "Advanced: APIs",
          "Advanced: multithreading basics",
          "Advanced: sockets",
          "Advanced: automation",
        ],
      },
      {
        moduleNumber: 6,
        moduleTitle: "JavaScript",
        items: [
          "Basics: variables",
          "Basics: arrays",
          "Basics: objects",
          "Basics: loops",
          "Intermediate: DOM",
          "Intermediate: events",
          "Intermediate: async/await",
          "Intermediate: fetch API",
          "Advanced: promises",
          "Advanced: closures",
          "Advanced: ES6+",
          "Advanced: modules",
        ],
      },
    ],
  },
  {
    levelNumber: 2,
    levelTitle: "DSA + Problem Solving",
    plannedMonth: "June",
    modules: [
      {
        moduleNumber: 7,
        moduleTitle: "Problem Solving",
        items: [
          "Practice daily",
          "Basic: arrays",
          "Basic: strings",
          "Basic: sorting",
          "Basic: searching",
          "Intermediate: linked lists",
          "Intermediate: stacks",
          "Intermediate: queues",
          "Intermediate: recursion",
          "Advanced: trees",
          "Advanced: heaps",
          "Advanced: graphs",
          "Advanced: BFS/DFS",
          "Advanced: dynamic programming basics",
          "Target: 300+ problems",
        ],
      },
      {
        moduleNumber: 8,
        moduleTitle: "Time Complexity",
        items: ["O(1)", "O(log n)", "O(n)", "O(n²)", "Interview importance"],
      },
    ],
  },
  {
    levelNumber: 3,
    levelTitle: "Web Development",
    plannedMonth: "July",
    modules: [
      {
        moduleNumber: 9,
        moduleTitle: "HTML",
        items: ["forms", "tables", "semantic tags", "accessibility basics"],
      },
      {
        moduleNumber: 10,
        moduleTitle: "CSS",
        items: ["flexbox", "grid", "responsive design", "animations"],
      },
      {
        moduleNumber: 11,
        moduleTitle: "React",
        items: ["components", "props/state", "hooks", "routing", "API calls", "context API"],
      },
      {
        moduleNumber: 12,
        moduleTitle: "Backend Development",
        items: ["Node.js + Express", "APIs", "authentication", "middleware", "CRUD", "JWT", "file upload"],
      },
      {
        moduleNumber: 13,
        moduleTitle: "Databases",
        items: [
          "MongoDB: collections",
          "MongoDB: schema",
          "MongoDB: aggregation",
          "SQL: SELECT",
          "SQL: JOIN",
          "SQL: GROUP BY",
          "SQL: indexing basics",
        ],
      },
    ],
  },
  {
    levelNumber: 4,
    levelTitle: "Git + Development Tools",
    plannedMonth: "July",
    modules: [
      {
        moduleNumber: 14,
        moduleTitle: "Git & GitHub",
        items: ["clone", "commit", "push", "pull", "branching", "merge conflicts", "Stay active on GitHub"],
      },
      {
        moduleNumber: 15,
        moduleTitle: "Postman",
        items: ["API testing"],
      },
      {
        moduleNumber: 16,
        moduleTitle: "NPM",
        items: ["Understand packages/dependencies"],
      },
    ],
  },
  {
    levelNumber: 5,
    levelTitle: "Embedded Systems",
    plannedMonth: "July",
    modules: [
      {
        moduleNumber: 17,
        moduleTitle: "Arduino",
        items: ["digital pins", "analog pins", "PWM", "serial monitor", "sensors"],
      },
      {
        moduleNumber: 18,
        moduleTitle: "ESP32",
        items: ["WiFi", "BLE", "HTTP requests", "MQTT", "OTA updates", "APIs"],
      },
      {
        moduleNumber: 19,
        moduleTitle: "Electronics Basics",
        items: ["resistors", "capacitors", "transistors", "MOSFET basics", "relays", "sensors"],
      },
      {
        moduleNumber: 20,
        moduleTitle: "Microcontroller Concepts",
        items: ["GPIO", "interrupts", "timers", "ADC", "PWM", "UART", "SPI", "I2C"],
      },
    ],
  },
  {
    levelNumber: 6,
    levelTitle: "Communication Protocols",
    plannedMonth: "August",
    modules: [
      {
        moduleNumber: 21,
        moduleTitle: "UART",
        items: ["TX/RX", "baud rate", "serial communication"],
      },
      {
        moduleNumber: 22,
        moduleTitle: "SPI",
        items: ["master/slave", "clock", "MOSI/MISO"],
      },
      {
        moduleNumber: 23,
        moduleTitle: "I2C",
        items: ["addressing", "SDA/SCL"],
      },
      {
        moduleNumber: 24,
        moduleTitle: "MQTT",
        items: ["broker", "publisher/subscriber", "topics"],
      },
      {
        moduleNumber: 25,
        moduleTitle: "HTTP/HTTPS",
        items: ["requests", "response codes", "REST APIs"],
      },
      {
        moduleNumber: 26,
        moduleTitle: "WebSockets",
        items: ["Real-time communication basics"],
      },
    ],
  },
  {
    levelNumber: 7,
    levelTitle: "Computer Networking",
    plannedMonth: "August",
    modules: [
      {
        moduleNumber: 27,
        moduleTitle: "Networking Basics",
        items: ["IP address", "MAC address", "DNS", "routers", "ports"],
      },
      {
        moduleNumber: 28,
        moduleTitle: "TCP/IP",
        items: ["Understand packet flow deeply"],
      },
      {
        moduleNumber: 29,
        moduleTitle: "SSL/TLS",
        items: ["Basic secure communication"],
      },
      {
        moduleNumber: 30,
        moduleTitle: "Socket Programming",
        items: ["Basic understanding"],
      },
    ],
  },
  {
    levelNumber: 8,
    levelTitle: "Operating Systems",
    plannedMonth: "August",
    modules: [
      {
        moduleNumber: 31,
        moduleTitle: "OS Concepts",
        items: ["process", "thread", "scheduling", "synchronization", "deadlocks"],
      },
      {
        moduleNumber: 32,
        moduleTitle: "Linux Internals",
        items: ["shell", "processes", "services", "logs", "permissions"],
      },
    ],
  },
  {
    levelNumber: 9,
    levelTitle: "Advanced Embedded",
    plannedMonth: "September",
    modules: [
      {
        moduleNumber: 33,
        moduleTitle: "Embedded C Advanced",
        items: ["pointers deeply", "memory maps", "bit manipulation", "register-level programming"],
      },
      {
        moduleNumber: 34,
        moduleTitle: "RTOS",
        items: ["FreeRTOS", "tasks", "queues", "semaphores"],
      },
      {
        moduleNumber: 35,
        moduleTitle: "Embedded Linux",
        items: ["device tree basics", "kernel basics", "shell scripting"],
      },
      {
        moduleNumber: 36,
        moduleTitle: "Debugging",
        items: ["serial debugging", "logs", "breakpoints", "multimeter basics"],
      },
    ],
  },
  {
    levelNumber: 10,
    levelTitle: "Cloud + DevOps",
    plannedMonth: "September",
    modules: [
      {
        moduleNumber: 37,
        moduleTitle: "Firebase",
        items: ["auth", "database", "hosting"],
      },
      {
        moduleNumber: 38,
        moduleTitle: "AWS Basics",
        items: ["EC2", "S3", "IoT Core basics"],
      },
      {
        moduleNumber: 39,
        moduleTitle: "Docker",
        items: ["containers", "Dockerfile", "images"],
      },
      {
        moduleNumber: 40,
        moduleTitle: "CI/CD Basics",
        items: ["Basic deployment understanding"],
      },
    ],
  },
  {
    levelNumber: 11,
    levelTitle: "AI/ML",
    plannedMonth: "September",
    modules: [
      {
        moduleNumber: 41,
        moduleTitle: "NumPy",
        items: ["Core learning track"],
      },
      {
        moduleNumber: 42,
        moduleTitle: "Pandas",
        items: ["Core learning track"],
      },
      {
        moduleNumber: 43,
        moduleTitle: "Matplotlib",
        items: ["Core learning track"],
      },
      {
        moduleNumber: 44,
        moduleTitle: "Scikit-learn",
        items: ["regression", "classification", "training/testing"],
      },
      {
        moduleNumber: 45,
        moduleTitle: "Edge AI Basics",
        items: ["Very high future value"],
      },
    ],
  },
  {
    levelNumber: 12,
    levelTitle: "Projects",
    plannedMonth: "October",
    modules: [
      {
        moduleNumber: 46,
        moduleTitle: "Mini Projects",
        items: [
          "weather dashboard",
          "sensor monitoring",
          "attendance system",
          "smart alert system",
        ],
      },
      {
        moduleNumber: 47,
        moduleTitle: "Flagship Project",
        items: [
          "Build one huge project",
          "Example: Smart Industrial Monitoring System",
          "Feature: ESP32",
          "Feature: sensors",
          "Feature: Node backend",
          "Feature: React dashboard",
          "Feature: graphs",
          "Feature: alerts",
          "Feature: MQTT",
          "Feature: AI prediction",
          "Reason: This project can change your placement chances",
        ],
      },
    ],
  },
  {
    levelNumber: 13,
    levelTitle: "Interview Preparation",
    plannedMonth: "October",
    modules: [
      {
        moduleNumber: 48,
        moduleTitle: "Resume",
        items: ["One-page professional resume"],
      },
      {
        moduleNumber: 49,
        moduleTitle: "LinkedIn",
        items: ["Post projects", "Post progress", "Post demos"],
      },
      {
        moduleNumber: 50,
        moduleTitle: "Communication",
        items: ["explaining architecture", "debugging stories", "technical discussions"],
      },
      {
        moduleNumber: 51,
        moduleTitle: "Aptitude",
        items: ["Basic placement aptitude"],
      },
      {
        moduleNumber: 52,
        moduleTitle: "HR Questions",
        items: [
          "Tell me about yourself",
          "Explain your project",
          "Biggest challenge",
          "Why our company?",
        ],
      },
    ],
  },
  {
    levelNumber: 14,
    levelTitle: "Professional Level",
    plannedMonth: "October",
    modules: [
      {
        moduleNumber: 53,
        moduleTitle: "System Design",
        items: ["scalability", "architecture", "load balancing basics"],
      },
      {
        moduleNumber: 54,
        moduleTitle: "Edge Computing",
        items: ["High future demand"],
      },
      {
        moduleNumber: 55,
        moduleTitle: "IoT Security",
        items: ["encryption", "authentication", "secure firmware"],
      },
      {
        moduleNumber: 56,
        moduleTitle: "BLE/Zigbee/LoRa",
        items: ["Advanced wireless systems"],
      },
      {
        moduleNumber: 57,
        moduleTitle: "PCB Basics",
        items: ["schematic reading", "PCB design basics"],
      },
      {
        moduleNumber: 58,
        moduleTitle: "OTA Updates",
        items: ["Real production IoT concept"],
      },
      {
        moduleNumber: 59,
        moduleTitle: "Production Debugging",
        items: ["Very valuable"],
      },
      {
        moduleNumber: 60,
        moduleTitle: "Open Source Contributions",
        items: ["Optional but powerful"],
      },
    ],
  },
];

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function buildRoadmapItems() {
  const items = [];

  roadmapBlueprint.forEach((level, levelIndex) => {
    level.modules.forEach((module, moduleIndex) => {
      module.items.forEach((itemTitle, itemIndex) => {
        items.push({
          id: `level-${level.levelNumber}-${slugify(module.moduleTitle)}-${itemIndex + 1}`,
          order: levelIndex * 1000 + moduleIndex * 100 + itemIndex,
          levelNumber: level.levelNumber,
          levelTitle: level.levelTitle,
          moduleNumber: module.moduleNumber,
          moduleTitle: module.moduleTitle,
          title: itemTitle,
          track: level.levelTitle,
          plannedMonth: level.plannedMonth,
          plannedWindow: "June 1, 2026 - October 15, 2026",
          priority:
            level.levelNumber <= 2 ? "Critical" : level.levelNumber <= 6 ? "High" : "Medium",
          completed: false,
          source: "roadmap",
        });
      });
    });
  });

  return items;
}

export const roadmapBlueprintSummary = roadmapBlueprint.map((level) => ({
  levelNumber: level.levelNumber,
  levelTitle: level.levelTitle,
  plannedMonth: level.plannedMonth,
  moduleCount: level.modules.length,
}));
