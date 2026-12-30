import { Project } from '../types/portfolio';

export const projectsData: Project[] = [
  {
    id: "fireguard-ai",
    title: "FireGuard AI",
    subtitle: "Forest Fire Prediction, Detection & Early Warning System",
    category: "IoT & AI",
    featured: true,
    status: "Active Development",
    description: "An IoT-integrated AI system combining microcontroller-based sensors (temperature, humidity, smoke) for real-time environmental data collection with a machine learning model to predict and detect forest fires, paired with an automated early-warning and alert mechanism for rapid response.",
    problem: "Forest fires cause devastating ecological and socioeconomic destruction because conventional satellite surveillance suffers from latency, cloud obstruction, and delayed ground response.",
    solution: "A dual-tier physical-digital architecture: ground-level microcontrollers ingest live environmental telemetry (heat spikes, humidity drops, particulate combustion), feed real-time vectors into an AI/ML classification model, and trigger automated early warning alerts to forestry responders before combustion escalates.",
    technologies: [
      "IoT System Design",
      "Microcontrollers (Arduino / ESP32)",
      "Sensor Integration (Temp, Humidity, Smoke)",
      "Machine Learning",
      "Python",
      "Real-Time Telemetry",
      "Automated Alerting"
    ],
    pipeline: [
      {
        title: "Microcontroller Sensors",
        icon: "Cpu",
        description: "Analog/Digital DHT & Smoke sensors measure thermal variances, humidity thresholds, and combustible particles."
      },
      {
        title: "Real-Time Telemetry",
        icon: "Radio",
        description: "ESP32/Arduino aggregates ambient data packets and transmits readings via edge protocols."
      },
      {
        title: "Machine Learning Model",
        icon: "Brain",
        description: "Trained classification model evaluates multivariate risk factors and computes fire probability index."
      },
      {
        title: "Threat Detection",
        icon: "AlertTriangle",
        description: "Autonomous inference detects combustion indicators and categorizes threat level (Nominal / Moderate / Critical)."
      },
      {
        title: "Early Warning Alert",
        icon: "BellRing",
        description: "Instant dispatch triggers automated warnings and notifications to response teams for immediate intervention."
      }
    ],
    highlights: [
      "Microcontroller-based sensor telemetry (Temperature, Humidity, Smoke)",
      "Real-time edge data collection and packet aggregation",
      "Machine learning model for accurate fire hazard risk classification",
      "Automated early-warning notification pipeline for swift field response"
    ]
  },
  {
    id: "government-water-initiative",
    title: "Government Water Initiative",
    subtitle: "Public Resource Management & Monitoring System",
    category: "Public Tech",
    featured: false,
    status: "Completed",
    description: "Developed a digital solution to support government water resource management, enabling efficient tracking, monitoring, and reporting of water-related data for better public service delivery.",
    problem: "Manual and fragmented water resource tracking hinders government authorities from identifying supply shortages, infrastructure leakages, and usage anomalies across jurisdictions.",
    solution: "Engineered a centralized digital platform enabling administrators to track water distribution, record metrics systematically, analyze municipal flow patterns, and generate transparent reports to optimize public water distribution.",
    technologies: [
      "Web Technologies",
      "Database Management (SQL)",
      "Data Tracking & Monitoring",
      "Public Service Reporting"
    ],
    highlights: [
      "Systematic tracking and recording of civic water resource metrics",
      "Centralized administrative dashboard for public infrastructure monitoring",
      "Structured reporting pipeline for proactive water allocation"
    ]
  },
  {
    id: "ecommerce-website",
    title: "E-Commerce Website",
    subtitle: "Modern Responsive Online Storefront",
    category: "Web Development",
    featured: false,
    status: "Completed",
    description: "Designed and developed a functional e-commerce website using HTML, CSS, and JavaScript, focusing on clean UI presentation and intuitive catalog browsing.",
    problem: "Building a fluid, zero-dependency shopping experience requires rigorous client-side state handling, dynamic DOM rendering, and responsive device layouts.",
    solution: "Created a pure vanilla JavaScript e-commerce architecture featuring dynamic product catalog rendering, client-side cart calculation, responsive filtering, and seamless checkout workflow.",
    technologies: [
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "DOM State Manipulation",
      "Responsive Layouts"
    ],
    highlights: [
      "Pure JavaScript client-side shopping cart and price calculation engine",
      "Fully responsive catalog grid optimized for mobile and desktop screens",
      "Semantic HTML5 structure and clean CSS transitions"
    ]
  },
  {
    id: "student-engagement-analysis",
    title: "Student Engagement Analysis",
    subtitle: "Data-Driven Academic Behavioral Insights",
    category: "Data Analytics",
    featured: false,
    status: "Completed",
    description: "Conducted a data-driven analysis of student engagement patterns to identify trends and provide actionable insights.",
    problem: "Educational institutions struggle to pinpoint early indicators of student disengagement and academic attrition from raw attendance and activity logs.",
    solution: "Performed rigorous data cleaning and statistical synthesis on academic engagement datasets using advanced Excel, uncovering behavioral trends, correlation factors, and actionable interventions.",
    technologies: [
      "Advanced MS Excel",
      "Data Cleaning",
      "Statistical Analysis",
      "Trend Identification",
      "Data Visualization"
    ],
    highlights: [
      "Comprehensive dataset sanitization, deduplication, and anomaly resolution",
      "Multivariate trend identification across student engagement parameters",
      "Actionable recommendations formatted for academic stakeholders"
    ]
  }
];
