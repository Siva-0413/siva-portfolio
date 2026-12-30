import { SkillCategory, ProfessionalSkill } from '../types/portfolio';

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming Languages",
    description: "Core algorithmic thinking and application programming languages",
    icon: "Code",
    skills: [
      { name: "C", tag: "System Programming" },
      { name: "C++", tag: "OOP & Performance" },
      { name: "Python", tag: "AI & Scripting" },
      { name: "PHP", tag: "Backend Web" },
      { name: "Java (Basics)", tag: "Object-Oriented" }
    ]
  },
  {
    id: "web",
    title: "Web Development (MERN)",
    description: "Modern, performant client and server architectures",
    icon: "Globe",
    skills: [
      { name: "React.js", tag: "Frontend UI" },
      { name: "Node.js", tag: "Runtime" },
      { name: "Express.js", tag: "REST APIs" },
      { name: "JavaScript (ES6+)", tag: "Core Logic" },
      { name: "HTML5", tag: "Semantic Markup" },
      { name: "CSS3", tag: "Styling & Responsive" },
      { name: "Bootstrap", tag: "UI Framework" },
      { name: "MERN Stack", tag: "Full Stack" }
    ]
  },
  {
    id: "database",
    title: "Database Management",
    description: "Relational and document-oriented persistent storage engines",
    icon: "Database",
    skills: [
      { name: "MySQL", tag: "Relational RDBMS" },
      { name: "MariaDB", tag: "Enterprise SQL" },
      { name: "MongoDB", tag: "NoSQL Document" }
    ]
  },
  {
    id: "iot",
    title: "IoT & Hardware Systems",
    description: "Physical computing, sensor telemetry, and microcontroller integration",
    icon: "Cpu",
    skills: [
      { name: "IoT System Design", tag: "Architecture" },
      { name: "Sensor Integration", tag: "Analog & Digital" },
      { name: "Arduino", tag: "Prototyping" },
      { name: "ESP32", tag: "WiFi & Bluetooth MCU" },
      { name: "Real-Time Data Collection", tag: "Telemetry" },
      { name: "Embedded Systems Basics", tag: "Firmware" }
    ]
  },
  {
    id: "analytics",
    title: "Data Analytics & Tools",
    description: "Structured dataset processing, transformation, and statistical discovery",
    icon: "BarChart3",
    skills: [
      { name: "Advanced MS Excel", tag: "Formulas & Pivot" },
      { name: "Data Cleaning", tag: "Sanitization & Preprocessing" }
    ]
  },
  {
    id: "automation",
    title: "Workflow Automation",
    description: "Automated event-driven orchestration and API pipeline chaining",
    icon: "Workflow",
    skills: [
      { name: "n8n Workflow Automation", tag: "Low-code Orchestration" }
    ]
  },
  {
    id: "tools",
    title: "Version Control & Environments",
    description: "Developer tooling, source tracking, and coding workflows",
    icon: "Terminal",
    skills: [
      { name: "Git", tag: "Version Control" },
      { name: "GitHub", tag: "Collaboration & CI" },
      { name: "VS Code", tag: "Primary IDE" }
    ]
  }
];

export const professionalSkills: ProfessionalSkill[] = [
  {
    name: "Leadership & Team Management",
    description: "Proven record in coordinating high-stakes 21-hr hackathons and student tech events with clear task delegation and team cohesion.",
    icon: "Users",
    tag: "Execution"
  },
  {
    name: "Project Management",
    description: "Structuring technical projects from requirement analysis to hardware/software deployment with milestones and delivery timelines.",
    icon: "Kanban",
    tag: "Delivery"
  },
  {
    name: "Analytical & Critical Thinking",
    description: "Deconstructing complex technical and environmental challenges into modular algorithms and quantifiable telemetry pipelines.",
    icon: "Brain",
    tag: "Problem Solving"
  },
  {
    name: "Time Management",
    description: "Balancing MCA academic coursework, personal engineering prototypes (FireGuard AI), and collegiate tech society initiatives.",
    icon: "Clock",
    tag: "Organization"
  },
  {
    name: "Active Learning & Adaptability",
    description: "Swiftly mastering new technological domains—from n8n workflow orchestration to IoT microcontrollers and modern web frameworks.",
    icon: "Sparkles",
    tag: "Growth Mindset"
  },
  {
    name: "Effective Communication & Collaboration",
    description: "Facilitating hands-on workshops for 20+ students and interfacing seamlessly across multidisciplinary teams.",
    icon: "MessageSquare",
    tag: "Teamwork"
  }
];
