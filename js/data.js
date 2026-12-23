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
      "impact": "NASA Space Apps Global Nominee, top 10%, for a crop-rotation explorer using 30 years of data.",
      "category": "Geospatial data",
      "tag": "NASA Global Nominee",
      "bannerTag": "NASA Space Apps 2026 · Global Nominee · Top 10%",
      "featuredImage": "assets/img/fields.webp",
      "icon": "sprout",
      "description": "Rotation Scenario Explorer — NASA Space Apps Challenge 2026, Coimbatore Zonal. Global Nominee 2026, NASA International Space Apps Challenge; Top 10% among 2,128 nominees out of 22,000+ submissions. Decision-support tool comparing a farmer's current crop rotation against alternatives using 30 years of NASA weather, satellite greenness, soil and water data across 3 pilot regions in the USA and India; fully static site, 49 automated tests. Built with guidance from Ramaguru Radhakrishnan.",
      "stack": [
        "Python",
        "TypeScript/React",
        "MapLibre",
        "FAO-56"
      ],
      "builtBy": "Built by Rohith Kumar S. S., Nithish Raajan N. K. and Mohamed Navith H.",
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
      "impact": "Traces funds from suspect wallets and documents the evidence in a forensic report.",
      "category": "Blockchain forensics",
      "tag": "Investigation workflow",
      "icon": "network",
      "description": "Blockchain forensics platform continuing the Crypto Forensics Framework demonstrated at Anokha'26. Traces funds from a suspect wallet and documents the evidence behind risk scores and service-provider attribution; the investigation workflow starts with a wallet, traces linked transactions, and assembles findings into a forensic report.",
      "stack": [
        "Python",
        "Neo4j",
        "Transaction graphs"
      ],
      "builtBy": "Built by Rohith Kumar S. S., Nithish Raajan N. K. and Mohamed Navith H.",
      "links": []
    },
    {
      "id": "wallet-explorer",
      "name": "Crypto Forensics",
      "impact": "Earned special recognition at Anokha 2026 for graph-based Bitcoin investigations.",
      "category": "Graph analytics",
      "tag": "Following illicit money through the Bitcoin graph",
      "icon": "wallet",
      "description": "An open-source framework that turns Bitcoin transactions into a graph and follows the money. We showed it at the Anokha 2026 tech fair, where it earned special recognition from industry leaders.",
      "highlights": [
        "Sender-to-receiver graph of early Bitcoin transactions in Neo4j",
        "Mark a wallet as illicit and watch the risk spread to linked addresses",
        "Classifier and risk analyser on top"
      ],
      "stack": [
        "Python",
        "Neo4j",
        "Machine Learning"
      ],
      "builtBy": "Built by Rohith Kumar S. S., Nithish Raajan N. K. and Mohamed Navith H.",
      "links": []
    },
    {
      "id": "smith-ai",
      "name": "Smith AI",
      "impact": "Reached the TSM Technova 2026 Grand Finale with two auditable AI products.",
      "category": "Agentic AI",
      "tag": "Grand Finale, TSM Technova 2026",
      "icon": "layers",
      "description": "Our team's company pitch for TSM Technova 2026, a national AI innovation challenge. One idea behind two products: AI output you can audit. PaperSmith writes research from the author's own material; ModelSmith turns a sentence into a security-scanned image model. We took it to the Grand Finale.",
      "highlights": [
        "Grand Finale, TSM Technova 2026",
        "Two products sharing one trust engine",
        "Every sentence and every model decision can be traced"
      ],
      "stack": [
        "Python",
        "FastAPI",
        "React",
        "PyTorch",
        "CLIP",
        "Groq"
      ],
      "builtBy": "Built by Rohith Kumar S. S., Nithish Raajan N. K. and Mohamed Navith H.",
      "links": [
        [
          "Open PaperSmith",
          "https://rohith-kumar-ss.github.io/papersmith/"
        ]
      ]
    },
    {
      "id": "papersmith",
      "name": "PaperSmith AI",
      "impact": "Drafts research papers and traces every claim back to the author's own sources.",
      "category": "Agentic AI",
      "tag": "Writes your paper from your own material, and never invents",
      "icon": "file",
      "description": "A chat workspace with a live paper beside it. Drop in slides, PDFs, spreadsheets and notes; PaperSmith pulls out the claims, asks for what is missing, and writes the pages. Every sentence carries a receipt pointing at the file or answer it came from.",
      "highlights": [
        "A verifier rejects any sentence it cannot trace to a source",
        "Asks a question instead of making up a number",
        "Exports LaTeX and Word",
        "Research community: 71,000+ Indian institutions, mentors, co-authoring and peer review"
      ],
      "stack": [
        "FastAPI",
        "React",
        "Groq",
        "DeBERTa NLI",
        "Supabase",
        "Neo4j"
      ],
      "builtBy": "Built by Rohith Kumar S. S., Nithish Raajan N. K. and Mohamed Navith H.",
      "links": [
        [
          "Open PaperSmith",
          "https://rohith-kumar-ss.github.io/papersmith/"
        ]
      ]
    },
    {
      "id": "modelsmith",
      "name": "ModelSmith",
      "impact": "Turns a sentence into a security-scanned image classifier using six agents.",
      "category": "Agents",
      "tag": "Six agents forge an image classifier from one sentence",
      "icon": "cpu",
      "description": "Type what you want to recognise and six agents take it from there: a Planner, a Scout that gathers photos from 17 open libraries, a Curator, a Trainer, a Diagnostician and a Sentinel that scans the finished model before you get it.",
      "highlights": [
        "Sentence to working model, no dataset needed",
        "Optional example photos or your own dataset",
        "Separate Inference Engine to test it on your pictures"
      ],
      "stack": [
        "Python",
        "FastAPI",
        "PyTorch",
        "CLIP",
        "React"
      ],
      "builtBy": "Built by Rohith Kumar S. S., Nithish Raajan N. K. and Mohamed Navith H.",
      "links": []
    },
    {
      "id": "sih",
      "name": "Anumati Setu & Nidhi Kavach",
      "impact": "Prototyped AICTE approval tracking and audit-ready deposit management for SIH 2026.",
      "category": "Digital governance",
      "tag": "Smart India Hackathon",
      "icon": "building",
      "description": "Smart India Hackathon (SIH) 2026, SIH26262 & SIH26265 (AICTE). Two prototypes: automated AICTE approval-workflow tracking with escalation ladders, and a security-deposit/FDR management portal with signed verification and hash-chained audit trails; bilingual, role-based access.",
      "stack": [
        "FastAPI",
        "SQLAlchemy",
        "Ed25519"
      ],
      "builtBy": "Built by Rohith Kumar S. S., Nithish Raajan N. K. and Mohamed Navith H.",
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
      "impact": "Raised the business-matching leaderboard score from 0.587 to 0.98+.",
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
      "builtBy": "Built by Rohith Kumar S. S., Nithish Raajan N. K. and Mohamed Navith H.",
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
      "impact": "Ranked T20 performers under pressure using ball-by-ball data from 867 matches.",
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
      "name": "Genesis'26 Portal",
      "impact": "Ran live scoring, reviews and assessments for a hackathon and an ideathon.",
      "category": "Event platform",
      "tag": "The control room for a 20-hour Hackathon and a 24-hour Ideathon",
      "icon": "portal",
      "description": "Teams, judges and organisers all worked in one portal during the event. It ran the clock, the reviews and the ideas, live on GitHub Pages with Supabase behind it.",
      "highlights": [
        "Judge scoring across four reviews, averaged, with organiser override",
        "Design Thinking sheets for the 4-5-3 method",
        "Timed assessments that lock themselves",
        "A 3-2-1 inauguration stage to start the clock",
        "277-check end-to-end test run before going live"
      ],
      "stack": [
        "JavaScript",
        "Node.js",
        "Supabase",
        "PostgreSQL",
        "GitHub Pages"
      ],
      "builtBy": "Built by Rohith Kumar S. S., Nithish Raajan N. K. and Mohamed Navith H.",
      "links": [
        [
          "Open the portal",
          "https://avv-iic.github.io/Genesis-2026/management_portal/"
        ]
      ]
    },
    {
      "id": "ideathon-directory",
      "name": "Ideathon Directory",
      "impact": "Gave 928 participants a self-service way to check results for 232 teams.",
      "category": "Event platform",
      "tag": "Find any of 232 teams in a second",
      "icon": "users",
      "description": "A public directory of every Genesis Ideathon team, with live Final and Rejected status, so 928 participants could check their result without asking anyone.",
      "highlights": [
        "Search by team, member or roll number",
        "Final / Rejected filters that follow the search",
        "Read-only data straight from Supabase"
      ],
      "stack": [
        "HTML",
        "CSS",
        "JavaScript",
        "Supabase"
      ],
      "builtBy": "Built by Rohith Kumar S. S., Nithish Raajan N. K. and Mohamed Navith H.",
      "links": [
        [
          "Browse the teams",
          "https://avv-iic.github.io/Genesis-2026/directory/"
        ]
      ]
    },
    {
      "id": "gyan",
      "name": "GYAN — Amrita Innovation Repository",
      "impact": "Mapped 225 Amrita ideas, innovations and startups across readiness levels and themes.",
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
      "builtBy": "Built by Rohith Kumar S. S., Nithish Raajan N. K. and Mohamed Navith H.",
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
      "impact": "Developing Amrita IIC's official hub for campus innovation events and support.",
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
      "builtBy": "Built by Rohith Kumar S. S., Nithish Raajan N. K. and Mohamed Navith H.",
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
      "impact": "Connects papers, patents and people to surface research collaborators across institutions.",
      "category": "Research intelligence",
      "tag": "Knowledge graphs",
      "icon": "book",
      "description": "Research Intelligence & Collaboration Engine. Multi-institution platform building one verified knowledge graph per institution for papers, patents and people, with collaborator discovery, Louvain/PageRank analysis, and NAAC/NIRF-ready reports.",
      "stack": [
        "Python",
        "FastAPI",
        "Neo4j/GDS"
      ],
      "builtBy": "Built by Rohith Kumar S. S., Nithish Raajan N. K. and Mohamed Navith H.",
      "links": []
    },
    {
      "id": "stylix",
      "name": "Stylix",
      "impact": "Plans outfits and laundry around a user's wardrobe, calendar and weather.",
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
      "impact": "Measures box dimensions and volume on Android entirely on-device.",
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
      "name": "Accuracy or Appearance? — Gaussian CRF",
      "impact": "Produced 52% smoother surfaces on 13 scenes at a 2.4% relative depth-accuracy cost.",
      "category": "Computer vision",
      "tag": "A Gaussian CRF for refining feed-forward 3-D reconstruction",
      "icon": "cloud",
      "description": "Models like VGGT turn a handful of photos into depth and 3-D points in one pass. We asked when a Gaussian CRF actually helps, and found it depends on what you need: looks or measurements.",
      "highlights": [
        "Depth-aware kernel: 52% smoother surfaces on all 13 ETH3D test scenes",
        "Costs only 2.4% relative depth accuracy",
        "Fusing overlapping views cut VGGT depth error by about 14%",
        "G-CRF Studio: a web app to compare raw and refined point clouds"
      ],
      "stack": [
        "PyTorch",
        "VGGT",
        "DUSt3R",
        "NumPy",
        "FastAPI",
        "WebGL"
      ],
      "builtBy": "Built by Rohith Kumar S. S., Nithish Raajan N. K. and Mohamed Navith H.",
      "links": []
    },
    {
      "id": "lora",
      "name": "LoRa Sensor Network",
      "impact": "Built a university-recognized sensor network with long-range, low-power radio links.",
      "category": "Networks",
      "tag": "Long-range, low-power sensors talking across campus",
      "icon": "radio",
      "description": "A wide-area sensor network built on LoRa radio, designed and completed as a networking project. It earned strong recognition at the university.",
      "highlights": [
        "Long-range, low-power radio links",
        "Sensor nodes reporting to a gateway"
      ],
      "stack": [
        "LoRa",
        "LoRaWAN",
        "Embedded"
      ],
      "builtBy": "Built by Rohith Kumar S. S., Nithish Raajan N. K. and Mohamed Navith H.",
      "links": []
    },
    {
      "id": "canteen",
      "name": "Canteen Tracker",
      "impact": "Building a cross-platform app for ordering ahead and following canteen orders live.",
      "category": "Mobile",
      "tag": "Order ahead, skip the queue",
      "status": "In progress",
      "icon": "cup",
      "description": "A cross-platform app for the university canteen that streamlines ordering and cuts the wait. In progress.",
      "highlights": [
        "Live order tracking",
        "Cross-platform from one codebase"
      ],
      "stack": [
        "Flutter",
        "Supabase"
      ],
      "builtBy": "Built by Rohith Kumar S. S., Nithish Raajan N. K. and Mohamed Navith H.",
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
