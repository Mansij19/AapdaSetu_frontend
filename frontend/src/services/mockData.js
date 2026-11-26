/**
 * Centralized Mock Data Service for AapdaSetu (Indore District Pilot)
 * Contains realistic simulation data for Citizen and Government Command Centers.
 */

export const DISTRICT_INFO = {
  name: "Indore District",
  state: "Madhya Pradesh",
  deocCode: "IND-DEOC-01",
  helpline: "1077",
  emergencyServices: "112",
  ambulance: "108",
  fire: "101",
  nodalOfficer: "Dr. Rajesh Verma",
  role: "Incident Commander & District Nodal Officer",
  currentThreatLevel: "LEVEL-2 MONSOON VIGILANCE",
  activeSDRFBattalion: "SDRF 3rd Battalion Mobilized",
  riverStatus: "Kanh & Saraswati River Sluice Gates: Actively Monitored"
};

export const ACTIVE_ALERT = {
  id: "ALT-IND-2025-04",
  level: "Orange Alert",
  title: "Flash Flooding & Heavy Rainfall Warning (Khan River Basin)",
  message: "Avoid waterlogged underpasses in Palasia, Bhanwarkua & Rajwada. Severe waterlogging observed in low-lying zones.",
  timestamp: "14 Oct 2025 | 15:30 IST",
  affectedWards: ["Ward 64 (Bhanwarkua)", "Ward 45 (Palasia)", "Ward 22 (Rajwada Core)"],
  guidelines: [
    "Residents within 200m of Khan or Saraswati river channels should keep essential documents in waterproof packs.",
    "Bhanwarkua Junction pedestrian subway is closed. Use Ring Road Sector C diversion.",
    "Holkar Science College and Nehru Stadium halls are operational 24/7 as designated safe shelters."
  ]
};

export const CORE_KPIS = [
  { id: "kpi-1", label: "Total Incidents", value: 42, change: "+4 since 08:00 IST", trend: "up", type: "primary" },
  { id: "kpi-2", label: "Critical (L-1)", value: "03", change: "Immediate Triage", trend: "alert", type: "critical" },
  { id: "kpi-3", label: "Active QRTs", value: "18/24", change: "6 Standby Reserves", trend: "stable", type: "info" },
  { id: "kpi-4", label: "Shelter Occupancy", value: "68%", change: "1,240 / 1,820 Beds", trend: "warning", type: "warning" },
  { id: "kpi-5", label: "Affected Citizens", value: "1,420", change: "Est. Evacuated", trend: "neutral", type: "neutral" },
  { id: "kpi-6", label: "Resolved Today", value: "29", change: "Avg 22m Response", trend: "success", type: "success" },
];

