# Arnav Domalwar — 3D Interactive Engineering Portfolio

An interactive 3D portfolio built with **Next.js 16**, **React 19**, **Three.js / React Three Fiber**, **Framer Motion**, and **Tailwind CSS v4**, showcasing projects, experience, and capabilities across **IoT, Embedded Systems, Robotics, AI/ML & Computer Vision, Full-Stack Web Development, and 3D CAD**.

---

## Screenshots

### Home — 3D Hero & Orbiting Drone
![Home Page](docs/screenshots/home.png)

### Work — Real GitHub & Resume Projects
![Work Page](docs/screenshots/work.png)

### Experience & Education — Scroll-Drawn Timeline
![Experience Page](docs/screenshots/experience.png)

### About — Core Competencies & Capabilities
![About Page](docs/screenshots/about.png)

### Resume — Interactive CV & PDF Download
![Resume Page](docs/screenshots/resume.png)

---

## Key Features

- **Real-Time 3D WebGL Environment**: Interactive Three.js / React Three Fiber scenes (`HeroScene`, `AboutScene`, `ProjectsScene`, and an orbiting `GlobalDrone`) with route-aware camera waypoints and scroll-linked parallax (`CameraRig`).
- **RC-Plane Left-to-Right Page Transition**: Custom aerospace SVG RC-plane flyby animation (`PageTransition`) with a sweeping cyber veil, glowing slipstream contrail, and route destination badge.
- **Page-to-Page Scroll Navigation with Halts**: Smooth wheel/touch navigation across **Home → Work → Experience → About** (`RouteScrollNavigator`) featuring a `650ms` boundary dwell halt and deliberate overscroll threshold so momentum scrolling never skips pages accidentally.
- **3D Robot Recruiter Assistant**: Interactive 3D floating robot (`RobotAssistant`) powered by a structured resume & GitHub knowledge base (`resumeKnowledge.ts`) that answers recruiter questions on skills, projects, Emertxe internship, achievements, registered designs, and contact info.
- **Interactive Resume & PDF Export**: Dedicated `/resume` route paired with a downloadable `/resume.pdf` generated in `public/resume.pdf`.
- **Cyber HUD & Micro-Interactions**: Top-edge scroll progress bar (`ScrollProgress`), smooth-interpolated `CustomCursor`, magnetic footer buttons, and responsive fullscreen navigation overlay.

---

## Featured Projects

| Project | Stack | Links |
| :--- | :--- | :--- |
| **Smart Health Monitoring System** | ESP32, Arduino, C++, MAX30100, AD8232, DS18B20, ADXL345, HX711, I2C, Telegram Bot | [GitHub](https://github.com/arnavdomalwar12/Smart-Health-Monitoring-System) |
| **Fast Line Follower Bot** | ESP32, C++, TB6612FNG, 8-Channel IR Array, PID Control | [GitHub](https://github.com/arnavdomalwar12/Fast-Line-Follower-Bot-LF) |
| **FloraSense AI — Plant Species & Disease Classification** | Python, PyTorch, MobileNetV3-Large, ResNet18, OpenCV, Streamlit | [GitHub](https://github.com/arnavdomalwar12/Florasense-AI-) |
| **SENTINEL-X — Intelligent Border Surveillance** | Python, Computer Vision, IP CCTV Analytics, Geofencing, Risk Scoring | [GitHub](https://github.com/arnavdomalwar12/SENTINEL-X) |
| **Hotel Booking System** | JavaScript, HTML5, CSS3, REST APIs | [GitHub](https://github.com/arnavdomalwar12/Hotel_Booking_System) |
| **Smart Clip-On Emission Neutralizer** | SolidWorks, 3D CAD, Product Design (Registered Design IP) | — |

---

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack), React 19, TypeScript 5
- **3D & Graphics**: Three.js, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`
- **Motion & Styling**: Framer Motion, GSAP, Tailwind CSS v4, Lucide React
- **State**: Zustand

---

## Project Structure

```text
my-portfolio/
├── docs/screenshots/          # Live rendered screenshots for documentation
├── public/
│   ├── images/                # Custom project showcase visuals
│   └── resume.pdf             # Downloadable PDF resume
└── src/
    ├── app/
    │   ├── page.tsx           # Home (/)
    │   ├── work/              # Work (/work) & dynamic case studies (/work/[slug])
    │   ├── experience/        # Experience & Education (/experience)
    │   ├── about/             # About & Capabilities (/about)
    │   └── resume/            # Interactive Resume (/resume)
    ├── components/
    │   ├── hud/               # Navbar, Footer, HeroOverlay, ProjectsOverlay, AboutOverlay
    │   ├── three/             # SceneManager, GlobalDrone, Hero/About/Projects 3D scenes
    │   └── ui/                # PageTransition (RC Plane), RobotAssistant, RouteScrollNavigator, ScrollProgress, CustomCursor
    ├── data/
    │   ├── projects.ts        # GitHub & Resume project data + case studies
    │   └── resumeKnowledge.ts # Recruiter Q&A knowledge base for RobotAssistant
    ├── hooks/
    │   └── useScrollTimeline.ts
    └── store/
        └── usePortfolioStore.ts
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and lint
npx tsc --noEmit
npm run lint

# Build for production
npm run build
npm run start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Contact

- **Email**: [arnavdomalwar971@gmail.com](mailto:arnavdomalwar971@gmail.com)
- **GitHub**: [github.com/arnavdomalwar12](https://github.com/arnavdomalwar12)
- **LinkedIn**: [linkedin.com/in/arnav-domalwar-12-](https://www.linkedin.com/in/arnav-domalwar-12-/)
- **X (Twitter)**: [x.com/Arnav_Domalwar_](https://x.com/Arnav_Domalwar_)
- **Instagram**: [@arnav_domalwar_12_](https://www.instagram.com/arnav_domalwar_12_?avpt=bnd2MWU2NDl6ZXBj)
