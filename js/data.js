// Edit the profile, projects, events, skills and collaborators here.
// An event's project field matches the corresponding project id.
const portfolio = {
  "profile": {
    "name": "Mohamed Navith H.",
    "email": "mohamednavithh@gmail.com",
    "github": "https://github.com/MohamedNavith",
    "linkedin": "https://www.linkedin.com/in/mohamed-navith-bb20892bb/",
    "bio": "I study Integrated M.Sc. Data Science at Amrita Vishwa Vidyapeetham, Coimbatore. My interests include applied machine learning, agentic AI, and blockchain forensics. I'm a Hackathon Coordinator and Student Council member at Amrita's Institution's Innovation Council, and I also contribute to the R&D Cell and serve as an Advanced Innovation Ambassador.",
    "status": "Final-year student",
    "education": "Integrated M.Sc. Data Science — Amrita Vishwa Vidyapeetham, Coimbatore — 07/2023–Present",
    "certifications": [
      "Cybersecurity & Privacy — NPTEL",
      "Ethical Hacking — NPTEL",
      "Certified Blockchain Associate — Kerala Blockchain Academy"
    ],
    "leadership": [
      "Hackathon Coordinator — Current",
      "Student Council Member (Core Member) & R&D Cell Member — 11/2025–Present",
      "Innovation Ambassador (Advanced Level) — Ministry of Education's Innovation Cell"
    ]
  },
  "projects": [
    {
      "id": "field-shift",
      "name": "Field Shift",
      "category": "Geospatial data",
      "tag": "NASA Global Nominee",
      "bannerTag": "NASA Space Apps 2026 · Global Nominee · Top 10%",
      "featuredImage": "assets/img/fields.webp",
      "icon": "sprout",
      "description": "Rotation Scenario Explorer — NASA Space Apps Challenge 2026, Coimbatore Zonal. Global Nominee 2026, NASA International Space Apps Challenge; Top 10% among 2,128 nominees out of 22,000+ submissions. Decision-support tool comparing a farmer's current crop rotation against alternatives using 30 years of NASA weather, satellite greenness, soil and water data across 3 pilot regions in the USA and India; fully static site, 49 automated tests. Built with Rohith Kumar S. S. and Nithish Raajan N. K., with guidance from Ramaguru Radhakrishnan.",
      "stack": [
        "Python",
        "TypeScript/React",
        "MapLibre",
        "FAO-56"
      ],
      "links": [
        [
          "Explore Field Shift",
          "https://rohith-kumar-ss.github.io/field-shift/"
        ],
        [
          "Global Nominees",
          "https://www.spaceappschallenge.org/2026/awards/global-nominees/"
        ]
      ],
      "caseStudy": {
        "title": "What if we rotated crops differently?",
        "body": "Team Kernels built Field Shift for the NASA challenge “Field Shift: Adapting Farms with NASA Data,” bringing together 30 years of weather, satellite, and soil data to compare crop rotations across three pilot regions in India and the US.",
        "link": [
          "Mentor · Ramaguru Radhakrishnan",
          "https://www.linkedin.com/in/ramaguru-radhakrishnan/"
        ]
      }
    },
    {
      "id": "sahyog",
      "name": "SAHYOG",
      "category": "Blockchain forensics",
      "tag": "Investigation workflow",
      "icon": "network",
      "description": "Blockchain forensics platform continuing the Crypto Forensics Framework demonstrated at Anokha'26. Traces funds from a suspect wallet and documents the evidence behind risk scores and service-provider attribution; the investigation workflow starts with a wallet, traces linked transactions, and assembles findings into a forensic report.",
      "stack": [
        "Python",
        "Neo4j",
        "Transaction graphs"
      ],
      "links": []
    },
    {
      "id": "wallet-explorer",
      "name": "Crypto Forensic Wallet Explorer",
      "category": "Graph analytics",
      "tag": "Bitcoin transactions",
      "icon": "wallet",
      "description": "Open-source framework turning Bitcoin transactions into a graph; marks a wallet illicit and propagates risk across linked addresses with a classifier on top. Presented at Anokha'26 — received special appreciation from industry CEOs.",
      "stack": [
        "Python",
        "Neo4j",
        "Machine Learning"
      ],
      "links": []
    },
    {
      "id": "smith-ai",
      "name": "Smith AI",
      "category": "Agentic AI",
      "tag": "ModelSmith & PaperSmith",
      "icon": "layers",
      "description": "ModelSmith & PaperSmith. Grand Finalist, TSM Technova 2026 (National AI Innovation Challenge). One trust engine behind two products: ModelSmith turns a sentence into a trained, security-scanned image classifier (no dataset needed); PaperSmith writes sourced research papers from the user's own material, with every sentence traceable to a source.",
      "stack": [
        "Python",
        "FastAPI",
        "PyTorch",
        "CLIP",
        "React",
        "Groq",
        "Neo4j"
      ],
      "links": [
        [
          "Open PaperSmith",
          "https://rohith-kumar-ss.github.io/papersmith/"
        ]
      ]
    },
    {
      "id": "sih",
      "name": "Anumati Setu & Nidhi Kavach",
      "category": "Digital governance",
      "tag": "Smart India Hackathon",
      "icon": "building",
      "description": "Smart India Hackathon (SIH) 2026, SIH26262 & SIH26265 (AICTE). Two prototypes: automated AICTE approval-workflow tracking with escalation ladders, and a security-deposit/FDR management portal with signed verification and hash-chained audit trails; bilingual, role-based access.",
      "stack": [
        "FastAPI",
        "SQLAlchemy",
        "Ed25519"
      ],
      "links": [
        [
          "Anumati Setu",
          "https://rohith-kumar-ss.github.io/anumati-setu/"
        ],
        [
          "Nidhi Kavach",
          "https://rohith-kumar-ss.github.io/nidhi-kavach/"
        ]
      ]
    },
    {
      "id": "amazon",
      "name": "Amazon ML Challenge 2026",
      "category": "Machine learning",
      "tag": "Business Entity Resolution",
      "icon": "merge",
      "description": "Business Entity Resolution. Matched the same real-world business across three noisy, independently collected record sets from the US, India and France — despite shifting legal suffixes, trade names, typos, and inconsistent addresses — under a scoring rule that punishes wrong guesses twice as hard as missed matches. A 4-pass candidate blocker and a calibrated gradient-boosted classifier took the leaderboard score from 0.587 to 0.98+.",
      "stack": [
        "Python",
        "Scikit-learn",
        "RapidFuzz",
        "Pandas"
      ],
      "links": [
        [
          "GitHub",
          "https://github.com/MohamedNavith/Amazon-ML-Challenge"
        ]
      ]
    },
    {
      "id": "superr",
      "name": "SupeRR Selector Season 2",
      "category": "Sports analytics",
      "tag": "Rajasthan Royals Hackathon",
      "icon": "ball",
      "description": "Rajasthan Royals Hackathon, Round 1. Identified the most reliable T20 batters and bowlers under pressure from 867 matches (~201k deliveries) of ball-by-ball data (2022–2026); ranked Top-10 lists via a Streamlit dashboard.",
      "stack": [
        "Python",
        "Streamlit"
      ],
      "links": [
        [
          "GitHub",
          "https://github.com/MohamedNavith/Rajasthan-Royals-Hackathon"
        ]
      ]
    },
    {
      "id": "genesis",
      "name": "Genesis'26 Portal & Ideathon Directory",
      "category": "Event platform",
      "tag": "Amrita IIC",
      "icon": "portal",
      "description": "Genesis 2026 (Amrita IIC's internal hackathon + ideathon). Coordinated the event and built the control room: live clock, four-round judge scoring with organiser override, Design-Thinking review sheets, and a public results directory so 928 participants across 232 teams could check Final/Rejected status without asking anyone; verified with a 277-check end-to-end test run before going live.",
      "stack": [
        "JavaScript",
        "Node.js",
        "Supabase",
        "PostgreSQL",
        "GitHub Pages"
      ],
      "links": [
        [
          "Management portal",
          "https://avv-iic.github.io/Genesis-2026/management_portal/"
        ],
        [
          "Team directory",
          "https://avv-iic.github.io/Genesis-2026/directory/"
        ]
      ]
    },
    {
      "id": "gyan",
      "name": "GYAN — Amrita Innovation Repository",
      "category": "Innovation platform",
      "tag": "Amrita IIC Coimbatore",
      "icon": "compass",
      "description": "Innovation repository and insights portal for Amrita Vishwa Vidyapeetham Coimbatore's Institution's Innovation Council (IIC). Maps 225 student and alumni ideas, innovations, and startups from the Yukti Local Database across Technology Readiness Levels (TRL 1–8), themes, schools, and events using an interactive dot galaxy and school-to-theme Sankey stream, alongside campus problem statements (SOLVE), open video learning (GYAN LMS), year-round idea submission, R&D Cell track registration, and the Genesis '26 analytics dashboard.",
      "stack": [
        "JavaScript",
        "D3.js",
        "GSAP",
        "Supabase"
      ],
      "links": [
        [
          "Open GYAN",
          "https://gyan.cb.amrita.edu/"
        ]
      ]
    },
    {
      "id": "iic-website",
      "name": "IIC Amrita Website",
      "category": "Web platform",
      "tag": "IIC 9.0 · Amrita Coimbatore",
      "status": "Under construction",
      "icon": "globe",
      "description": "Official web portal for the Institution's Innovation Council (IIC 9.0) at Amrita Vishwa Vidyapeetham, Coimbatore Campus — currently under construction. The live preview outlines upcoming sections for flagship campus events (Genesis, Anokha, Smart India Hackathon, MSME Hackathon, ATL Sarthi), startups and pre-incubation support, IPR and mentoring guidance, and the IIC 9.0 activity calendar.",
      "stack": [
        "HTML",
        "CSS",
        "SVG"
      ],
      "links": [
        [
          "Preview IIC Amrita",
          "https://iic.cb.amrita.edu/"
        ]
      ]
    },
    {
      "id": "rice",
      "name": "RICE",
      "category": "Research intelligence",
      "tag": "Knowledge graphs",
      "icon": "book",
      "description": "Research Intelligence & Collaboration Engine. Multi-institution platform building one verified knowledge graph per institution for papers, patents and people, with collaborator discovery, Louvain/PageRank analysis, and NAAC/NIRF-ready reports.",
      "stack": [
        "Python",
        "FastAPI",
        "Neo4j/GDS"
      ],
      "links": []
    },
    {
      "id": "stylix",
      "name": "Stylix",
      "category": "Agentic AI",
      "tag": "AI-Powered Wardrobe Assistant",
      "icon": "shirt",
      "description": "AI-Powered Wardrobe Assistant. Agentic wardrobe manager: catalogs clothes via Gemini Vision, plans weekly outfits around calendar and weather, and automates laundry rotation across web, Android and Telegram.",
      "stack": [
        "React",
        "FastAPI",
        "Supabase",
        "Gemini API"
      ],
      "links": [
        [
          "Open Stylix",
          "https://stylix-ai-outfit-suggestor.vercel.app"
        ]
      ]
    },
    {
      "id": "measure-ar",
      "name": "Measure AR",
      "category": "Augmented reality",
      "tag": "Android",
      "icon": "box",
      "description": "Native Android AR measuring app in the style of Apple's Measure: 3-D box and volume scanning, magnetic edge snapping, and gyro level tool; zero internet permission, fully on-device.",
      "stack": [
        "Kotlin",
        "Jetpack Compose",
        "ARCore"
      ],
      "links": []
    },
    {
      "id": "gaussian-crf",
      "name": "A Gaussian CRF for Feed-Forward 3-D Reconstruction",
      "category": "Computer vision",
      "tag": "G-CRF Studio",
      "icon": "cloud",
      "description": "Research project refining VGGT reconstruction, achieving 52% smoother surfaces at a 2.4% relative depth-accuracy cost; built G-CRF Studio, a web app comparing raw and refined point clouds.",
      "stack": [
        "PyTorch",
        "VGGT",
        "DUSt3R"
      ],
      "links": []
    },
    {
      "id": "lora",
      "name": "LoRa-Based Long-Range Wide-Area Sensor Network",
      "category": "Embedded systems",
      "tag": "LoRaWAN",
      "icon": "radio",
      "description": "Designed and evaluated a LoRa sensor network for range, reliability and coverage, demonstrating low-power long-distance IoT communication.",
      "stack": [
        "LoRa",
        "LoRaWAN",
        "Embedded"
      ],
      "links": []
    },
    {
      "id": "canteen",
      "name": "University Canteen Tracking App",
      "category": "Mobile development",
      "tag": "Cross-platform ordering",
      "status": "In progress",
      "icon": "cup",
      "description": "Cross-platform canteen ordering and queue-tracking app to cut on-campus wait times; currently in progress.",
      "stack": [
        "Flutter",
        "Supabase"
      ],
      "links": []
    }
  ],
  "events": [
    {
      "name": "TSM Technova 2026",
      "result": "Grand Finalist",
      "description": "National AI Innovation Challenge",
      "project": "smith-ai"
    },
    {
      "name": "NASA Space Apps Challenge 2026",
      "result": "Global Nominee",
      "description": "Coimbatore Zonal · Top 10% of 22,000+ submissions",
      "project": "field-shift"
    },
    {
      "name": "Smart India Hackathon (SIH) 2026",
      "result": "AICTE problem statements",
      "description": "Anumati Setu & Nidhi Kavach prototypes",
      "project": "sih"
    },
    {
      "name": "Amazon ML Challenge 2026",
      "result": "0.98+ leaderboard score",
      "description": "Business Entity Resolution across US, India & France datasets",
      "project": "amazon"
    },
    {
      "name": "Rajasthan Royals Hackathon",
      "result": "Round 1",
      "description": "SupeRR Selector Season 2",
      "project": "superr"
    },
    {
      "name": "Genesis 2026",
      "result": "Hackathon Coordinator",
      "description": "Built the Genesis'26 Portal & Ideathon Directory",
      "project": "genesis"
    },
    {
      "name": "Nitrostack Agentic AI Hackathon",
      "result": "Participant"
    },
    {
      "name": "Adobe Hackathon",
      "result": "Advanced to second level"
    },
    {
      "name": "Amazon 24-Hour ML Challenge",
      "result": "Participant"
    },
    {
      "name": "Innovation Mela, NASSCOM thinQbator",
      "result": "Top 30 teams",
      "description": "Mentored on societal-impact ideas"
    }
  ],
  "skills": {
    "Languages": [
      "Python",
      "R",
      "C++",
      "JavaScript",
      "TypeScript",
      "Dart",
      "Kotlin"
    ],
    "Data & ML": [
      "Scikit-learn",
      "PyTorch",
      "Neo4j (Cypher)",
      "Pandas",
      "FastAPI"
    ],
    "Platforms & Tools": [
      "Supabase",
      "PostgreSQL",
      "React",
      "Flutter",
      "Git",
      "GitHub Pages"
    ],
    "Analytics": [
      "Microsoft Excel",
      "Power BI",
      "Tableau",
      "Database Management"
    ]
  },
  "team": [
    {
      "name": "Rohith Kumar S. S.",
      "image": "rohith",
      "url": "https://rohith-kumar-ss.github.io/"
    },
    {
      "name": "Nithish Raajan N. K.",
      "image": "nithish",
      "url": "https://www.linkedin.com/in/nithish-raajan-n-k-949a97373/"
    },
    {
      "name": "Mohamed Navith H.",
      "image": "navith",
      "url": "https://www.linkedin.com/in/mohamed-navith-bb20892bb/"
    }
  ]
};