export const INCIDENTS = [
  {
    id: "INC-IND-4091",
    title: "Critical Waterlogging & Stranded Family",
    type: "Flash Flood",
    category: "flood",
    severity: "Critical",
    severityLevel: "L-1",
    status: "Dispatched",
    location: "Near Navlakha Bus Station, Bhanwarkua Ward 64",
    coordinates: "22.7001° N, 75.8710° E",
    timeAgo: "12 mins ago",
    timestamp: "15:30 IST",
    reportedBy: "Sanjay Solanki",
    phone: "+91 98260 41239",
    peopleAffected: 5,
    assignedUnit: "SDRF Rescue Boat-03",
    description: "Water level rose above 4.5 feet inside ground floor house. Senior citizen (72) with limited mobility trapped.",
    priorityRank: 1,
    verified: true
  },
  {
    id: "INC-IND-4088",
    title: "Substation Transformer Arc Flash",
    type: "Electrical Hazard",
    category: "fire",
    severity: "High",
    severityLevel: "L-2",
    status: "On-Scene",
    location: "Palasia Square, Near Old Thana",
    coordinates: "22.7239° N, 75.8856° E",
    timeAgo: "28 mins ago",
    timestamp: "15:14 IST",
    reportedBy: "Constable Mahendra (Traffic)",
    phone: "+91 94250 88201",
    peopleAffected: 0,
    assignedUnit: "MPPKVVCL Emergency Crew 2",
    description: "Rainwater shorted 11kV distribution transformer. Area power isolated. Standby fire tender positioned.",
    priorityRank: 2,
    verified: true
  },
  {
    id: "INC-IND-4085",
    title: "Underpass Submerged Vehicle",
    type: "Urban Flood",
    category: "flood",
    severity: "High",
    severityLevel: "L-2",
    status: "In Progress",
    location: "Bhanwarkua Subway / B.R.T.S Corridor",
    coordinates: "22.6922° N, 75.8644° E",
    timeAgo: "44 mins ago",
    timestamp: "14:58 IST",
    reportedBy: "Amitabh Purohit",
    phone: "+91 97130 92841",
    peopleAffected: 2,
    assignedUnit: "IMC Dewatering Pump Team 4",
    description: "Car stalled in 3.5ft water in subway. Both occupants safely evacuated by traffic police; dewatering pumps actively clearing.",
    priorityRank: 3,
    verified: true
  },
  {
    id: "INC-IND-4081",
    title: "Old Structure Wall Partial Collapse",
    type: "Structural Hazard",
    category: "structural",
    severity: "Moderate",
    severityLevel: "L-3",
    status: "Pending Triage",
    location: "Rajwada Sarafa Bazaar Gali 3",
    coordinates: "22.7196° N, 75.8577° E",
    timeAgo: "1 hr ago",
    timestamp: "14:40 IST",
    reportedBy: "Rameshwar Dayal",
    phone: "+91 98930 15672",
    peopleAffected: 0,
    assignedUnit: "IMC Building Inspector Desk",
    description: "Dilapidated perimeter balcony brickwork collapsed into street during downpour. No injuries reported; barricading requested.",
    priorityRank: 4,
    verified: false
  },
  {
    id: "INC-IND-4076",
    title: "Saraswati River Sluice Overflow Warning",
    type: "River Surging",
    category: "flood",
    severity: "High",
    severityLevel: "L-2",
    status: "Monitored",
    location: "Pipliyapala Regional Park Sluice 2",
    coordinates: "22.6800° N, 75.8500° E",
    timeAgo: "1 hr 15m ago",
    timestamp: "14:25 IST",
    reportedBy: "Irrigation Dept Telemetry",
    phone: "Automated Sensor",
    peopleAffected: 0,
    assignedUnit: "Irrigation Sluice Squad IND",
    description: "Water level reached 91% of weir threshold. Flow diversion gate 4 opened by 30cm to release overflow safely.",
    priorityRank: 5,
    verified: true
  },
  {
    id: "INC-IND-4070",
    title: "Severe Road Inundation & Traffic Jam",
    type: "Road Blockage",
    category: "flood",
    severity: "Moderate",
    severityLevel: "L-3",
    status: "Resolved",
    location: "Vijay Nagar Square to Bapat Square Link",
    coordinates: "22.7533° N, 75.8937° E",
    timeAgo: "2 hrs ago",
    timestamp: "13:40 IST",
    reportedBy: "Traffic Control Room",
    phone: "+91 731 2548811",
    peopleAffected: 0,
    assignedUnit: "IMC Drainage Maintenance Unit 1",
    description: "Storm drain blockage cleared. Two high-capacity suction pumps deployed. Traffic flowing smoothly.",
    priorityRank: 6,
    verified: true
  }
];

