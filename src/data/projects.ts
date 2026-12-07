export interface Project {
  id: string;
  title: string;
  tag: string;
  desc: string;
  status: string;
  statusColor: string;
  image: string;
  github?: string;
  liveUrl?: string;
  techStack: string[];
  caseStudy: {
    overview: string;
    architectureImage: string;
    codeSnippet: string;
    outcomes: string;
  };
}

export const PROJECTS: Project[] = [
  {
    id: "iot-healthcare",
    title: "Smart Health Monitoring System",
    tag: "IoT · Embedded C++",
    desc: "IoT-based health monitoring system using ESP32 and Arduino to monitor ECG, heart rate (BPM), SpO₂, body temperature, weight, eye blink, and motion, with LCD readout and Telegram bot telemetry.",
    status: "COMPLETE",
    statusColor: "#00ffcc",
    image: "/images/project_health_iot.jpg",
    github: "https://github.com/arnavdomalwar12/Smart-Health-Monitoring-System",
    techStack: ["ESP32", "Arduino", "C++", "MAX30100", "AD8232", "DS18B20", "ADXL345", "HX711", "I2C", "Telegram Bot"],
    caseStudy: {
      overview:
        "Built an end-to-end IoT-based Smart Health Monitoring System using ESP32 and Arduino microcontrollers. Integrated MAX30100 (pulse/SpO₂), AD8232 (ECG), DS18B20 (body temperature), ADXL345 (motion/fall), HX711 (load-cell weight), and eye-blink sensors over I2C, displaying real-time vitals on a local LCD and forwarding alerts to a Telegram bot for remote monitoring.",
      architectureImage: "/images/project_health_iot.jpg",
      codeSnippet: `// Multi-sensor I2C & Telegram telemetry loop (ESP32)
void loop() {
  float spo2 = readMAX30100();
  int ecg = analogRead(AD8232_PIN);
  float tempC = readDS18B20();
  updateLocalLCD(spo2, ecg, tempC);
  if (spo2 < 92.0 || tempC > 38.0) {
    sendTelegramAlert(spo2, ecg, tempC);
  }
  delay(500);
}`,
      outcomes:
        "Finalist at HACKSAGON 2025 (ABV-IIITM Gwalior) among 600+ participants and teams, demonstrating reliable multi-sensor I2C acquisition and real-time remote health alerting."
    }
  },
  {
    id: "line-follower",
    title: "Fast Line Follower Bot",
    tag: "Robotics · ESP32",
    desc: "High-speed autonomous line-following robot built with an ESP32, TB6612FNG motor driver, 8-channel IR sensor array, and closed-loop PID control for competition tracks.",
    status: "COMPLETE",
    statusColor: "#00ff66",
    image: "/images/project_line_follower.jpg",
    github: "https://github.com/arnavdomalwar12/Fast-Line-Follower-Bot-LF",
    techStack: ["ESP32", "C++", "TB6612FNG", "8-Channel IR Array", "PID Control", "Embedded C"],
    caseStudy: {
      overview:
        "Designed and programmed a high-speed autonomous line-following robot for robotics championships. Uses an ESP32 microcontroller, TB6612FNG dual motor driver, and an 8-channel IR sensor array with automated sensor calibration, PID error correction, and direction-handling logic for sharp turns and high-speed straightaways.",
      architectureImage: "/images/project_line_follower.jpg",
      codeSnippet: `// Closed-loop PID line tracking on ESP32
void calculatePID(int position) {
  int error = position - CENTER_POS;
  int derivative = error - prevError;
  int correction = (Kp * error) + (Kd * derivative);
  prevError = error;
  driveMotors(BASE_SPEED + correction, BASE_SPEED - correction);
}`,
      outcomes:
        "Competed in the Fastest Line Follower Challenge at TECHNOXIAN WORLD CUP 2025 in Delhi/Noida with Team AutopilotX."
    }
  },
  {
    id: "florasense-ai",
    title: "FloraSense AI — Plant Species & Disease Classification",
    tag: "AI / ML · Computer Vision",
    desc: "Deep-learning image-classification pipeline identifying plant species and leaf diseases using PyTorch, MobileNetV3-Large, ResNet18, and OpenCV, served via a Streamlit web app.",
    status: "COMPLETE",
    statusColor: "#00ff66",
    image: "/images/project_florasense_ai.jpg",
    github: "https://github.com/arnavdomalwar12/Florasense-AI-",
    techStack: ["Python", "PyTorch", "MobileNetV3-Large", "ResNet18", "OpenCV", "Streamlit", "Transfer Learning"],
    caseStudy: {
      overview:
        "Developed FloraSense AI, a deep-learning computer vision application that classifies plant species and detects leaf diseases from leaf images. Combined OpenCV preprocessing and data augmentation with transfer learning on MobileNetV3-Large and ResNet18 CNNs, evaluated using accuracy, F1-score, and confusion matrix analysis, and deployed in an interactive Streamlit web app with confidence scores and care recommendations.",
      architectureImage: "/images/project_florasense_ai.jpg",
      codeSnippet: `import torch
import cv2

def predict_leaf(model, image_path: str, transform):
    img = cv2.cvtColor(cv2.imread(image_path), cv2.COLOR_BGR2RGB)
    tensor = transform(img).unsqueeze(0)
    with torch.no_grad():
        probs = torch.softmax(model(tensor), dim=1)
    return probs.topk(1)`,
      outcomes:
        "Delivered an end-to-end ML workflow from dataset preparation and augmentation to CNN transfer learning, quantitative evaluation, and a live Streamlit inference UI."
    }
  },
  {
    id: "sentinel-x",
    title: "SENTINEL-X — Intelligent Border Surveillance",
    tag: "Computer Vision · Security AI",
    desc: "Software intelligence layer running over existing IP CCTV infrastructure to detect targets, enforce virtual geofences, classify behaviors, score risk, and preserve evidence.",
    status: "ACTIVE",
    statusColor: "#00ffcc",
    image: "/images/project_sentinel_x.jpg",
    github: "https://github.com/arnavdomalwar12/SENTINEL-X",
    techStack: ["Python", "Computer Vision", "IP CCTV Analytics", "Geofencing", "Risk Scoring"],
    caseStudy: {
      overview:
        "SENTINEL-X is an intelligent border surveillance and security system engineered as a software intelligence layer on top of existing IP CCTV feeds—upgrading standard cameras into smart analytics nodes without hardware replacement. It performs target detection, virtual perimeter fencing, behavior classification, automated risk scoring, and evidence logging.",
      architectureImage: "/images/project_sentinel_x.jpg",
      codeSnippet: `# SENTINEL-X Perimeter Risk Evaluation
def evaluate_frame_event(detections, geofence_poly):
    events = []
    for target in detections:
        if inside_zone(target.bbox, geofence_poly):
            risk = score_behavior(target.label, target.velocity)
            events.append({"target": target.id, "risk": risk})
    return events`,
      outcomes:
        "Provides automated situational awareness, virtual boundary enforcement, and structured evidence retention for existing CCTV deployments."
    }
  },
  {
    id: "hotel-booking-system",
    title: "Hotel Booking System",
    tag: "Full-Stack · JavaScript",
    desc: "Full-stack JavaScript hotel reservation and room management web application supporting room browsing, availability checks, and booking workflows.",
    status: "COMPLETE",
    statusColor: "#00ff66",
    image: "/images/project_hotel_booking.jpg",
    github: "https://github.com/arnavdomalwar12/Hotel_Booking_System",
    techStack: ["JavaScript", "HTML5", "CSS3", "REST APIs", "Web Development"],
    caseStudy: {
      overview:
        "Built a responsive JavaScript-based Hotel Booking System enabling guests to browse room categories, check stay dates and availability, and complete reservation workflows through a clean web interface.",
      architectureImage: "/images/project_hotel_booking.jpg",
      codeSnippet: `// Reservation availability & booking handler
async function createReservation(roomId, checkIn, checkOut) {
  const res = await fetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ roomId, checkIn, checkOut }),
  });
  return res.json();
}`,
      outcomes:
        "Demonstrates clean frontend state management, form validation, and end-to-end web application structure."
    }
  },
  {
    id: "emission-neutralizer",
    title: "Smart Clip-On Emission Neutralizer",
    tag: "SolidWorks · Registered Design",
    desc: "Compact, detachable exhaust-end clip-on device concept engineered in SolidWorks to reduce vehicular air and noise pollution — holder of Registered Design IP.",
    status: "REGISTERED DESIGN",
    statusColor: "#ffaa00",
    image: "/images/project_emission_neutralizer.jpg",
    techStack: ["SolidWorks", "3D CAD", "Product Design", "Registered Design"],
    caseStudy: {
      overview:
        "Designed a compact, detachable exhaust-end clip-on device concept in SolidWorks aimed at reducing vehicular air and noise pollution without requiring permanent exhaust modifications.",
      architectureImage: "/images/project_emission_neutralizer.jpg",
      codeSnippet: `// Registered Intellectual Property
// 1. NEUTRALIZER DEVICE FOR REDUCTION IN VEHICULAR AIR AND NOISE POLLUTION
// 2. CLIP-ON HYBRID CONVERSION MODULE
// Engineering CAD: SolidWorks Multi-Part Assembly`,
      outcomes:
        "Granted Registered Design status as one of two registered intellectual property designs in vehicular emission reduction and hybrid conversion modules."
    }
  }
];
