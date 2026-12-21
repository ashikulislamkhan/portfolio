/**
 * =========================================================================
 * ASHIKUL ISLAM KHAN - PORTFOLIO CONFIGURATION DATA STORE
 * =========================================================================
 * 
 * EDITING GUIDE (GitHub-First):
 * Edit this file directly on GitHub by pressing the pencil icon or '.'!
 * Every segment of the portfolio renders dynamically from this configuration.
 * =========================================================================
 */

const PORTFOLIO_DATA = {
  // -----------------------------------------------------------------------
  // 1. PRIMARY PERSONAL PROFILE
  // -----------------------------------------------------------------------
  profile: {
    fullName: "Ashikul Islam Khan",
    legalName: "Md. Ashikul Islam",
    headline: "Final-Year Economics Undergraduate | Development Economics & Policy Research | Business & Data Analytics | Content & Media | Climate Activist",
    location: "Shahbag, Dhaka, Bangladesh",
    locationUrl: "https://maps.app.goo.gl/mC5X7Nu9E2LEFtUC8",
    email: "inboxashikulislam@gmail.com",
    academicEmail: "s-2022112154@econ.du.ac.bd",
    phone: "+880 1753-932582",
    institution: "Department of Economics, University of Dhaka",
    statusBadge: "Final-Year Economics Undergraduate · Available Full-Time from Jan 2027",
    
    localAvatarFallback: "images/profile.jpg",
    localCoverFallback: "images/cover.jpg",

    googleDriveSync: {
      folderId: "1FuAj4eRImQEsglTggJXU5qlPPM1onbFq",
      folderUrl: "https://drive.google.com/drive/folders/1FuAj4eRImQEsglTggJXU5qlPPM1onbFq?usp=drive_link",
      dpFileName: "dp.png",
      coverFileName: "cover.png",
      // Optional: paste a deployed Google Apps Script Web App URL for direct Google-native JSON listing
      appsScriptUrl: "",
      // Emergency fallback IDs (used only if live folder scanning is unreachable)
      fallbackDpFileId: "1DYxZKf7hYfr3I9fi7aSPmyNVzwmD6u-j",
      fallbackCoverFileId: "1Dk0RN3GHEtjhmo3mSIWDaxehFmhE5TpN"
    },
    
    summary: "Proactive, results-driven Final-Year Economics undergraduate at the University of Dhaka (available full-time from Jan 2027) combining quantitative data analysis (Advanced Excel, SQL, Python, Power BI), empirical policy research, and cross-functional operations leadership. Proven track record directing flagship events for 500+ participants, managing operations for a 200+ member organization, securing 5+ corporate brand sponsorships, publishing energy justice policy research, and producing 80+ high-impact branding and media assets.",
    
    socials: {
      portfolio: "https://ashikulislamkhan.github.io/portfolio/",
      linkedin: "https://www.linkedin.com/in/ashikul-islam-khan/",
      github: "https://github.com/ashikulislamkhan",
      researchgate: "https://www.researchgate.net/profile/Ashikul-Islam-Khan",
      googlescholar: "https://scholar.google.com/citations?hl=en&authuser=3&user=39HR9nwAAAAJ",
      orcid: "https://orcid.org/0009-0001-2470-6484",
      calendly: "http://cal.com/ashikul-islam-khan",
      resumeDrive: "https://drive.google.com/drive/folders/1A0wxWFheME4iqwdDmXPXaLomrhGNUptt?usp=drive_link"
    },

    quickStats: [
      { label: "University", val: "University of Dhaka", link: "https://www.du.ac.bd/", title: "Visit University of Dhaka Website" },
      { label: "Program", val: "BSS Economics (Final Year)", link: "https://www.linkedin.com/in/ashikul-islam-khan/", title: "View LinkedIn Profile" },
      { label: "Research Manuscripts", val: "3 Papers", link: "https://www.researchgate.net/profile/Ashikul-Islam-Khan", title: "View ResearchGate Profile" },
      { label: "English Proficiency", val: "EF Set 75/100", subval: "C2 Proficient", link: "https://cert.efset.org/Z1zq7f", title: "View Verified EF SET Certificate" }
    ]
  },

  // -----------------------------------------------------------------------
  // 2. CORE COMPETENCIES (ATS-Optimized Categorization)
  // -----------------------------------------------------------------------
  competencies: [
    {
      category: "Business & Data Analytics",
      icon: "cpu",
      skills: [
        "Data Analysis",
        "Microsoft Excel (Advanced)",
        "SQL",
        "Power BI",
        "Python",
        "Business Research",
        "Econometrics",
        "Data Visualization",
        "Problem Solving"
      ]
    },
    {
      category: "Economics & Policy Research",
      icon: "trending-up",
      skills: [
        "Development Economics",
        "Policy Research",
        "Policy Evaluation",
        "Monetary Economics",
        "Literature Reviews",
        "Academic Writing",
        "Energy & Climate Policy"
      ]
    },
    {
      category: "Operations & Leadership",
      icon: "award",
      skills: [
        "Cross-Functional Leadership",
        "Business Operations",
        "Project Coordination",
        "Stakeholder Management",
        "Corporate Sponsorships",
        "Communication",
        "Time Management",
        "Adaptability"
      ]
    },
    {
      category: "Technical, Content & Media",
      icon: "film",
      skills: [
        "Microsoft Office Suite (PowerPoint, Word, Outlook)",
        "Google Workspace",
        "Graphic Design",
        "Canva",
        "Video Editing",
        "Cinematography",
        "Brand Identity & Visual Storytelling"
      ]
    }
  ],

  // -----------------------------------------------------------------------
  // 3. PROFESSIONAL EXPERIENCE (Workplaces & Policy Appointments)
  // -----------------------------------------------------------------------
  workExperience: [
    {
      id: "iisppr-intern",
      role: "Research Intern",
      organization: "International Institute of SDGs & Public Policy Research (IISPPR)",
      location: "India (Remote)",
      period: "Sep 2026 – Oct 2026",
      type: "Policy Research & Data Evaluation",
      responsibilities: [
        "Conducted structured literature reviews across 45+ academic and policy sources on Sustainable Development Goals (SDGs).",
        "Analyzed 12 qualitative and quantitative datasets to support empirical policy evaluation.",
        "Authored 15+ policy briefs and research reports supporting ongoing international development projects."
      ]
    },
    {
      id: "cab-parliamentarian",
      role: "Youth Parliamentarian",
      organization: "Consumers Association of Bangladesh (CAB)",
      location: "Dhaka, Bangladesh",
      period: "Nov 2025 – Present",
      type: "Policy Research & Stakeholder Advocacy",
      achievements: [
        "Authored and published 1 conference paper on Energy Justice and Consumer Rights in the CAB Youth Parliament 2025 Handbook."
      ],
      responsibilities: [
        "Delivered policy presentations to national policymakers and industry stakeholders, strengthening executive communication and stakeholder management.",
        "Authored and published 1 conference paper on Energy Justice and Consumer Rights in the CAB Youth Parliament 2025 Handbook, contributing to evidence-based policy discourse.",
        "Collaborated with Youth Parliament delegates to conduct policy research and draft actionable recommendations on energy justice, consumer rights, and sustainable energy governance."
      ]
    },
    {
      id: "ppsrf-designer",
      role: "Graphic Designer",
      organization: "Political and Policy Science Research Foundation (PPSRF)",
      location: "Dhaka, Bangladesh",
      period: "May 2025 – Present",
      type: "Brand Identity & Communications",
      achievements: [
        "Designed 30+ official branding assets for the 1st Political Science Conference and World Democracy Congress."
      ],
      responsibilities: [
        "Designed 30+ branding and promotional assets for the 1st Political Science Conference and the World Democracy Congress, strengthening PPSRF's institutional visual identity.",
        "Produced 50+ digital and print communication materials for national academic and policy summits, ensuring cross-platform brand consistency.",
        "Collaborated with 3+ organizing committees to deliver high-impact visual designs that expanded event promotion and participant engagement."
      ]
    }
  ],

  // -----------------------------------------------------------------------
  // 4. LEADERSHIP & OPERATIONS EXPERIENCE
  // -----------------------------------------------------------------------
  leadershipExperience: [
    {
      id: "ecc-vp",
      role: "Vice President (Administration)",
      organization: "Economics Cultural Club, University of Dhaka",
      location: "Dhaka, Bangladesh",
      period: "Oct 2026 – Present",
      tagline: "Operations, Talent Acquisition & Corporate Partnerships",
      responsibilities: [
        "Led talent selection for 100+ applicants across 2 ECC Talent Hunts and directed 2 flagship events attended by 500+ participants, coordinating 30+ volunteers and cross-functional organizing committees.",
        "Owned end-to-end administrative operations for a 200+ member organization, resolving operational bottlenecks across 3+ cross-functional committees.",
        "Pitched and secured corporate sponsorship partnerships with 5+ brands, managing external client communication, deliverables, and post-event reporting.",
        "Directed, filmed, and produced 4 promotional media campaigns for ECC flagship events (direction, cinematography, acting, content creation, and post-production) to strengthen event branding and audience engagement."
      ]
    },
    {
      id: "esc-member",
      role: "Associate Member",
      organization: "Economics Study Center, University of Dhaka",
      location: "Dhaka, Bangladesh",
      period: "Sep 2025 – Oct 2026",
      responsibilities: [
        "Coordinated logistics and operations for the 6th and 7th Bangladesh Economics Summits, supporting smooth execution of flagship national academic events.",
        "Directed, filmed, and edited the official promotional video for the 6th Bangladesh Economics Summit, enhancing event branding and digital outreach.",
        "Produced the promotional campaign for the BES 2025 EconQuest Economics Olympiad, leading cinematography and post-production to drive audience engagement."
      ]
    },
    {
      id: "eca-associate",
      role: "Associate (Organizing)",
      organization: "Economics Career Alliance, University of Dhaka",
      location: "Dhaka, Bangladesh",
      period: "Sep 2025 – Oct 2026",
      responsibilities: [
        "Coordinated logistics for 3 flagship career events attended by 500+ participants, ensuring reliable execution through structured stakeholder coordination.",
        "Collaborated with 20+ volunteers and organizing members to deliver career development and student engagement initiatives.",
        "Directed and filmed the ECA Orientation Promo 2025, increasing digital outreach and strengthening ECA's campus brand visibility."
      ]
    }
  ],

  // -----------------------------------------------------------------------
  // 5. RESEARCH WORKS & MANUSCRIPTS
  // -----------------------------------------------------------------------
  researchWorks: [
    {
      id: "inflation-targeting-2026",
      title: "Should Bangladesh Bank's Policy Move Towards Inflation Targeting?",
      genre: "Monetary Economics Paper (Jan 2026)",
      institution: "Department of Economics, University of Dhaka",
      location: "Dhaka, Bangladesh",
      status: "Unpublished Working Paper",
      description: "Analyzed 27 years of Bangladesh Bank macroeconomic data to evaluate the feasibility of inflation targeting using exchange rate pass-through econometric analysis.",
      link: "https://www.researchgate.net/publication/414671158_Should_Bangladesh_Bank's_policy_move_towards_inflation_targeting_Should_Bangladesh_Bank's_policy_move_towards_inflation_targeting_Prepared_by_-_The_Rational_Minds",
      bibtex: `@article{khan2026inflation,
  title={Should Bangladesh Bank's Policy Move Towards Inflation Targeting?},
  author={Khan, Ashikul Islam},
  journal={Department of Economics, University of Dhaka Working Papers},
  year={2026},
  month={January},
  address={Dhaka, Bangladesh}
}`
    },
    {
      id: "cuban-development-puzzle-2025",
      title: "The Cuban Development Puzzle: Resilience, Human Capital, and the Dilemma of Reform",
      genre: "Development Economics Paper (Dec 2025)",
      institution: "Department of Economics, University of Dhaka",
      location: "Dhaka, Bangladesh",
      status: "Unpublished Working Paper",
      description: "Examined Cuba's development model by analyzing the relationship between human development, economic performance, institutional reforms, resilience, human capital, and sustainable development policy challenges.",
      link: "https://www.researchgate.net/publication/414824231_The_Cuban_Development_Puzzle",
      bibtex: `@article{khan2025cuba,
  title={The Cuban Development Puzzle: Resilience, Human Capital, and the Dilemma of Reform},
  author={Khan, Ashikul Islam},
  journal={Department of Economics, University of Dhaka Working Papers},
  year={2025},
  month={December},
  address={Dhaka, Bangladesh}
}`
    },
    {
      id: "energy-justice-2025",
      title: "Energy Justice in Protecting Energy Rights",
      genre: "Conference Paper (Nov 2025)",
      institution: "CAB Youth Parliament 2025",
      location: "Dhaka, Bangladesh",
      status: "Published · CAB Youth Parliament 2025 Handbook",
      description: "Examined energy justice, consumer rights, renewable energy governance, and climate justice in Bangladesh.",
      link: "https://www.researchgate.net/publication/415124221_Energy_Justice_in_Protecting_Energy_Rights",
      bibtex: `@inproceedings{khan2025energyjustice,
  title={Energy Justice in Protecting Energy Rights},
  author={Khan, Ashikul Islam},
  booktitle={Consumers Association of Bangladesh (CAB) Youth Parliament 2025 Handbook},
  year={2025},
  month={November},
  address={Dhaka, Bangladesh}
}`
    }
  ],

  // -----------------------------------------------------------------------
  // 6. APPLICATIONS BUILT (Software / Code Projects)
  // -----------------------------------------------------------------------
  projects: [
    {
      name: "KonVert",
      period: "Oct 2026",
      tagline: "100% Client-Side Offline File Converter",
      description: "Engineered a 100% client-side offline file converter using WebAssembly and JavaScript, enabling secure, privacy-first document and media conversion without server processing.",
      stack: ["WebAssembly", "JavaScript", "HTML5 API"],
      liveUrl: "https://ashikulislamkhan.github.io/Konvert/",
      githubUrl: "https://github.com/ashikulislamkhan"
    },
    {
      name: "FrameFuse",
      period: "Sep 2026",
      tagline: "Offline Social Media Frame Applicator",
      description: "Built an offline profile frame application using HTML5 Canvas and JavaScript, enabling high-performance client-side image processing for campaign, graduation, and event overlays.",
      stack: ["HTML5 Canvas", "JavaScript", "Image Processing"],
      liveUrl: "https://ashikulislamkhan.github.io/framefuse/",
      githubUrl: "https://github.com/ashikulislamkhan"
    },
    {
      name: "AirShare",
      period: "Jan 2026",
      tagline: "Cloud File Sharing Platform",
      description: "Developed a full-stack cloud file-sharing platform with secure authentication, chunked file uploads, and real-time file management, enabling scalable cross-device file sharing.",
      stack: ["JavaScript", "Cloud Storage", "Real-Time Sync"],
      liveUrl: "https://ashikulislamkhan.github.io/airshare/",
      githubUrl: "https://github.com/ashikulislamkhan"
    },
    {
      name: "A2Y",
      period: "2025",
      tagline: "Anonymous Web-Based Texting App",
      description: "Built a minimalist anonymous communication web application focused on instant, privacy-conscious ephemeral messaging.",
      stack: ["WebSockets", "JavaScript", "Responsive UI"],
      liveUrl: "https://anonymous2you.github.io/anonymous2you/",
      githubUrl: "https://github.com/ashikulislamkhan"
    }
  ],

  // -----------------------------------------------------------------------
  // 7. CREATIVE & MEDIA WORKS (Branding, Graphic Design & Video Campaigns)
  // -----------------------------------------------------------------------
  creativeWorks: [
    {
      type: "design",
      title: "1st Political Science Conference organized by PPSRF",
      category: "Graphics Design and Branding",
      role: "Lead Graphic Designer",
      year: "2025",
      description: "Designed 30+ conference branding and promotional assets alongside 50+ print and digital communication materials, banner graphics, and press collateral.",
      link: "https://drive.google.com/drive/u/3/folders/1t1Lb46hnu_ZShuSxa8_DAmGXiSoyJPg0"
    },
    {
      type: "design",
      title: "World Democracy Congress organized by PPSRF",
      category: "Graphics Design and Branding",
      role: "Lead Graphic Designer",
      year: "2025",
      description: "Directed end-to-end conference visual identity, branding collateral, digital campaign templates, and print-ready production materials.",
      link: "https://drive.google.com/drive/u/3/folders/1t1Lb46hnu_ZShuSxa8_DAmGXiSoyJPg0"
    },
    {
      type: "video",
      title: "ECC Freshers’ Breeze 2025 Promo",
      category: "Video Production",
      role: "Direction, Script & Video Production",
      year: "2025",
      description: "Direction, scriptwriting, and complete video production for the Economics Cultural Club flagship Freshers' Breeze celebration.",
      link: "https://youtu.be/gwYpUs_u058?si=nmTo3FQDXZlKoYbz"
    },
    {
      type: "video",
      title: "6th Bangladesh Economics Summit (BES 2025) EconQuest Economics Olympiad Promo",
      category: "Video Production",
      role: "Scripting, Acting & Full Edit",
      year: "2025",
      description: "Conceptualization, acting, scriptwriting, and post-production for the national EconQuest Economics Olympiad promo video.",
      link: "https://youtu.be/R9BU7k6T4Z0?si=aj8ZzO_DnPTXthxL"
    },
    {
      type: "video",
      title: "6th Bangladesh Economics Summit (BES 2025) Official Promo",
      category: "Video Production",
      role: "Cinematography & Editing",
      year: "2025",
      description: "Cinematography and video editing for the Economics Study Center's marquee academic conference promo.",
      link: "https://youtu.be/ffnw9URoQSo?si=LckPwyu-t2NfHotH"
    },
    {
      type: "video",
      title: "ECC Satyajit Ray Birthday Tribute Reel 2026",
      category: "Visual Storytelling",
      role: "Visual Storytelling & Editing",
      year: "2026",
      description: "Creative visual tribute and editorial reel celebrating the legacy of maestro Satyajit Ray.",
      link: "https://www.youtube.com/shorts/bV4knxbPAIw"
    },
    {
      type: "video",
      title: "ECC Nobohorshe Noboborshe 1432 Promo",
      category: "Motion Design",
      role: "Motion Design & Video Production",
      year: "2025",
      description: "Motion design, cultural typography, and video production for Pohela Boishakh celebrations.",
      link: "https://youtu.be/nx6KFFn9GWc?si=TwZhMZe4HVvlxqmy"
    },
    {
      type: "video",
      title: "ECC Freshers’ Breeze 2024 Promo",
      category: "Video Production",
      role: "Cinematography & Editing",
      year: "2024",
      description: "Visual editing and promotional campaign reel for the Economics Cultural Club 2024 fresher reception.",
      link: "https://youtu.be/NkWdXJUUpto?si=i2H-PAfeTbu9e0hM"
    },
    {
      type: "video",
      title: "ECA Orientation Promo 2025",
      category: "Video Production",
      role: "Video Production & Direction",
      year: "2025",
      description: "Official orientation promotional reel for the Economics Career Alliance, University of Dhaka.",
      link: "https://youtu.be/UmKYPnaFNNc?si=rBbYsR0lOpNRkeKv"
    }
  ],

  // -----------------------------------------------------------------------
  // 8. EDUCATIONAL QUALIFICATIONS
  // -----------------------------------------------------------------------
  education: [
    {
      degree: "Bachelor of Social Science (BSS) in Economics",
      institution: "University of Dhaka",
      timeline: "Final Year — Available Full-Time from Jan 2027",
      location: "Dhaka, Bangladesh"
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Amrita Lal Dey College, Barishal",
      timeline: "GPA: 5.00 / 5.00",
      location: "Barishal, Bangladesh"
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "Kaunia Govt. Secondary School, Barishal",
      timeline: "GPA: 5.00 / 5.00",
      location: "Barishal, Bangladesh"
    }
  ],

  // -----------------------------------------------------------------------
  // 9. TRAINING & CERTIFICATIONS (Verified Credential Links)
  // -----------------------------------------------------------------------
  certifications: [
    {
      title: "Ace the Aptitude Test",
      issuer: "Grameenphone Academy",
      year: "2026",
      link: "https://www.grameenphone.academy/cert/2d8a5c570efd"
    },
    {
      title: "Build ATS-Winning CV",
      issuer: "Grameenphone Academy",
      year: "2026",
      link: "https://www.grameenphone.academy/cert/bf1a83aa8af1"
    },
    {
      title: "Student in Energy Security and Just Energy Transition Workshop",
      issuer: "Consumers Association of Bangladesh (CAB)",
      year: "2026",
      link: "https://drive.google.com/file/d/1WhxzsIf03oREfD_sdmOzn6oVpmzkIniW/view?usp=drive_link"
    },
    {
      title: "Climate and Environmental Policy 101",
      issuer: "ASEAN Youth Organization",
      year: "2026",
      link: "https://aseanyouth.net/ayoacademy/certificates/ef0fd42750748c0e"
    },
    {
      title: "Air Diary Challenge",
      issuer: "Youth4Nature Fellowship Program",
      year: "2026",
      link: "https://www.linkedin.com/in/ashikul-islam-khan/details/certifications/"
    }
  ],

  // -----------------------------------------------------------------------
  // 10. VOLUNTEERING EXPERIENCE
  // -----------------------------------------------------------------------
  volunteering: [
    {
      role: "Campus Ambassador (University of Dhaka)",
      organization: "Bangladesh Economics Olympiad",
      period: "Dec 2026 – Jan 2027",
      link: "https://www.linkedin.com/in/ashikul-islam-khan/details/volunteering-experiences/",
      bullets: [
        "Drove 50+ verified student registrations at the University of Dhaka through targeted campus outreach, peer engagement, and referral-based tracking.",
        "Designed and executed digital promotional campaigns to raise awareness, communicate competition details, and maximize participation across student networks."
      ]
    },
    {
      role: "Volunteer (Public Relations)",
      organization: "South Asian Network on Economic Modelling (SANEM)",
      period: "Feb 2025",
      link: "https://www.linkedin.com/in/ashikul-islam-khan/details/volunteering-experiences/",
      bullets: [
        "Supported public relations and participant engagement for the 8th SANEM Annual Economists' Conference (SAEC) 2025.",
        "Assisted in communication and coordination to ensure smooth conference operations."
      ]
    },
    {
      role: "Volunteer (Logistics and Room Management)",
      organization: "Economics Study Center, University of Dhaka",
      period: "Feb 2025, Apr 2026",
      link: "https://www.linkedin.com/in/ashikul-islam-khan/details/volunteering-experiences/",
      bullets: [
        "Provided logistics and room management support for the 6th and 7th Bangladesh Economics Summit (BES) 2025 & 2026.",
        "Assisted in coordinating event operations and participant management."
      ]
    }
  ],

  // -----------------------------------------------------------------------
  // 11. LANGUAGES
  // -----------------------------------------------------------------------
  languages: [
    { name: "Bangla", proficiency: "Native" },
    { name: "English", proficiency: "C2 Proficient · EF Set 75/100", link: "https://cert.efset.org/Z1zq7f" }
  ]
};

if (typeof window !== "undefined") {
  window.PORTFOLIO_DATA = PORTFOLIO_DATA;
}