export const SHELTERS = [
  {
    id: "SHL-01",
    name: "Holkar Science College Relief Shelter",
    type: "Shelter",
    category: "relief_center",
    address: "A.B. Road, Bhanwarkua, Indore",
    area: "Bhanwarkua",
    distance: "0.8 km",
    totalBeds: 250,
    vacantBeds: 180,
    occupancyPercent: 28,
    status: "Open",
    badgeColor: "green",
    medicalOfficer: "Dr. K. L. Chouhan",
    contact: "+91 731 2464074",
    facilities: ["Food & Dry Rations", "Drinking Water", "First Aid Doctor", "Power Backup", "Women & Children Zone"],
    coordinates: { lat: 22.7005, lng: 75.8672 },
    mapX: 34,
    mapY: 30
  },
  {
    id: "SHL-02",
    name: "Maharaja Yeshwantrao (MY) Hospital",
    type: "Hospital",
    category: "hospital",
    address: "Sanyogita Ganj, Near Navlakha, Indore",
    area: "Sanyogita Ganj",
    distance: "1.2 km",
    totalBeds: 500,
    vacantBeds: 82,
    occupancyPercent: 84,
    status: "24/7 ER Active",
    badgeColor: "red",
    medicalOfficer: "Dr. Sumit Aggarwal (CMO)",
    contact: "0731-2527301",
    facilities: ["Level-1 Trauma Center", "ICU / Ventilators", "24/7 Blood Bank", "Ambulance Bay", "Emergency OT"],
    coordinates: { lat: 22.7160, lng: 75.8780 },
    mapX: 58,
    mapY: 48
  },
  {
    id: "SHL-03",
    name: "Nehru Stadium Relief Hall",
    type: "Shelter",
    category: "relief_center",
    address: "Residency Area, Near GPO, Indore",
    area: "Residency Area",
    distance: "2.4 km",
    totalBeds: 400,
    vacantBeds: 32,
    occupancyPercent: 92,
    status: "Limited Capacity",
    badgeColor: "amber",
    medicalOfficer: "Dr. Priyanka Malviya",
    contact: "+91 731 2701234",
    facilities: ["Community Kitchen", "Water Tankers", "Paramedic Unit", "Blankets & Mattresses", "Sanitation Blocks"],
    coordinates: { lat: 22.7130, lng: 75.8890 },
    mapX: 78,
    mapY: 36
  },
  {
    id: "SHL-04",
    name: "Bombay Hospital Indore",
    type: "Hospital",
    category: "hospital",
    address: "Eastern Ring Road, IDA Scheme No. 94/95, Vijay Nagar",
    area: "Vijay Nagar",
    distance: "5.1 km",
    totalBeds: 320,
    vacantBeds: 45,
    occupancyPercent: 86,
    status: "24/7 ER Active",
    badgeColor: "red",
    medicalOfficer: "Dr. Vikram Joshi",
    contact: "0731-2558866",
    facilities: ["Advanced Critical Care", "Helipad Access", "Emergency Trauma", "Pediatric Wing", "Pharmacy"],
    coordinates: { lat: 22.7533, lng: 75.8937 },
    mapX: 65,
    mapY: 18
  },
  {
    id: "SHL-05",
    name: "Annapurna Municipal Community Center",
    type: "Shelter",
    category: "relief_center",
    address: "Near Annapurna Temple, Usha Nagar, Indore",
    area: "Annapurna",
    distance: "3.7 km",
    totalBeds: 200,
    vacantBeds: 110,
    occupancyPercent: 45,
    status: "Open",
    badgeColor: "green",
    medicalOfficer: "Dr. Hemant Sharma",
    contact: "+91 731 2381200",
    facilities: ["Dry Rations", "Potable RO Water", "First Aid Kit", "Mobile Charging Station", "SDRF Help Desk"],
    coordinates: { lat: 22.6950, lng: 75.8340 },
    mapX: 22,
    mapY: 55
  }
];

export const TACTICAL_RESOURCES = [
  { id: "RES-01", name: "SDRF Rescue Inflatable Boats", category: "water_rescue", total: 24, deployed: 18, available: 6, unit: "Boats", location: "Nehru Stadium Depo", readiness: "95%" },
  { id: "RES-02", name: "High-Capacity Dewatering Pumps (60HP)", category: "pumps", total: 40, deployed: 32, available: 8, unit: "Pumps", location: "IMC Central Workshop", readiness: "90%" },
  { id: "RES-03", name: "Potable Water Tankers (5,000L)", category: "water", total: 55, deployed: 42, available: 13, unit: "Tankers", location: "Pahadi Water Works", readiness: "98%" },
  { id: "RES-04", name: "Emergency Advanced Ambulances (ALS/BLS)", category: "medical", total: 36, deployed: 28, available: 8, unit: "Vehicles", location: "District 108 Fleet", readiness: "100%" },
  { id: "RES-05", name: "Life Jackets & Throw Bags", category: "safety", total: 600, deployed: 450, available: 150, unit: "Units", location: "SDRF Battalion HQ", readiness: "100%" },
  { id: "RES-06", name: "MRE Dry Food Packets (3-Day Family)", category: "food", total: 8500, deployed: 5200, available: 3300, unit: "Kits", location: "Civil Supplies Mandi", readiness: "94%" },
  { id: "RES-07", name: "Heavy Duty Diesel Generators (25kVA)", category: "power", total: 20, deployed: 14, available: 6, unit: "Generators", location: "MPPKVVCL Yard", readiness: "85%" }
];

