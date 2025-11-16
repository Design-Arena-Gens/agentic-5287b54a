export type PropertyCategory = "Residential" | "Commercial" | "Agricultural";

export type PropertyStatus = "Ready to Move" | "Under Construction" | "New Launch";

export interface Property {
  id: string;
  title: string;
  category: PropertyCategory;
  subType: string;
  priceLakh: number;
  pricePerSqYd: number;
  areaSqYd: number;
  locality: string;
  address: string;
  latitude: number;
  longitude: number;
  status: PropertyStatus;
  possession: string;
  description: string;
  highlights: string[];
  amenities: string[];
  tags: string[];
  brochureUrl?: string;
  images: string[];
  developer: string;
  contact: {
    name: string;
    phone: string;
    email: string;
  };
  rating: number;
  lastVerified: string;
}

export const LOCALITIES = [
  "Sector 13",
  "Sector 23",
  "Loharu Road",
  "Hansi Road",
  "Rohtak Road",
  "Meham Road",
  "Jui Village",
  "Dhamana",
] as const;

export const PROPERTIES: Property[] = [
  {
    id: "PBG-RES-001",
    title: "Aravali Greens Villas",
    category: "Residential",
    subType: "4 BHK Villa",
    priceLakh: 185,
    pricePerSqYd: 82,
    areaSqYd: 225,
    locality: "Sector 23",
    address: "Golf Course Road Extension, Sector 23, Bhiwani",
    latitude: 28.8032,
    longitude: 76.1258,
    status: "Ready to Move",
    possession: "Immediate",
    description:
      "Premium low-density villa community with landscaped greens, private club, and EV-ready parking. 2 km from Bhiwani-Hansi Highway.",
    highlights: [
      "10 kW rooftop solar pre-installed",
      "Smart water harvesting with IoT monitoring",
      "Next to proposed DAV International School campus",
    ],
    amenities: [
      "Clubhouse with co-working pods",
      "Swimming pool",
      "24x7 power backup",
      "EV charging bay",
      "Bio-composting pits",
    ],
    tags: ["Families", "Luxury", "Green-certified", "Loan-ready"],
    brochureUrl: "https://propbhiwani-assets.s3.example/aravali-greens.pdf",
    images: [
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1494523373453-1bfdc0ad15de?auto=format&fit=crop&w=1200&q=80",
    ],
    developer: "Aravali Infra LLP",
    contact: {
      name: "Vikas Sharma",
      phone: "+91-9910123456",
      email: "vikas@aravaliinfra.in",
    },
    rating: 4.7,
    lastVerified: "2024-11-25",
  },
  {
    id: "PBG-COM-002",
    title: "Metro Plaza High Street",
    category: "Commercial",
    subType: "Ground + 4 Retail & Offices",
    priceLakh: 240,
    pricePerSqYd: 95,
    areaSqYd: 310,
    locality: "Hansi Road",
    address: "Adjacent to Mini Secretariat, Hansi Road, Bhiwani",
    latitude: 28.7934,
    longitude: 76.1399,
    status: "Under Construction",
    possession: "Q2 2026",
    description:
      "Mixed-use high street curated for BFSI, healthcare, and premium F&B brands. 52% inventory pre-leased to national tenants.",
    highlights: [
      "Double-height anchor stores",
      "100% DG backup with lithium battery bank",
      "40,000 sq.ft. rooftop food garden",
    ],
    amenities: [
      "Automated parking tower",
      "360° digital signage",
      "Common conference suite",
      "Greywater recycling",
    ],
    tags: ["Investors", "High street", "Pre-leased"],
    brochureUrl: "https://propbhiwani-assets.s3.example/metro-plaza.pdf",
    images: [
      "https://images.unsplash.com/photo-1483478550801-ceba5fe50e8e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1462899006636-339e08d1844e?auto=format&fit=crop&w=1200&q=80",
    ],
    developer: "Metro Realty Consortium",
    contact: {
      name: "Nisha Kaushik",
      phone: "+91-9810011122",
      email: "nisha@metrorealty.in",
    },
    rating: 4.5,
    lastVerified: "2024-11-28",
  },
  {
    id: "PBG-AGR-003",
    title: "Beri Smart Agro Parcels",
    category: "Agricultural",
    subType: "Organic Farmland Parcels",
    priceLakh: 72,
    pricePerSqYd: 21,
    areaSqYd: 342,
    locality: "Jui Village",
    address: "Near Jui Canal, Bhiwani-Jind Link Road",
    latitude: 28.7689,
    longitude: 76.0932,
    status: "Ready to Move",
    possession: "Immediate",
    description:
      "Managed farmland with drip irrigation, polyhouse-ready plots, and agronomy advisory for turmeric and medicinal crops.",
    highlights: [
      "5 HP solar pump with telemetry",
      "IoT soil moisture sensors deployed",
      "Shared cold storage 1.2 km away",
    ],
    amenities: [
      "On-call agronomist",
      "Organic certification paperwork support",
      "Farm stay cottages",
      "Farm-to-fork marketplace access",
    ],
    tags: ["Organic", "Invest & earn", "Managed farm"],
    brochureUrl: "https://propbhiwani-assets.s3.example/beri-smart.pdf",
    images: [
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
    ],
    developer: "Beri Agro Ventures",
    contact: {
      name: "Rajveer Singh",
      phone: "+91-8800065432",
      email: "rajveer@beriagro.com",
    },
    rating: 4.8,
    lastVerified: "2024-11-20",
  },
  {
    id: "PBG-RES-004",
    title: "Suncity Sky Residences",
    category: "Residential",
    subType: "3 BHK Sky Suites",
    priceLakh: 128,
    pricePerSqYd: 89,
    areaSqYd: 155,
    locality: "Sector 13",
    address: "Suncity Campus, Near HUDA Market, Sector 13",
    latitude: 28.7995,
    longitude: 76.1317,
    status: "Under Construction",
    possession: "Q1 2025",
    description:
      "High-rise smart homes with facial-recognition access, rooftop running track, and panoramic Aravali views.",
    highlights: [
      "Smart home automation by Schneider",
      "Dual clubhouses for families & professionals",
      "Stone throw from Bhiwani Metro (proposed)",
    ],
    amenities: [
      "Infinity pool",
      "Mixed reality gaming zone",
      "Creche & learning hub",
      "Community solar microgrid",
    ],
    tags: ["Young professionals", "Smart home", "High-rise"],
    images: [
      "https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80",
    ],
    developer: "Suncity Developers",
    contact: {
      name: "Anita Verma",
      phone: "+91-9899121212",
      email: "anita@suncitydev.in",
    },
    rating: 4.6,
    lastVerified: "2024-11-18",
  },
  {
    id: "PBG-COM-005",
    title: "Bhiwani Tech Logistics Park",
    category: "Commercial",
    subType: "Grade-A Warehousing",
    priceLakh: 310,
    pricePerSqYd: 62,
    areaSqYd: 500,
    locality: "Rohtak Road",
    address: "NH-709A Corridor, Rohtak Bypass, Bhiwani",
    latitude: 28.8078,
    longitude: 76.1566,
    status: "Ready to Move",
    possession: "Immediate",
    description:
      "Automated warehousing cluster with 14m clear height, ESFR sprinklers, and integrated WMS. 20 mins to Mundal Dry Port.",
    highlights: [
      "Built-to-suit blocks available",
      "Plug-and-play cold storage zones",
      "Haryana single-window approvals completed",
    ],
    amenities: [
      "Dedicated truck terminal",
      "Dormitory & cafeteria",
      "3-tier security",
      "Solar rooftop PPA tied up",
    ],
    tags: ["Logistics", "Industrial", "Lease guaranteed"],
    brochureUrl: "https://propbhiwani-assets.s3.example/btlp.pdf",
    images: [
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1200&q=80",
    ],
    developer: "Haryana Logistics Corp",
    contact: {
      name: "Sahil Grover",
      phone: "+91-9999012345",
      email: "sahil@hlcorp.in",
    },
    rating: 4.4,
    lastVerified: "2024-11-23",
  },
  {
    id: "PBG-AGR-006",
    title: "Dhamana Solar Agri Estate",
    category: "Agricultural",
    subType: "Dual-use Solar Farm Plots",
    priceLakh: 95,
    pricePerSqYd: 25,
    areaSqYd: 380,
    locality: "Dhamana",
    address: "Bhiwani-Dadri Road, Dhamana Cluster",
    latitude: 28.721,
    longitude: 76.0542,
    status: "New Launch",
    possession: "Q3 2025",
    description:
      "Forward-looking agrivoltaic project enabling dual income from solar leasing and aromatic crop cultivation.",
    highlights: [
      "Signed PPA with HVPNL at ₹4.10/unit",
      "Agricultural university partnership for crop planning",
      "Kisan Credit Card facilitation desk",
    ],
    amenities: [
      "Shared farm machinery bank",
      "AI crop advisory mobile app",
      "Central produce aggregation center",
      "Drip & mist irrigation grid",
    ],
    tags: ["Agri-tech", "Passive income", "Sustainable"],
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80",
    ],
    developer: "SolarAgro Collective",
    contact: {
      name: "Neha Chahal",
      phone: "+91-9810898989",
      email: "neha@solaragro.co",
    },
    rating: 4.9,
    lastVerified: "2024-11-14",
  },
  {
    id: "PBG-RES-007",
    title: "Loharu Midtown Residences",
    category: "Residential",
    subType: "2 & 3 BHK Apartments",
    priceLakh: 76,
    pricePerSqYd: 68,
    areaSqYd: 135,
    locality: "Loharu Road",
    address: "Opposite Tohana Chowk, Loharu Road",
    latitude: 28.7976,
    longitude: 76.1108,
    status: "Ready to Move",
    possession: "Immediate",
    description:
      "Digitally-enabled mid segment project with co-working library, rooftop urban farming, and smart parcel lockers.",
    highlights: [
      "Treated fresh air system",
      "Bhiwani bus terminal within 900m",
      "Integrated IoT security grid",
    ],
    amenities: [
      "Smart gym",
      "Daycare",
      "Community theatre",
      "Solar walkway lighting",
    ],
    tags: ["Families", "Mid segment", "Sustainable"],
    images: [
      "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1487969474006-9ce743abd4d0?auto=format&fit=crop&w=1200&q=80",
    ],
    developer: "Midtown Builders",
    contact: {
      name: "Kamal Thakur",
      phone: "+91-9953311112",
      email: "kamal@midtownbuild.com",
    },
    rating: 4.3,
    lastVerified: "2024-11-19",
  },
  {
    id: "PBG-COM-008",
    title: "Innovation Hub @ Sector 13",
    category: "Commercial",
    subType: "Co-working & Innovation Labs",
    priceLakh: 140,
    pricePerSqYd: 102,
    areaSqYd: 120,
    locality: "Sector 13",
    address: "Adjacent to Maharana Pratap ITI, Sector 13",
    latitude: 28.8011,
    longitude: 76.128,
    status: "Ready to Move",
    possession: "Immediate",
    description:
      "Flexible innovation hub with 8 themed labs, maker-space, and plug-and-play Grade A workspaces for GovTech startups.",
    highlights: [
      "50-seat auditorium with hybrid conferencing",
      "IoT lab powered by STMicroelectronics",
      "NASSCOM CoE mentorship desk on-site",
    ],
    amenities: [
      "Fiber-backed mesh WiFi",
      "Podcast studio",
      "Creche for founders",
      "24x7 cafeteria",
    ],
    tags: ["Coworking", "Startups", "GovTech"],
    images: [
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80",
    ],
    developer: "Haryana Start-Up Mission",
    contact: {
      name: "Divya Malik",
      phone: "+91-9958009876",
      email: "divya@hsumission.in",
    },
    rating: 4.8,
    lastVerified: "2024-11-27",
  },
  {
    id: "PBG-RES-009",
    title: "Heritage Haveli Enclave",
    category: "Residential",
    subType: "Custom Haveli Plots",
    priceLakh: 210,
    pricePerSqYd: 88,
    areaSqYd: 330,
    locality: "Meham Road",
    address: "Heritage Ring Road, Meham Road",
    latitude: 28.8112,
    longitude: 76.1435,
    status: "New Launch",
    possession: "Q4 2025",
    description:
      "Boutique enclave reinterpreting traditional Haryanvi havelis with modern courtyards, passive cooling, and community craft hub.",
    highlights: [
      "105 ft central boulevard with rain gardens",
      "Ready architectural pattern book",
      "Cultural amphitheatre curated by Kalagram",
    ],
    amenities: [
      "Artisan residency program",
      "Community millet cafe",
      "Smart waste segregation center",
      "24x7 paramedic bay",
    ],
    tags: ["Heritage", "Custom build", "Cultural"],
    images: [
      "https://images.unsplash.com/photo-1486304873000-235643847519?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80",
    ],
    developer: "Heritage Re-Make Collective",
    contact: {
      name: "Sangeeta Dagar",
      phone: "+91-9810112211",
      email: "sangeeta@heritagermc.in",
    },
    rating: 4.5,
    lastVerified: "2024-11-21",
  },
  {
    id: "PBG-COM-010",
    title: "Smart Warehousing Cluster Phase II",
    category: "Commercial",
    subType: "Stacked Warehousing Pods",
    priceLakh: 165,
    pricePerSqYd: 58,
    areaSqYd: 280,
    locality: "Sector 23",
    address: "Sector 23 Industrial Extension",
    latitude: 28.8071,
    longitude: 76.1362,
    status: "Under Construction",
    possession: "Q3 2025",
    description:
      "Stacked warehousing pods with autonomous forklift operations, IoT telemetry and integrated customs facilitation desk.",
    highlights: [
      "10G fiber backbone",
      "Embedded IoT stack with REST hooks",
      "Connected to Delhi Freight Corridor spur",
    ],
    amenities: [
      "Integrated driver wellness centre",
      "AI load optimization software",
      "Dedicated solar micro-grid",
      "ESG reporting dashboard",
    ],
    tags: ["Industrial", "IoT-enabled", "Growth corridor"],
    images: [
      "https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80",
    ],
    developer: "SmartLogix Parks",
    contact: {
      name: "Rohit Bansal",
      phone: "+91-9971556677",
      email: "rohit@smartlogixparks.in",
    },
    rating: 4.4,
    lastVerified: "2024-11-16",
  },
  {
    id: "PBG-AGR-011",
    title: "Neo Millet Collective",
    category: "Agricultural",
    subType: "Millet Innovation Clusters",
    priceLakh: 64,
    pricePerSqYd: 19,
    areaSqYd: 300,
    locality: "Jui Village",
    address: "Neo Millet Corridor, Jui",
    latitude: 28.7622,
    longitude: 76.0844,
    status: "Ready to Move",
    possession: "Immediate",
    description:
      "Collective farming plots with shared millet processing unit, FPO membership and export facilitation.",
    highlights: [
      "PM FME scheme onboarding done",
      "Millet chef residency program",
      "Blockchain traceability pilot active",
    ],
    amenities: [
      "Farm stay domes",
      "Community cold press facility",
      "AI yield analytics dashboard",
      "On-site agritourism programming",
    ],
    tags: ["Millets", "Export ready", "Collective farming"],
    images: [
      "https://images.unsplash.com/photo-1494859802809-d069c3b71a8a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80",
    ],
    developer: "Neo Harvest Foundation",
    contact: {
      name: "Suraj Lather",
      phone: "+91-9810779898",
      email: "suraj@neoharvest.org",
    },
    rating: 4.9,
    lastVerified: "2024-11-17",
  },
  {
    id: "PBG-RES-012",
    title: "Riverfront Eco Habitats",
    category: "Residential",
    subType: "Riverfront Duplexes",
    priceLakh: 162,
    pricePerSqYd: 86,
    areaSqYd: 210,
    locality: "Sector 23",
    address: "Riverfront Gardens, Sector 23 Extension",
    latitude: 28.8124,
    longitude: 76.1401,
    status: "Under Construction",
    possession: "Q2 2026",
    description:
      "Biophilic duplex homes with natural ventilation tunnels, reed-bed wastewater recycling, and flood-resilient plinths.",
    highlights: [
      "Central mangrove-inspired park",
      "District cooling tie-ups in progress",
      "Hybrid bamboo-steel structural system",
    ],
    amenities: [
      "Wellness pavilion",
      "Makerspace for kids",
      "EV community fleet",
      "Smart irrigation control center",
    ],
    tags: ["Eco luxury", "Riverfront", "Families"],
    images: [
      "https://images.unsplash.com/photo-1529429617124-aee22d9c82be?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1200&q=80",
    ],
    developer: "EcoSpan Developers",
    contact: {
      name: "Monica Jain",
      phone: "+91-9899332244",
      email: "monica@ecospan.in",
    },
    rating: 4.7,
    lastVerified: "2024-11-22",
  },
];

