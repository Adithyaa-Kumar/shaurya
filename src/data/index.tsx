import { 
  Home,
  Zap,
  Cpu,
  Image as ImageIcon,
  Clock,
  Users,
  Award,
  Mail,
  Activity,
  Calendar,
  Shield,
  Wrench,
  Wind,
  Compass,
  Settings2,
  Hammer,
  BarChart3,
  ShieldAlert,
} from "lucide-react";

// ==================== NAVIGATION ====================
export interface NavItem {
  label: string;
  icon: any;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", icon: Home, href: "#hero" },
  { label: "Machine", icon: Zap, href: "#machine" },
  { label: "Engineering", icon: Cpu, href: "#divisions" },
  { label: "Gallery", icon: ImageIcon, href: "#gallery" },
  { label: "Timeline", icon: Clock, href: "#timeline" },
  { label: "Sponsors", icon: Award, href: "#sponsors" },
  { label: "Recruitment", icon: Users, href: "#recruitment" },
  { label: "Contact", icon: Mail, href: "#contact" },
];

// ==================== STATS ====================
export interface StatItem {
  label: string;
  value: number;
  suffix: string;
  description: string;
  icon: any;
}

export const STATS_DATA: StatItem[] = [
  {
    label: "YEARS ACTIVE",
    value: 9,
    suffix: "+",
    description: "Years of engineering evolution & track legacy",
    icon: Calendar,
  },
  {
    label: "CARS BUILT",
    value: 7,
    suffix: "",
    description: "High-performance machines created from scratch",
    icon: Wrench,
  },
  {
    label: "COMPETITIONS",
    value: 18,
    suffix: "+",
    description: "National & international races, engineering audits",
    icon: Activity,
  },
  {
    label: "TEAM MEMBERS",
    value: 80,
    suffix: "+",
    description: "Active multi-disciplinary engineers & designers",
    icon: Users,
  },
  {
    label: "SPONSOR PORTFOLIO",
    value: 40,
    suffix: "+",
    description: "Supported by global industry leaders & partners",
    icon: Shield,
  },
  {
    label: "DESIGN ACCOLADES",
    value: 12,
    suffix: "+",
    description: "International competition awards & certifications",
    icon: Award,
  },
];

// ==================== DIVISIONS ====================
export interface Division {
  id: string;
  name: string;
  icon: any;
  shortDesc: string;
  longDesc: string;
  cadParameters: string[];
  performanceGoals: string[];
}