export const VERIFIED_UPDATES = [
  {
    id: "UPD-01",
    status: "Resolved",
    timeAgo: "20 mins ago",
    title: "Water Cleared at Bhanwarkua Subway",
    description: "IMC dewatering pumps have cleared the underpass. Pedestrian movement restored. BRTS bus lanes operational.",
    badge: "bg-emerald-50 text-green"
  },
  {
    id: "UPD-02",
    status: "Maintenance",
    timeAgo: "45 mins ago",
    title: "Power Grid Isolated: Ward 64",
    description: "Precautionary electrical shutdown near Rajendra Nagar feeder. Restoration expected within 90 minutes after clearance.",
    badge: "bg-amber/15 text-amber"
  },
  {
    id: "UPD-03",
    status: "Dispatch",
    timeAgo: "1 hour ago",
    title: "Water Tankers at Holkar College Shelter",
    description: "Two 5,000L potable water tankers positioned outside Block B for evacuees. Quality testing certified by PHED.",
    badge: "bg-slate-100 text-navy"
  },
  {
    id: "UPD-04",
    status: "Advisory",
    timeAgo: "2 hours ago",
    title: "Pipliyapala Lake Sluice Release Warning",
    description: "Controlled discharge of 200 cusecs into Saraswati nullah initiated. Riverside residents requested to stay vigilant.",
    badge: "bg-red-50 text-emergency-red"
  }
];

export const SAFETY_GUIDES = [
  {
    id: "GDE-01",
    title: "Floods & Waterlogging",
    icon: "tsunami",
    summary: "Avoid moving floodwater, switch off main breakers, and stay on upper levels with essential supplies.",
    tips: [
      "Never walk or drive through flowing water — 6 inches can knock you down, 12 inches can sweep a car.",
      "Disconnect electrical appliances and turn off LPG cylinders before evacuating.",
      "Store potable water and keep phone charged with power banks."
    ]
  },
  {
    id: "GDE-02",
    title: "Earthquakes",
    icon: "landslide",
    summary: "Drop, Cover, and Hold On beneath sturdy furniture. Avoid elevators and glass facades.",
    tips: [
      "Drop to your hands and knees immediately.",
      "Cover your head and neck under a sturdy table or desk.",
      "Hold on until shaking stops completely, then carefully evacuate."
    ]
  },
  {
    id: "GDE-03",
    title: "Fire Safety & Electrical Hazards",
    icon: "local_fire_department",
    summary: "Crawl low under smoke, feel doors before opening, and use stairwells — never elevators.",
    tips: [
      "If smoke is present, stay close to the floor where air is cleaner.",
      "Report spark or exposed transformers immediately to 1912 / 112.",
      "Know two exit routes from every building."
    ]
  }
];

export const VOLUNTEERS = [
  {
    id: "VOL-01",
    name: "Dr. Ananya Trivedi",
    phone: "+91 98270 54120",
    skill: "Trauma Care / First Aid",
    ward: "Ward 45 (Palasia)",
    status: "Deployed",
    deploymentLocation: "Holkar Science College Hall",
    hoursLogged: 34,
    verified: true
  },
  {
    id: "VOL-02",
    name: "Mohammad Farooq",
    phone: "+91 94066 11289",
    skill: "Boat Operator & Swimmer",
    ward: "Ward 64 (Bhanwarkua)",
    status: "Deployed",
    deploymentLocation: "SDRF Rescue Boat Team 3",
    hoursLogged: 48,
    verified: true
  },
  {
    id: "VOL-03",
    name: "Pooja Choudhary",
    phone: "+91 97555 89234",
    skill: "Food & Ration Logistics",
    ward: "Ward 22 (Rajwada)",
    status: "Available",
    deploymentLocation: "Nehru Stadium Depo",
    hoursLogged: 22,
    verified: true
  },
  {
    id: "VOL-04",
    name: "Gaurav Joshi",
    phone: "+91 99931 77123",
    skill: "Ham Radio Operator (VU2)",
    ward: "Ward 31 (Vijay Nagar)",
    status: "Standby",
    deploymentLocation: "DEOC Communications Desk",
    hoursLogged: 16,
    verified: true
  },
  {
    id: "VOL-05",
    name: "Sunita Patidar",
    phone: "+91 98264 33091",
    skill: "Elderly & Child Care",
    ward: "Ward 55 (Annapurna)",
    status: "Available",
    deploymentLocation: "Annapurna Relief Center",
    hoursLogged: 29,
    verified: true
  }
];

