interface KnowledgeEntry {
  id: string;
  keywords: string[];
  answer: string;
}

const KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    id: "greeting",
    keywords: ["hello", "hi", "hey", "greetings", "good morning", "good afternoon", "good evening"],
    answer:
      "Hello! I'm Arnav Domalwar's portfolio assistant. Ask me anything about his background, technical skills, Emertxe internship, projects, hackathon achievements, registered designs, education, or contact details.",
  },
  {
    id: "about",
    keywords: [
      "about arnav",
      "about him",
      "as a person",
      "who is arnav",
      "who is he",
      "introduce",
      "introduction",
      "summary",
      "overview",
      "profile",
      "background",
      "bio",
      "tell me about",
      "strength",
      "personality",
    ],
    answer:
      "Arnav Domalwar is a B.Tech Electronics & Computer Science student at Ramdeobaba University, Nagpur, with hands-on experience bridging software development, AI/ML & computer vision, IoT, embedded systems, and robotics. He builds end-to-end prototypes—from ESP32 multi-sensor hardware (I2C, UART) and Embedded C firmware to PyTorch/TensorFlow models and React.js/Node.js/Django web apps. He is a HACKSAGON 2025 finalist (out of 600+ teams) and holds two registered designs.",
  },
  {
    id: "roles",
    keywords: [
      "role",
      "looking for",
      "seeking",
      "job",
      "position",
      "opportunity",
      "opportunities",
      "hire",
      "why hire",
      "fit",
      "career",
      "open to",
      "available",
    ],
    answer:
      "Arnav is seeking roles in software development, AI/ML, IoT, embedded systems, robotics, and automation. He brings a strong CS foundation (DSA, OOP, DBMS, OS, Computer Networks), practical hardware–software prototyping experience from his Emertxe internship, national hackathon recognition (HACKSAGON 2025 finalist), and two registered product designs.",
  },
  {
    id: "experience",
    keywords: [
      "experience",
      "intern",
      "internship",
      "emertxe",
      "training",
      "work history",
      "2025",
      "2026",
    ],
    answer:
      "Arnav worked as a Remote Intern at Emertxe (2025–2026), where he completed hands-on training in IoT, embedded systems, AI, and robotics. He integrated sensors with microcontrollers, programmed sensor interfaces in Embedded C, built small-scale IoT prototypes, and gained end-to-end hardware–software prototyping exposure.",
  },
  {
    id: "education",
    keywords: [
      "education",
      "university",
      "college",
      "degree",
      "b.tech",
      "btech",
      "ramdeobaba",
      "rbu",
      "coursework",
      "study",
      "studying",
      "student",
      "branch",
      "major",
    ],
    answer:
      "Arnav is pursuing a B.Tech in Electronics & Computer Science at Ramdeobaba University, Nagpur. Relevant coursework includes Introduction to AI & ML, Robotics Fundamentals, Programming in Python, and Data Structures and Algorithms.",
  },
  {
    id: "project_health",
    keywords: [
      "health",
      "healthcare",
      "monitoring",
      "max30100",
      "ad8232",
      "ds18b20",
      "adxl345",
      "hx711",
      "ecg",
      "spo2",
      "pulse",
      "hacksagon",
    ],
    answer:
      "IoT Health Monitoring System (ESP32, Arduino, I2C): Arnav developed an IoT-based health monitoring system integrating pulse/SpO2 (MAX30100), ECG (AD8232), temperature (DS18B20), motion (ADXL345), and weight/load-cell (HX711) sensors with multi-sensor I2C firmware, local display output, and IoT data communication. This project was a Finalist at HACKSAGON 2025 (ABV-IIITM Gwalior) among 600+ participants and teams.",
  },
  {
    id: "project_robot",
    keywords: [
      "line follower",
      "bot",
      "robot",
      "robotics",
      "tb6612fng",
      "ir sensor",
      "technoxian",
      "autopilotx",
    ],
    answer:
      "Line Follower Bot (ESP32, TB6612FNG, 8-Channel IR Sensor Array): Arnav built an autonomous line-following robot with IR sensor calibration, motor control, and direction-handling logic for real-time tracking. He also competed in the Fastest Line Follower Challenge at TECHNOXIAN WORLD CUP 2025 in Delhi/Noida with Team AutopilotX.",
  },
  {
    id: "project_plant",
    keywords: [
      "plant",
      "species",
      "classification",
      "leaf",
      "image",
      "vision",
      "transfer learning",
      "f1-score",
      "confusion matrix",
      "florasense",
      "streamlit",
      "mobilenet",
      "resnet",
    ],
    answer:
      "FloraSense AI (Plant Species & Disease Classification — Python, PyTorch, MobileNetV3-Large, ResNet18, OpenCV, Streamlit): Arnav built a deep-learning pipeline on a leaf-image dataset using OpenCV preprocessing and augmentation, applied transfer learning, evaluated performance with accuracy, F1-score, and confusion matrix analysis, and deployed it via Streamlit (github.com/arnavdomalwar12/Florasense-AI-).",
  },
  {
    id: "project_sentinel",
    keywords: [
      "sentinel",
      "sentinel-x",
      "surveillance",
      "border",
      "cctv",
      "security",
      "geofence",
      "fencing",
      "risk",
    ],
    answer:
      "SENTINEL-X (Python, Computer Vision, IP CCTV Analytics): An intelligent border surveillance and security system that runs as a software intelligence layer over existing IP CCTV infrastructure—detecting targets, enforcing virtual geofences, classifying behaviors, scoring risk, and preserving evidence (github.com/arnavdomalwar12/SENTINEL-X).",
  },
  {
    id: "project_hotel",
    keywords: ["hotel", "booking", "reservation"],
    answer:
      "Hotel Booking System (JavaScript, HTML5, CSS3, REST APIs): A full-stack JavaScript hotel reservation and room management web application (github.com/arnavdomalwar12/Hotel_Booking_System).",
  },
  {
    id: "project_neutralizer",
    keywords: [
      "clip-on",
      "clip on",
      "emission",
      "neutralizer",
      "pollution",
      "exhaust",
      "solidworks",
      "cad",
      "product design",
    ],
    answer:
      "Smart Clip-On Emission Neutralizer (SolidWorks, CAD, Product Design): Arnav designed a compact, detachable exhaust-end clip-on device concept in SolidWorks aimed at reducing vehicular air and noise pollution.",
  },
  {
    id: "projects_all",
    keywords: ["project", "projects", "work", "built", "portfolio", "prototype"],
    answer:
      "Arnav's projects (on GitHub at github.com/arnavdomalwar12 and his resume) include: (1) Smart Health Monitoring System (ESP32, Arduino, MAX30100, AD8232, DS18B20, ADXL345, HX711, Telegram Bot), (2) Fast Line Follower Bot (ESP32, TB6612FNG, 8-Channel IR Array, PID), (3) FloraSense AI — Plant Species & Disease Classification (PyTorch, MobileNetV3, ResNet18, OpenCV, Streamlit), (4) SENTINEL-X — Intelligent Border Surveillance over IP CCTV (Python), (5) Hotel Booking System (JavaScript), and (6) Smart Clip-On Emission Neutralizer (SolidWorks CAD, Registered Design).",
  },
  {
    id: "skills_web",
    keywords: [
      "web",
      "frontend",
      "backend",
      "full stack",
      "fullstack",
      "react",
      "node",
      "express",
      "django",
      "rest",
      "api",
      "tailwind",
      "bootstrap",
      "vite",
      "mongodb",
      "html",
      "css",
      "javascript",
    ],
    answer:
      "In Web Development, Arnav works with HTML5, CSS3, JavaScript, React.js, Node.js, Express.js, Django, REST APIs, Bootstrap, Tailwind CSS, Vite, and MongoDB.",
  },
  {
    id: "skills_ai",
    keywords: [
      "ai",
      "ml",
      "machine learning",
      "nlp",
      "opencv",
      "tensorflow",
      "pytorch",
      "computer vision",
      "deep learning",
      "data",
      "analytics",
      "numpy",
      "pandas",
      "matplotlib",
      "matlab",
      "power bi",
    ],
    answer:
      "In AI/ML & Data, Arnav works with Machine Learning, NLP, OpenCV, TensorFlow, PyTorch, Transfer Learning, and Model Evaluation, alongside NumPy, Pandas, Matplotlib, MATLAB, and Power BI (DAX fundamentals).",
  },
  {
    id: "skills_embedded",
    keywords: [
      "embedded",
      "iot",
      "esp32",
      "arduino",
      "raspberry",
      "i2c",
      "uart",
      "sensor",
      "motor",
      "hardware",
      "firmware",
      "microcontroller",
    ],
    answer:
      "In Embedded Systems, IoT & Robotics, Arnav has hands-on experience with ESP32, Arduino, Raspberry Pi, Embedded C, I2C, UART, sensor interfacing & calibration, and motor control.",
  },
  {
    id: "skills_all",
    keywords: [
      "skill",
      "skills",
      "tech",
      "stack",
      "programming",
      "language",
      "coding",
      "python",
      "c++",
      "java",
      "sql",
      "dsa",
      "oop",
      "dbms",
      "tools",
      "git",
      "linux",
      "figma",
      "blender",
    ],
    answer:
      "Arnav's technical skills span: Programming (Python, C, C++, Java, Embedded C, JavaScript, SQL); Core CS (DSA, OOP, DBMS SQL/NoSQL, Computer Networks, OS); AI/ML & CV (PyTorch, TensorFlow, OpenCV, NLP); Embedded/IoT (ESP32, Arduino, Raspberry Pi, I2C, UART); Web (React.js, Node.js, Express.js, Django, MongoDB, Tailwind CSS); Data (NumPy, Pandas, MATLAB, Power BI); Tools (Git, GitHub, Linux, VS Code, Firebase); and Design (SolidWorks, CAD, Blender, Figma, Framer, Canva).",
  },
  {
    id: "achievements",
    keywords: [
      "achievement",
      "achievements",
      "award",
      "hackathon",
      "competition",
      "finalist",
      "techsprint",
      "gdg",
      "google developer",
    ],
    answer:
      "Arnav's achievements include: (1) Finalist at HACKSAGON 2025 (ABV-IIITM Gwalior) among 600+ participants/teams for an IoT-enabled healthcare project, (2) Participant in the Fastest Line Follower Challenge at TECHNOXIAN WORLD CUP 2025 with Team AutopilotX (Delhi/Noida), and (3) Participant at TECHSPRINT HACKATHON organized by Google Developer Groups – on Campus RBU.",
  },
  {
    id: "ip",
    keywords: [
      "patent",
      "ip",
      "intellectual property",
      "registered design",
      "design",
      "designs",
      "invention",
      "hybrid conversion",
    ],
    answer:
      "Arnav holds two Registered Designs: (1) 'NEUTRALIZER DEVICE FOR REDUCTION IN VEHICULAR AIR AND NOISE POLLUTION' and (2) 'CLIP-ON HYBRID CONVERSION MODULE'.",
  },
  {
    id: "languages",
    keywords: ["speak", "spoken", "languages", "hindi", "marathi", "english"],
    answer: "Arnav is fluent in English, Hindi, and Marathi.",
  },
  {
    id: "location",
    keywords: ["location", "where", "city", "nagpur", "maharashtra", "live", "based"],
    answer: "Arnav is based in Nagpur, Maharashtra, India.",
  },
  {
    id: "contact",
    keywords: [
      "contact",
      "email",
      "mail",
      "phone",
      "call",
      "number",
      "reach",
      "linkedin",
      "github",
    ],
    answer:
      "You can reach Arnav at arnavdomalwar971@gmail.com or by phone at 9579509131 (Nagpur, Maharashtra). Profiles: GitHub (github.com/arnavdomalwar12) and LinkedIn (linkedin.com/in/arnav-domalwar-12-).",
  },
  {
    id: "resume",
    keywords: ["resume", "cv", "pdf", "download"],
    answer:
      "You can view or download Arnav's full resume by clicking the 'RESUME' button at the top right of the navigation bar (or visiting /resume).",
  },
];