export const DIVISIONS_DATA: Division[] = [
  {
    id: "aero",
    name: "Aerodynamics",
    icon: Wind,
    shortDesc: "Wind tunnel optimized carbon aerodynamic systems generating ground effect.",
    longDesc: "Responsible for designing, simulating, and validating the vehicle's aerodynamic components. Using computational fluid dynamics (CFD) and scale wind tunnel testing, the subsystem develops the front wing, multi-element rear wing, sidepods, and undertray diffuser to maximize cornering grip.",
    cadParameters: ["Drag Coefficient: 0.38 Cd", "Peak Downforce: 2000 N @ 100 km/h", "Material: Toray Prepreg Carbon Fiber"],
    performanceGoals: ["Increase downforce-to-drag ratio by 12%", "Optimize active DRS drag reduction to 40%"],
  },
  {
    id: "suspension",
    name: "Suspension & Steering",
    icon: Compass,
    shortDesc: "Kinematics design and topological optimization of control uprights.",
    longDesc: "Engineers the suspension kinematics, uprights, control arms, and steering column. Implements double-wishbone pushrod suspension topologies. Utilizes advanced metal alloys and custom topology optimization to maximize strength while cutting unsprung mass.",
    cadParameters: ["Dampers: Öhlins TTX25", "Upright Material: Al 7075-T6", "Kinematics Profile: Double-Wishbone Pushrod"],
    performanceGoals: ["Reduce total unsprung assembly mass by 15%", "Achieve ideal tire contact patch stiffness"],
  },
  {
    id: "powertrain",
    name: "Powertrain",
    icon: Zap,
    shortDesc: "High-voltage tractive energy and modular transmission gearboxes.",
    longDesc: "Designs the custom 600V accumulator container, thermal cooling layout, and mechanical gearboxes. Engineers planetary wheel-hub gearboxes to translate motor RPM into high traction wheel torque, optimizing efficiency.",
    cadParameters: ["Peak Voltage: 600 V", "Battery Chemistry: Li-ion NMC", "Gearbox Ratio: 4.5:1 Planetary Hub"],
    performanceGoals: ["Thermal cooling operating range < 55°C", "Transmission efficiency of 97.5%"],
  },
  {
    id: "electronics",
    name: "Electronics",
    icon: Cpu,
    shortDesc: "Custom printed ECUs, high-speed telemetry, and battery BMS systems.",
    longDesc: "The nervous system of the racecar. Designs custom multi-layer PCBs for the Engine Control Unit (ECU), Battery Management System (BMS), wireless telemetry, and steering wheel dashboard displays. Connects all modules via a robust CAN-bus network.",
    cadParameters: ["Data Bus: High-Speed CAN 1 Mbps", "Telemetry Frequency: 433 MHz LoRa", "MCU: ARM Cortex-M7 Dual-Core"],
    performanceGoals: ["Achieve zero-latency sensor telemetry logs", "Deploy redundant fail-safe isolation circuits"],
  },
  {
    id: "dynamics",
    name: "Vehicle Dynamics",
    icon: Settings2,
    shortDesc: "Torque vectoring controller, tires modeling, and lap simulations.",
    longDesc: "Focuses on mathematical modeling of the car behavior. Designs real-time torque vectoring controllers, traction control algorithms, and performs lap-time simulation (LTS). Translates track data logs into suspension calibration setups.",
    cadParameters: ["Controller: Torque Vectoring Active", "Tire Model: Pacejka Magic Formula", "Frequency: 100 Hz Loop Speed"],
    performanceGoals: ["Increase corner exit speed by 8%", "Tune traction control slip ratio to 12%"],
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    icon: Hammer,
    shortDesc: "Precision machining, monocoque carbon fiber layups, and welding.",
    longDesc: "Bridges the gap between engineering CAD and physical reality. Executes autoclave carbon fiber curing, five-axis CNC machining, structural steel chassis welding jigs, and titanium 3D printing of suspension nodes.",
    cadParameters: ["CNC Tolerance: ±0.01 mm", "Cure Cycles: Autoclave 120°C @ 6 Bar", "Process: Prepreg Vacuum Bagging"],
    performanceGoals: ["Optimize carbon fiber fiber-volume ratio to 62%", "Reduce physical lead-time by 20%"],
  },
  {
    id: "strategy",
    name: "Strategy & Analytics",
    icon: BarChart3,
    shortDesc: "Lap simulation analysis, pitstop logs, and rulebook audits.",
    longDesc: "Decides race schedules, runs monte-carlo simulation algorithms, monitors tire degradation indicators, and ensures absolute compliance with strict Formula Student rulebooks.",
    cadParameters: ["Simulation Type: Monte-Carlo Laptime", "Compliancy Check: FSAE Rulebook audit", "Analytics Engine: Python / Pandas"],
    performanceGoals: ["Flawless design audit scoring at competitions", "Dynamic pitstop tire calibration strategy"],
  },
  {
    id: "driver",
    name: "Driver Interface",
    icon: ShieldAlert,
    shortDesc: "Ergonomics, custom carbon steering wheel, and crash safety.",
    longDesc: "Maximizes pilot efficiency and safety. Designs custom carbon fiber bucket seats molded directly to driver anatomy, adjustable racing pedal assemblies, and a carbon fiber cockpit layout.",
    cadParameters: ["Steering Weight: 850 grams", "Seat Layup: Kevlar-Carbon hybrid", "Harness: FIA Approved 6-point"],
    performanceGoals: ["Driver ingress/egress evacuation time < 3s", "Ensure ideal ergonomic pedal angle adjustability"],
  },
];

// ==================== TIMELINE ====================
export interface TimelineEvent {
  year: string;
  title: string;
  tag: string;
  icon: any;
  desc: string;
  achievements: string[];
  specs: { label: string; value: string }[];
  side: "left" | "right";
}

export const TIMELINE_DATA: TimelineEvent[] = [
  {
    year: "2017",
    title: "THE GENESIS",
    tag: "Chassis Foundation",
    icon: Shield,
    desc: "Inception of Shaurya Racing at VIT Chennai. A highly passionate group of student engineers integrates to design their first steel spaceframe combustion racecar.",
    achievements: [
      "Secured Top 10 in Design Audits",
      "Successfully fabricated spaceframe chassis v1.0",
    ],
    specs: [
      { label: "ENGINE", value: "KTM 390 Duke" },
      { label: "CHASSIS", value: "Steel Spaceframe" },
      { label: "MASS", value: "225 kg" }
    ],
    side: "left",
  },
  {
    year: "2019",
    title: "ELECTRIC EVOLUTION",
    tag: "Tractive Battery transition",
    icon: Zap,
    desc: "Pioneering the future of clean motorsport. The team makes a bold, forward-thinking transition from combustion to high-voltage electric powertrain cells.",
    achievements: [
      "First fully functional electric powertrain prototype",
      "Custom Li-ion battery pack engineered",
    ],
    specs: [
      { label: "BATTERY", value: "300V Li-Ion" },
      { label: "MOTOR", value: "Single Emrax 188" },
      { label: "MASS", value: "210 kg" }
    ],
    side: "right",
  },
  {
    year: "2020",
    title: "INNOVATION SPRINT",
    tag: "Powertrain Refinement",
    icon: Cpu,
    desc: "Ambitious engineering sprint focused on optimizing electrical systems and improving computational power for real-time telemetry. Global pandemic accelerated switch to virtual simulation tools.",
    achievements: [
      "Completed multi-physics CFD simulations",
      "Deployed advanced telemetry dashboard v2.0",
    ],
    specs: [
      { label: "BATTERY", value: "400V Li-Ion" },
      { label: "POWER", value: "120 kW Peak" },
      { label: "MASS", value: "195 kg" }
    ],
    side: "left",
  },
  {
    year: "2022",
    title: "COMPETITION DEBUT",
    tag: "FSAE Circuit Entry",
    icon: Award,
    desc: "Competed in Formula Student competitions across India and Europe. Validated years of research through rigorous dynamic testing and design judging. Placed top 15 in acceleration, skidpad, and endurance events.",
    achievements: [
      "Competed in FSUK and FSI championships",
      "Won Best Presentation award at FSI 2022",
    ],
    specs: [
      { label: "BATTERY", value: "500V Li-Ion NMC" },
      { label: "POWER", value: "180 kW Peak" },
      { label: "MASS", value: "175 kg" }
    ],
    side: "right",
  },
];