export const PROPERTY_FEATURES = [
  "Solar Ready",
  "Smart Home",
  "Co-working",
  "EV Charging",
  "Organic Farming",
  "Cold Storage",
  "IoT Security",
  "Clubhouse",
  "Green Landscaping",
  "High Street",
] as const;

export interface MarketInsight {
  title: string;
  value: string;
  change: string;
  trend: "up" | "down" | "steady";
  description: string;
}

export const MARKET_INSIGHTS: MarketInsight[] = [
  {
    title: "Residential Absorption",
    value: "87 units",
    change: "+18%",
    trend: "up",
    description:
      "Sector 23 and Sector 13 continue to drive premium segment absorption with technology-forward inventory.",
  },
  {
    title: "Commercial Yield",
    value: "6.8% avg",
    change: "+0.9%",
    trend: "up",
    description:
      "High-street assets on Hansi Road saw leasing momentum with BFSI and diagnostics chains expanding footprint.",
  },
  {
    title: "Agri ROI (YoY)",
    value: "14.6%",
    change: "+2.4%",
    trend: "steady",
    description:
      "Managed farmland products with agritech integrations outperform legacy parcels due to export-linked demand.",
  },
  {
    title: "Infrastructure Growth",
    value: "₹1,240 Cr",
    change: "+₹210 Cr",
    trend: "up",
    description:
      "Metro Lite DPR and regional rapid transit proposals catalyse mixed-use development along Bhiwani ring road.",
  },
];

export const UPCOMING_PROJECTS = [
  {
    title: "Bhiwani Metro Lite Depot",
    timeline: "DPR stage, operations 2028",
    impact:
      "Unlocks transit-oriented development along Loharu Road with feeder EV hubs.",
  },
  {
    title: "Defence Industrial Corridor Spur",
    timeline: "Land pooling underway, 2026 launch",
    impact:
      "High-spec manufacturing demand expected around Sector 23 Logistics belt.",
  },
  {
    title: "Smart Village 3.0 Program",
    timeline: "Pilot at Jui cluster, 2025",
    impact:
      "Digital agri services, drone scouting and farm tourism set to elevate land values by 10-12%.",
  },
] as const;