export function getResumeAssistantResponse(input: string): string {
  const text = input.toLowerCase().trim();
  if (!text) {
    return "Please enter a question about Arnav's background, skills, projects, experience, or contact details.";
  }

  // Score each entry by number of matched keywords (weighting longer phrases higher)
  const scored = KNOWLEDGE_BASE.map((entry) => {
    let score = 0;
    for (const kw of entry.keywords) {
      if (text.includes(kw)) {
        score += kw.includes(" ") ? 2 : 1;
      }
    }
    return { entry, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    return (
      "Here is a quick overview: Arnav Domalwar is a B.Tech Electronics & Computer Science student at Ramdeobaba University, Nagpur, with experience as a Remote Intern at Emertxe (2025–2026) and hands-on skills across AI/ML, IoT/Embedded Systems, Robotics, and Full-Stack Web Development. He is a HACKSAGON 2025 finalist and holds two registered designs. Feel free to ask about his specific projects, skills, achievements, or contact info (arnavdomalwar971@gmail.com | 9579509131)."
    );
  }

  // If the user only greeted, return greeting; otherwise skip greeting when combined with real topics
  const nonGreeting = scored.filter((s) => s.entry.id !== "greeting");
  const selected = nonGreeting.length > 0 ? nonGreeting : scored;

  // Return up to 2 most relevant sections if distinct and both strongly matched
  const top = selected[0];
  const second = selected[1];
  if (second && second.score >= 2 && second.entry.id !== top.entry.id) {
    return `${top.entry.answer}\n\n${second.entry.answer}`;
  }

  return top.entry.answer;
}