// ==================== SPONSORS ====================
export interface Partner {
  name: string;
  role: string;
}

export const PARTNERS_DATA: Partner[] = [
  { name: "ANSYS", role: "Aerodynamic Simulation" },
  { name: "SOLIDWORKS", role: "3D CAD Modelling" },
  { name: "ALTIUM", role: "Electronic PCB Design" },
  { name: "IPG AUTOMOTIVE", role: "Vehicle Dynamics Sim" },
  { name: "ÖHLINS RACING", role: "Active Dampers" },
  { name: "BREMBO", role: "Precision Braking" },
  { name: "HOOSIER TIRES", role: "Racing Compound" },
  { name: "MOTUL", role: "High-Temp Lubricants" },
  { name: "VIT CHENNAI", role: "Academic Patron" },
];

// ==================== GALLERY ====================
export interface GalleryItem {
  id: number;
  title: string;
  category: string;
  url: string;
  shutterSpeed?: string;
  aperture?: string;
  iso?: string;
}

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 1,
    title: "CARBON FIBER MONOCOQUE MOLDING",
    category: "Composite Layup",
    url: "https://images.unsplash.com/photo-1508962914676-134849a727f0?q=80&w=800&auto=format&fit=crop",
    shutterSpeed: "1/250s",
    aperture: "f/2.8",
    iso: "400",
  },
  {
    id: 2,
    title: "SUSPENSION TOPOLOGY EVALUATION",
    category: "Engineering Analysis",
    url: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800&auto=format&fit=crop",
    shutterSpeed: "1/500s",
    aperture: "f/4.0",
    iso: "200",
  },
  {
    id: 3,
    title: "AERODYNAMIC TRACK SIMULATION",
    category: "Track Dynamics",
    url: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800&auto=format&fit=crop",
    shutterSpeed: "1/1000s",
    aperture: "f/5.6",
    iso: "100",
  },
  {
    id: 4,
    title: "PRECISION STEEL JIG WELDING",
    category: "Chassis Fabrication",
    url: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=800&auto=format&fit=crop",
    shutterSpeed: "1/160s",
    aperture: "f/3.5",
    iso: "320",
  },
  {
    id: 5,
    title: "BATTERY ASSEMBLY INTEGRATION",
    category: "Electrical Systems",
    url: "https://images.unsplash.com/photo-1532619927591-a01ad1359aab?q=80&w=800&auto=format&fit=crop",
    shutterSpeed: "1/320s",
    aperture: "f/2.8",
    iso: "500",
  },
  {
    id: 6,
    title: "TIRE COMPOUND TESTING",
    category: "Performance Analysis",
    url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop",
    shutterSpeed: "1/640s",
    aperture: "f/4.0",
    iso: "200",
  },
];

// ==================== RECRUITMENT ====================
export interface RecruitmentDomain {
  name: string;
  subsystem: string;
  icon: any;
  skills: string[];
}

export const RECRUITMENT_DOMAINS: RecruitmentDomain[] = [
  {
    name: "AERO & COMPOSITES",
    subsystem: "CFD & CAD Division",
    icon: Wind,
    skills: ["SolidWorks CAD", "ANSYS Fluent CFD", "Composite layup design", "Structural testing"],
  },
  {
    name: "TRACTIVE SYSTEMS",
    subsystem: "Powertrain & Energy",
    icon: Zap,
    skills: ["High-Voltage Accumulator", "Altium Circuit Design", "C++ Embedded firmware", "Thermal cooling models"],
  },
  {
    name: "VEHICLE DYNAMICS",
    subsystem: "Suspension & Steering",
    icon: Cpu,
    skills: ["Suspension kinematics", "Topological optimization", "Öhlins TTX dampening", "MATLAB & Simulink"],
  },
];

// ==================== EXPORT ALL DATA ====================
export default {
  NAV_ITEMS,
  STATS_DATA,
  DIVISIONS_DATA,
  TIMELINE_DATA,
  PARTNERS_DATA,
  GALLERY_DATA,
  RECRUITMENT_DOMAINS,
};