export const AI_PREDICTIONS = {
  inundationRisk: [
    { zone: "Bhanwarkua Sub-Basin (Ward 64)", riskScore: 88, riskLevel: "Critical", timeToPeak: "2 hrs", predictedDepth: "4.2 ft", evacueesEst: 450 },
    { zone: "Palasia Nullah Confluence (Ward 45)", riskScore: 76, riskLevel: "High", timeToPeak: "3.5 hrs", predictedDepth: "3.1 ft", evacueesEst: 280 },
    { zone: "Rajwada Sarafa Drain (Ward 22)", riskScore: 69, riskLevel: "Elevated", timeToPeak: "4 hrs", predictedDepth: "2.3 ft", evacueesEst: 190 },
    { zone: "Sanwer Road Industrial Lowland", riskScore: 54, riskLevel: "Moderate", timeToPeak: "6 hrs", predictedDepth: "1.5 ft", evacueesEst: 85 }
  ],
  rainfallForecast: [
    { hour: "16:00", mm: 32, intensity: "Heavy Rain" },
    { hour: "17:00", mm: 45, intensity: "Peak Downpour" },
    { hour: "18:00", mm: 38, intensity: "Heavy Rain" },
    { hour: "19:00", mm: 24, intensity: "Moderate Rain" },
    { hour: "20:00", mm: 14, intensity: "Light Showers" },
    { hour: "21:00", mm: 8, intensity: "Drizzle" }
  ],
  aiRecommendations: [
    {
      id: "REC-01",
      priority: "CRITICAL",
      action: "Pre-position 2 Additional Inflatable Boats at Navlakha Bus Station before 16:30 IST surge.",
      rationale: "Rainfall curve projects +45mm/hr in Khan river feeder, which will inundate ground floor residential corridors within 90 mins."
    },
    {
      id: "REC-02",
      priority: "HIGH",
      action: "Issue SMS Cell Broadcast to Ward 64 & 45 residents regarding underpass closures.",
      rationale: "Traffic density at Bhanwarkua junction is currently 2,400 vehicles/hr with 3.5ft water accumulation."
    },
    {
      id: "REC-03",
      priority: "ADVISORY",
      action: "Divert water tankers from Annapurna depot to Holkar Science College to meet refugee intake.",
      rationale: "Holkar shelter intake increased by 42 persons in the last 40 minutes."
    }
  ]
};

export const INITIAL_USER_PROFILE = {
  name: "Rahul Sharma",
  phone: "+91 98261 54321",
  email: "rahul.sharma.indore@gmail.com",
  aadhaarLast4: "4921",
  bloodGroup: "O+",
  address: "House 42, Anand Nagar, Near Sapna Sangeeta Road, Bhanwarkua",
  ward: "Ward 64 (Bhanwarkua)",
  zone: "Zone 14, Indore",
  emergencyContacts: [
    { name: "Sunita Sharma", relationship: "Spouse", phone: "+91 98261 54322" },
    { name: "Dr. Alok Sharma", relationship: "Brother", phone: "+91 94250 11984" }
  ],
  medicalNotes: "Asthma inhaler required, no chronic drug allergies.",
  smsAlerts: true,
  whatsappAlerts: true,
  sirenAlerts: true
};

export const SAMPLE_CITIZEN_REPORTS = [
  {
    id: "IND-9082-EMG",
    type: "Waterlogging & Trapped Citizens",
    date: "Today, 14:12 IST",
    status: "In Progress",
    statusStep: 2, // 1: Received, 2: Dispatched, 3: On-Site, 4: Resolved
    severity: "High",
    location: "Lane 4, Near Sapna Sangeeta Cinema, Bhanwarkua",
    peopleAffected: 4,
    assignedUnit: "QRT-04 (SDRF Boat Squadron)",
    contactPerson: "Insp. Devendra Singh (+91 94250 33811)",
    timeline: [
      { time: "14:12 IST", event: "Incident Report Registered via Citizen App" },
      { time: "14:18 IST", event: "DEOC Operator Triage Completed • Priority Level-2 Assigned" },
      { time: "14:26 IST", event: "QRT-04 Mobilized from Nehru Stadium Base with Boat" },
      { time: "14:48 IST", event: "Unit En Route (ETA 8 mins, delayed by traffic on A.B. Road)" }
    ]
  },
  {
    id: "IND-8941-RES",
    type: "Emergency Resource Request (Drinking Water & Rations)",
    date: "Yesterday, 18:30 IST",
    status: "Resolved",
    statusStep: 4,
    severity: "Moderate",
    location: "Community Center, Ward 22, Rajwada",
    peopleAffected: 12,
    assignedUnit: "IMC Water Tanker Depot 2",
    contactPerson: "Supervisor Maan Singh",
    timeline: [
      { time: "18:30 IST", event: "Request submitted for 20 water cans & dry food kits" },
      { time: "18:45 IST", event: "Approved by Ward 22 Nodal Officer" },
      { time: "19:30 IST", event: "Supplies dispatched via IMC Mini Truck" },
      { time: "20:15 IST", event: "Delivered & verified by local resident committee" }
    ]
  }
];
