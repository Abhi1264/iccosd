/**
 * Single source of truth for all editable site content.
 *
 * Editing guide:
 * - Each top-level key maps to a page/section.
 * - Keep URLs/internal links as absolute paths (e.g. "/about").
 * - Long rich text is kept as template strings.
 */
export const paperSubmissionClosesDate = "~~15 July 2026~~ 22 July 2026";
export const acceptanceNotificationDate =
  "~~30 September 2026~~ 9 October 2026";
export const cameraReadyManuscriptDate = "~~15 October 2026~~ 15 November 2026";
export const registrationDeadlineDate = "~~01 November 2026~~ 8 November 2026";

const registrationPortalUrl =
  "https://cmt3.research.microsoft.com/ICCoSD2026/Submission/Index";

export const siteConfig = {
  // Home page
  home: {
    title: "International Conference on Communication and Smart Devices 2026",
    description:
      "Premier international conference. December 17-18, 2026 at BIT Mesra, India.",
    heroTitle: "ICCoSD-2026",
    heroSubtitle: "International Conference on Communication and Smart Devices",
    heroTagline: "From Silicon to Intelligence",
    heroDate: "17th - 18th December, 2026\n(Hybrid Mode)",
    organizedBy:
      "Department of Electronics and Communication Engineering\nBirla Institute of Technology, Mesra, Ranchi",
    heroCTA: "Programme Schedule",
    heroCTALink: "/programme-schedule",
    heroImageUrl: "/hero-conference.png",
    heroImageUrlMobile: "/hero-conference-mobile.png",
    institution:
      "Birla Institute of Technology Mesra (Deemed to be university)",
    theme: "From Silicon to Intelligence",
    aboutTitle: "About the Conference",
    aboutLead:
      "The International Conference on Communication and Smart Devices (ICCoSD-26) is organized by the Department of Electronics and Communication Engineering at Birla Institute of Technology Mesra.",
    aboutBody:
      "This premier conference brings together researchers, academics, and industry professionals to discuss the latest research and development related to communication systems and smart device technologies.",
    themeSectionTitle: "Conference Theme",
    themeHeadline:
      '"2026 International Conference on Communication and Smart Devices"',
    themeDescription:
      "This year's theme 'From Silicon to Intelligence' explores the journey from semiconductor fundamentals to smart device applications, bridging core technologies with real-world innovations in communication systems.",
    highlights: [
      {
        stat: "5+",
        label: "Expert Speakers",
        description: "Renowned researchers and industry leaders",
      },
      {
        stat: "200+",
        label: "Expected Attendees",
        description: "From academia and industry worldwide",
      },
      {
        stat: "4",
        label: "Research Tracks",
        description: "Coverage of cutting-edge technologies",
      },
    ],
    homeDates: [
      { label: "Conference Date", date: "17th - 18th December, 2026" },
      { label: "Paper Submission Opens", date: "12 March 2026" },
      { label: "Paper Submission Closes", date: paperSubmissionClosesDate },
      { label: "Acceptance Notification", date: acceptanceNotificationDate },
      { label: "Camera-Ready Manuscript", date: cameraReadyManuscriptDate },
      {
        label: "Registration Deadline",
        date: registrationDeadlineDate,
        href: "/registration#registration-process",
      },
    ],
    homeCtas: [
      {
        title: "Submit a Paper",
        description: "Showcase your research to the global community",
        cta: "View Guidelines",
        link: "/call-for-papers",
        icon: "FileText",
      },
      {
        title: "Register Now",
        description: "Secure your spot at the conference at the earliest",
        cta: "Register",
        link: "/registration",
        icon: "ClipboardList",
      },
      {
        title: "Meet the Speakers",
        description: "Learn about our distinguished keynote speakers",
        cta: "View Speakers",
        link: "/keynote-speakers",
        icon: "Users",
      },
    ],
    homeOrganizers: [
      {
        name: "Department of Electronics & Communication Engineering",
        tagline: "BIT Mesra, Ranchi, India",
        imageUrl: "/bit-mesra.png",
      },
      {
        name: "IEEE",
        tagline: "Technical Co-sponsorship",
        imageUrl: "/ieee.avif",
      },
    ],
  },
  // About page
  about: {
    title: "About ICCoSD-26 & BIT Mesra",
    description:
      "Learn about the International Conference on Communication and Smart Devices and Birla Institute of Technology Mesra",
    heroTitle: "About Us",
    heroSubtitle: "ICCoSD-26 & Birla Institute of Technology Mesra",
    heroImage: "/hero-conference.png",
    heroImageUrlMobile: "/hero-conference-mobile.png",
    aboutBitMesraTitle: "About BIT Mesra",
    aboutBitMesraImageCaption: "The Main Building of BIT Mesra",
    aboutBitMesraBody: `BIT Mesra is a "Deemed to be University" under Sec. 3 of the U.G.C. Act 1956. Established in 1955 by visionary industrialist Mr. B.M. Birla, the institute has been at the forefront of technical education in India with a rich heritage of academic excellence.

The institute emphasizes innovation, entrepreneurship, and a culture of excellence. BIT Mesra holds the credit of being the first in the country to establish a department dedicated to Space Engineering & Rocketry in 1964. It pioneered the Science & Technology Entrepreneurs' Park (BIT-STEP) on campus.

BIT Mesra is one of the 100 institutes awarded a 5G Use Cases Lab by the Honourable Prime Minister, Mr. Narendra Modi, on October 27, 2023.`,
    aboutConferenceTitle:
      "About International Conference on Communication and Smart Devices (ICCoSD)",
    aboutConferenceBody: `The International Conference on Communication and Smart Devices (ICCoSD) is being organized by the Department of Electronics and Communication Engineering, BIT Mesra, Ranchi, on **17th–18th December 2026**.

The conference aims to provide an interactive forum for discussion, research, and development in current and next-generation devices and communication systems. It serves as a catalyst for innovation, collaboration, and knowledge exchange among academia, industry, and research institutions.

**Objectives:** Foster collaboration, spark new ideas, promote cross-cultural understanding, and create opportunities for networking, skill enhancement, and professional development.

The conference will feature high-class plenary, keynote, and distinguished speakers, alongside technical presentations of registered papers.

**Conference Theme: "From Silicon to Intelligence"** — The theme emphasizes the journey from semiconductor fundamentals to smart device applications, exploring how core technologies bridge to real-world innovations.

**Paper Submission:** Original and unpublished research articles, maximum 6 pages, IEEE format. Double-blind review process. Acceptance based on quality, originality, technical content, and relevance to the theme.

At least one author of each accepted paper must register to present. Participation certificates will be awarded only to registered candidates.`,
  },
  // Global footer
  footer: {
    siteName: "ICCoSD-26",
    siteTagline: "International Conference on Communication and Smart Devices",
    email: "iccosd@bitmesra.ac.in",
    phone: "+91-9471503579",
    address:
      "Department of Electronics and Communication Engineering, BIT Mesra, Ranchi - 835215, Jharkhand, INDIA",
    copyright: "© 2026 ICCoSD-26. All rights reserved.",
    departmentName:
      "Department of Electronics and Communication Engineering, BIT Mesra",
    quickLinks: [
      { title: "Call for Papers", href: "/call-for-papers", icon: "FileText" },
      { title: "Registration", href: "/registration", icon: "ClipboardList" },
      {
        title: "Camera Ready Submission",
        href: "/camera-ready-submission",
        icon: "FileText",
      },
      { title: "Keynote Speakers", href: "/keynote-speakers", icon: "Users" },
      { title: "Directions", href: "/directions", icon: "MapPin" },
      { title: "Committee", href: "/committee/organizing", icon: "Building2" },
    ],
    importantDates: [
      { label: "Conference Date", value: "17th - 18th December, 2026" },
      { label: "Paper Submission Opens", value: "12 March 2026" },
      { label: "Paper Submission Closes", value: paperSubmissionClosesDate },
      { label: "Acceptance Notification", value: acceptanceNotificationDate },
      { label: "Camera-Ready Manuscript", value: cameraReadyManuscriptDate },
      {
        label: "Registration Deadline",
        value: registrationDeadlineDate,
        href: "/registration#registration-process",
      },
    ],
    acknowledgments: [
      {
        title: "IEEE Kolkata Section",
        description: "Technical Co-sponsorship",
        imageUrl: "/ieee.avif",
        website: "https://ieee.org",
      },
      {
        title: "Birla Institute of Technology Mesra",
        description: "Hosting Institution",
        imageUrl: "/bit-mesra.png",
        website: "https://bitmesra.ac.in",
      },
    ],
    footerSections: [
      {
        title: "Conference",
        links: [
          { label: "About", href: "/about" },
          { label: "Call for Papers", href: "/call-for-papers" },
          { label: "Programme Schedule", href: "/programme-schedule" },
          { label: "Accepted Papers", href: "/accepted-papers" },
          { label: "Registration", href: "/registration" },
        ],
      },
      {
        title: "Committee",
        links: [
          { label: "Organizing Committee", href: "/committee/organizing" },
          { label: "Technical Program", href: "/committee/technical" },
          { label: "Advisory Committee", href: "/committee/advisory" },
          { label: "Keynote Speakers", href: "/keynote-speakers" },
        ],
      },
      {
        title: "Information",
        links: [
          { label: "Student Volunteers", href: "/student-volunteers" },
          { label: "Directions", href: "/directions" },
          { label: "Contact Us", href: "/contact" },
          { label: "Privacy Policy", href: "/privacy" },
        ],
      },
    ],
    socialLinks: [
      { platform: "Email", url: "mailto:iccosd@bitmesra.ac.in", icon: "Mail" },
      { platform: "Phone", url: "tel:+919471503579", icon: "Phone" },
    ],
  },
  // Call for Papers page
  callForPapers: {
    title: "Call for Papers | ICCoSD-26",
    description:
      "Submit your research papers to ICCoSD-26. Topics include communication systems, smart Intelligence, IoT, 5G, and more.",
    heroTitle: "Call for Papers",
    heroSubtitle: "Share your research with the global community",
    heroImage: "hero-conference.png",
    heroImageUrlMobile: "/hero-conference-mobile.png",
    noticeTitle: "Call for Papers Open",
    noticeBody: `**Paper submission opens: 12 March 2026** – Paper submission closes ${paperSubmissionClosesDate}. ICCoSD-26 is accepting submissions. Submit your research to be part of this prestigious conference.`,
    submissionGuidelinesTitle: "Submission Guidelines",
    generalGuidelinesTitle: "General Guidelines",
    acceptedPapersTitle: "Accepted Papers",
    researchTopicsTitle: "Research Topics",
    importantDatesTitle: "Important Dates",
    authorGuidelinesTitle: "Author Guidelines for Paper Submission",
    contactButtonText: "Get in Touch",
    registrationLink: registrationPortalUrl,
    registrationQrCode: "/regqr.jpeg",
    generalGuidelines: `- Submit original, unpublished work aligned with the conference themes.
- Prepare manuscripts in IEEE two-column format with a maximum length of 6 pages.
- Follow all instructions in the official conference template before submission.
- Ensure references, figures, and tables are clear, complete, and appropriately cited.
- Each submission will be evaluated through a double-blind peer-review process.
- Decisions are based on originality, technical quality, relevance, and clarity of presentation.
- Maximum permissible plagiarism similarity index: below 15%.
- Manuscripts must be free from AI-generated content and comply with the conference publication ethics policy.`,
    acceptedPapers: `Accepted papers will be included in the conference proceedings and considered for publication in IEEE Xplore Digital Library (if papers meet IEEE quality standards).

Important: At least one author of each accepted paper must register under the "Authors" category to present the work and have the manuscript included in the proceedings.`,
    authorGuidelines: `- Upload camera-ready papers only after receiving the official acceptance email.
- Camera-ready submission opens on 15 November 2026 through Microsoft CMT.
- In CMT, go to "My Submissions", open your accepted paper, and use "Edit Submission" to upload the final file.
- Do not remove previously submitted files unless explicitly instructed by the conference team.
- Name the final file as: <paper-code>_camera-ready_<short-title>.pdf.
- Upload the signed IEEE copyright form along with the camera-ready manuscript.
- Submit the manuscript in IEEE conference format (PDF only), 4-6 pages, with file size up to 10 MB.
- Add all author names, affiliations, and email addresses in the final version; remove blind-review placeholders.
- Plagiarism and similarity checks are mandatory; avoid unattributed overlap and ensure proper citation.
- Papers that violate publication ethics or exceed acceptable similarity limits may be rejected from proceedings.
- At least one registered author must present the paper at ICCoSD-2026 for IEEE Xplore consideration (no-show policy applies).
- IEEE resources:
  - Camera-ready templates: https://www.ieee.org/conferences/publishing/templates.html
  - Copyright information: https://www.ieee.org/publications/rights/copyright-main.html
- For submission support, contact the conference team at iccosd@bitmesra.ac.in.`,
    ctaText:
      "For questions regarding paper submission and guidelines, please contact us.",
    topics: [
      {
        title: "VLSI & Embedded Systems",
        items: [
          "VLSI Design",
          "Nanoelectronics",
          "IC Technology",
          "Embedded Systems",
        ],
      },
      {
        title: "Signal & Image Processing",
        items: [
          "Acoustic Signal Processing",
          "Biomedical Signal Processing",
          "Image Processing & Computer Vision",
          "AI & NL Applications",
          "IoT",
          "Speech Processing",
        ],
      },
      {
        title: "Next Generation Communication Systems",
        items: [
          "5G and Beyond",
          "Green Communication",
          "Optical Communication",
          "Intelligent Reflective Systems",
          "Massive MIMO",
        ],
      },
      {
        title: "Sensors and Devices (MEMS Focused)",
        items: [
          "MEMS Design, Fabrication and Packaging",
          "Physical, Chemical and Biomedical Sensors",
          "Micro/Nano Devices, NEMS and Microfluidic Systems",
          "Wearable and Flexible Sensors",
          "Energy Harvesting and Self-Powered MEMS Devices",
        ],
      },
    ],
    dates: [
      { label: "Paper Submission Opens", date: "12 March 2026" },
      { label: "Paper Submission Closes", date: paperSubmissionClosesDate },
      { label: "Acceptance Notification", date: acceptanceNotificationDate },
      { label: "Camera-Ready Manuscript", date: cameraReadyManuscriptDate },
      {
        label: "Registration Deadline",
        date: registrationDeadlineDate,
        href: "/registration#registration-process",
      },
      { label: "Conference Dates", date: "17th - 18th December, 2026" },
    ],
  },
  // Organizing Committee page
  organizingCommittee: {
    title: "Organizing Committee | ICCoSD-26",
    description: "Meet the organizing committee members of ICCoSD-26.",
    heroTitle: "Organizing Committee",
    heroSubtitle: "Meet the leaders behind ICCoSD-26",
    heroImage: "hero-conference.png",
    heroImageUrlMobile: "/hero-conference-mobile.png",
    committee: {
      patron: [
        {
          title: "Patron",
          name: "Prof. Indranil Manna",
          position: "Vice Chancellor, Birla Institute of Technology, Mesra",
        },
      ],
      chairman: [
        {
          title: "Chairman",
          name: "Dr. Sanjay Kumar",
          position: "HoD, ECE, BIT Mesra",
        },
      ],
      convenor: [
        {
          title: "Convenor",
          name: "Dr. Sitanshu Sekhar Sahu",
          position: "BIT Mesra",
        },
      ],
      coConvenor: [
        {
          title: "Co-Convenor",
          name: "Dr. Richa Mishra",
          position: "BIT Mesra",
        },
        {
          title: "Co-Convenor",
          name: "Dr. Rupesh Kumar Sinha",
          position: "BIT Mesra",
        },
      ],
      secretary: [
        {
          title: "Secretary",
          name: "Dr. Vishal H. Shah",
          position: "BIT Mesra",
        },
        {
          title: "Secretary",
          name: "Dr. Dileep Kumar Upadhyay",
          position: "BIT Mesra",
        },
      ],
      tpcChairs: [
        {
          title: "TPC Chair",
          name: "Dr. Gajendra Kant Mishra",
          position: "BIT Mesra",
        },
        { title: "TPC Chair", name: "Dr. Vijay Nath", position: "BIT Mesra" },
        {
          title: "TPC Chair",
          name: "Dr. Md. Afaque Azam",
          position: "BIT Mesra",
        },
        {
          title: "TPC Chair",
          name: "Dr. Sandeep Mukherjee",
          position: "BIT Mesra",
        },
        { title: "TPC Chair", name: "Dr. Subham Anand", position: "BIT Mesra" },
        {
          title: "TPC Chair",
          name: "Dr. Soumya Sidhishwari",
          position: "BIT Mesra",
        },
      ],
      publicationChair: [
        {
          title: "Publication Chair",
          name: "Dr. Sanjeet Kumar",
          position: "BIT Mesra",
        },
      ],
      treasurer: [
        {
          title: "Treasurer",
          name: "Dr. Santashraya Prasad",
          position: "BIT Mesra",
        },
      ],
      jointTreasurer: [
        {
          title: "Joint Treasurer",
          name: "Dr. Megha Dadel",
          position: "BIT Mesra",
        },
      ],
    },
    publicity: [] as { name: string; position: string }[],
    accommodation: [] as { name: string; position: string }[],
    registration: [] as { name: string; position: string }[],
    sectionTitles: {
      publicity: "Publicity and Media Committee Chair",
      accommodation: "Accommodation and Transport Committee Chair",
      registration: "Registration and Hospitality Committee Chair",
    },
  },
  // Technical Program Committee page
  technicalCommittee: {
    title: "Technical Program Committee | ICCoSD-26",
    description: "Meet the technical program committee members of ICCoSD-26.",
    heroTitle: "Technical Program Committee",
    heroSubtitle: "Expert reviewers and program organizers",
    heroImage: "hero-conference.png",
    heroImageUrlMobile: "/hero-conference-mobile.png",
    intro:
      "The Technical Program Committee comprises distinguished researchers and professionals from leading academic institutions and industry.",
    members: [
      "Dr. Atanu Kundu, Heritage Institute of Technology",
      "Dr. Koushik Dutta, Netaji Subhash Engineering College",
      "Dr. Vimal Kumar Singh Yadav, MNIT Allahabad",
      "Dr. Soumen Das, Indian Institute of Technology Kharagpur",
      "Dr. Sudip Kundu, NIT Rourkela",
      "Dr. Anup Bhattacharjee, NIT Durgapur",
      "Dr. Somak Bhattacharyya, Indian Institute of Technology (BHU), Varanasi",
      "Dr. Manoj Kumar Mukul, Delhi University",
      "Dr. Avireni Srinivasulu, Mohan Babu University, Tirupati",
      "Dr. Adinarayan Reddy, KSRM College of Engineering, Kadapa",
      "Dr. Anil Dwivedi, College of London",
      "Dr. Janardan Sahay, Govt. Womens Polytechnic, Ranchi",
      "Dr. Irfanul Husan, Graphic Era University, Dehradun",
      "Mr. Atul Kumar, Director, Wireless Software Solution, NXP",
      "Dr. Jitendra Kumar Mishra, IIT Ranchi",
      "Dr. Jayanta Ghosh, NIT Patna",
      "Dr. Aminul Islam, BIT Mesra",
      "Dr. Vijay Nath, BIT Mesra",
      "Dr. Kartik Mahto, BIT Mesra",
      "Dr. Prajna Parimita Dash, BIT Mesra",
      "Dr. Santashraya Prasad, BIT Mesra",
      "Dr. Soumya Sidhishwari, BIT Mesra",
      "Dr. Richa Mishra, BIT Mesra",
      "Dr. Deepti Gola, BIT Mesra",
      "Dr. Kalyan Koley, BIT Mesra",
      "Dr. Rajeev Sharma, VIT, AP",
      "Dr. Jitendra Kumar Mishra, IIIT Ranchi",
      "Dr. Santosh Mahto, IIIT Ranchi",
      "Dr. Ashwini Kumar, AJU, Mohanpur(Jh.)",
      "Dr. Prem Nath Suman, AJU, Mohanpur (Jh.)",
    ],
    note: "**Note:** The Technical Program Committee is responsible for reviewing submitted papers, ensuring the quality and relevance of the conference content. All members are experts in their respective fields and contribute to maintaining the conference's academic excellence.",
  },
  // Advisory Committee page
  advisoryCommittee: {
    title: "Advisory Committee | ICCoSD-26",
    description: "Meet the advisory committee members of ICCoSD-26.",
    heroTitle: "Advisory Committee",
    heroSubtitle: "Global experts guiding ICCoSD-26",
    heroImage: "hero-conference.png",
    heroImageUrlMobile: "/hero-conference-mobile.png",
    intro:
      "The Advisory Committee comprises distinguished international and national academics and researchers who provide strategic guidance and credibility to the conference.",
    internationalTitle: "International Advisory Committee",
    nationalTitle: "National Advisory Committee",
    international: [
      "Jacopo Iannacci, PhD — MicroSystems Technology Research Unit, Center for Sensors and Intelligence (SD), Fondazione Bruno Kessler, Italy",
      "Cosimo Stallo — PhD on Microelectronics and Telecommunications, Moonlight Navigation Principal System Engineer, TEC-E Department, Organisational Unit TEC-SEI, ESA - European Space Agency",
      "Dr. Haïfa Farès — Associate Professor, Centrale Supélec (IETR Rennes), France",
      "Dr. Ashish Prajapati — Senior MEMS Engineer, Omnitron Sensors Inc., Los Angeles, California, USA; Marvell Nanofabrication Laboratory (CITRIS), UC Berkeley, California, USA",
    ],
    national: [
      "Dr. Raghvendra Kumar Chaudhary — Associate Professor, ACES 325A, Electrical Engineering, Indian Institute of Technology Kanpur, Kanpur 208016, U.P., India. Office: +91-512-679-2306, mmWave Lab: +91-512-259-7058. Web: https://home.iitk.ac.in/~raghvendra",
      "Dr. Saptarshi Ghosh — Associate Professor, Electrical Engineering, IIT Indore, Simrol, M.P. 453552, India",
      "Dr. Somak Bhattacharyya — Associate Professor, Department of Electronics Engineering, Indian Institute of Technology (BHU), Varanasi, Uttar Pradesh-221005, India. Website: https://www.iitbhu.ac.in/dept/ece/people/somakbhattacharyyaece",
      "Dr. Ravi Kumar Gangwar, Ph.D. — Professor & Head, Dept. of Electronics Engineering, Indian Institute of Technology (ISM) Dhanbad, Dhanbad, Jharkhand - 826004. Tel: +91-326-2235903",
      "Dr. Tarun Kanti Bhattacharyya — Institute Chair Professor, Professor and Head Dept of Electronics & Electrical Communication Engg., Professor and Head Advanced Technology Development Centre, Indian Institute of Technology Kharagpur, Kharagpur - 721302, India. Phone: 03222 283554, Cell: 09339531206",
      "Dr. Kumar Vaibhav Srivastava — Professor, Department of Electrical Engineering, Dean of Administration, Indian Institute of Technology Kanpur, Kanpur, U.P., INDIA-208016",
      "Prof. Mahua Bhattacharya, M.Tech, Ph.D.(Tech.) — Professor & Head Dept. of Information Technology, Prof.-In Charge Center For Biomedical Research, ABV Indian Institute of Information Technology & Management (Institute of National Importance, Ministry of Education Govt. Of India), Morena Link Road, Gwalior 474010, Madhya Pradesh, India",
      "Prof. Preetam Kumar — Professor, Department of Electrical Engineering, IIT Patna",
      "Professor Saswat Chakrabarti — GS Sanyal School of Telecommunications, IIT Kharagpur, 721302, India. Mob: +919775030765",
      "Prof. Jayanta Mukhopadhyay — Dean, Strategy and Analytics, Professor, Computer Science and Engineering, IIT Kharagpur",
      "Dr. Vinod Belwanshi — Scientist, CSIR–National Metallurgical Laboratory, Jamshedpur, India – 831007 (Ministry of Science and Technology, Government of India); Assistant Professor, Academy of Scientific & Innovative Research (AcSIR), Ghaziabad, U.P., India; Honorary Research Fellow, University of Glasgow, UK – G12 8QQ",
      "Dr. Koushik Guha — Distinguished Faculty, ISSS Young Scientist 2021 Awardee, IETE RS Khandpur Awardee 2022, Fellow IETE, Senior Member IEEE, Corporate member IEI, Life Member ISSS; Associate Professor & Head, Dept. of Electronics and Communication Engineering; Former Associate Dean (Academic) & Assoc. Dean (Students' Welfare), National Institute of Technology Silchar, Assam-788010",
      "Dr. Bhubon Chandra Mech (Ph.D.) — PG course coordinator (M.Tech VLSI & ES) & Assistant Professor, Electronics Engineering, Defence Institute of Advanced Technology, Girinagar, Pune - 411025, India",
      "Professor Manoj Saxena — FNASc(IN), FIETE(IN), SMIEEE(USA), Department of Electronics, Deen Dayal Upadhyaya College, University of Delhi, Dwarka Sector-3, New Delhi-110078, India",
      "Dr. Basudeba Behera, SMIEEE, LMISTE — Assistant Professor, Department of Electronics & Communication Engg., Office: G- 06/09, Diamond Jubilee Lecture Hall Complex, NIT Jamshedpur, Jharkhand-831014, INDIA",
      "Dr. Bidhan Pramanick — Associate Professor, School of Electrical Sciences, IIT Goa, Farmagudi, Ponda, Goa-403401",
      "Dr. Ravindra Jha — Assistant Professor, Electronics & Electrical Engineering Department, IIT Guwahati",
      "Prof. Pyari Mohan Pradhan — Dept. of Electronics & Communication Engineering, Indian Institute of Technology, Roorkee",
      "Prof. Nithin V. George — Dept. of Electrical Engineering, Indian Institute of Technology Gandhinagar",
      "Prof. Ganapati Panda — Advisor, C. V. Raman Global University Odisha, Bhubaneswar, India",
    ],
    note: "**Note:** The Advisory Committee members are internationally and nationally recognized experts in their fields. They provide valuable insights and guidance to ensure the conference maintains the highest standards of academic excellence.",
  },
  // Registration page
  registration: {
    title: "Registration | ICCoSD-26",
    description:
      "Register for ICCoSD-26. View registration fees, process, and important details.",
    heroTitle: "Registration",
    heroSubtitle: "Join us for an exceptional conference experience",
    heroImage: "hero-conference.png",
    heroImageUrlMobile: "/hero-conference-mobile.png",
    noticeTitle: "Registration Open",
    noticeBody: `Registration for ICCoSD-26 is currently **open**.
The conference will be held on **December 17-18, 2026** at BIT Mesra, Ranchi.
Registration deadline: ${registrationDeadlineDate}.
Secure your spot now to be part of this prestigious event.`,
    introHeading: "Registration Details",
    introBody: `Registration for ICCoSD-26 is open to authors, academicians, industry professionals, and attendees.
Please complete your registration through the official registration portal. One can register with or without a paper.
Those with accepted papers are encouraged to register under the **Authors** category to present their work and have it included in the conference proceedings.`,
    processTitle: "Registration Process",
    processSteps: [
      [
        {
          text: "Registration can be done only after receiving the paper acceptance mail.",
        },
      ],
      [
        { text: "Follow the " },
        {
          text: "table showing registration fee",
          href: "#registration-categories",
        },
        { text: "." },
      ],
      [
        {
          text: "To start the process, the candidate needs to submit the fee through the link ",
        },
        {
          text: "Link for Registration fee submission",
          href: "https://www.onlinesbi.sbi/sbicollect/icollecthome.htm?corpID=322526",
        },
        { text: " (Select ICCSD-26 in payment category)." },
      ],
      [
        {
          text: "Candidates are advised to keep a soft copy of the submitted registration fee and transaction details for further use.",
        },
      ],
      [
        {
          text: "After submission of the registration fee, the candidate has to give the required information over the link ",
        },
        {
          text: "Link for Registration",
          href: "https://forms.gle/yGJtG9jwhkEzVxN27",
        },
        { text: "." },
      ],
      [
        {
          text: "Transaction details, a soft copy of the submitted fee receipt, and the candidate’s personal information (name, designation, name of organization, and ",
        },
        {
          text: "IEEE membership",
          href: "https://www.ieee.org/",
        },
        {
          text: " details, if any) will be collected by the registration form.",
        },
      ],
      [
        {
          text: `The registration link will be available from 10 October to ${registrationDeadlineDate}.`,
        },
      ],
    ],
    categoriesTitle: "Registration Categories",
    registrationInfoTitle: "Important Registration Information",
    registrationContactTitle: "Registration Contact",
    registrationContactIntro:
      "For registration inquiries and support, please contact:",
    tableHeaders: [
      "Category",
      "Indian (IEEE Member)",
      "Indian (Non-IEEE)",
      "Foreign (IEEE Member)",
      "Foreign (Non-IEEE)",
    ],
    feeRows: [
      {
        category: "Student",
        fees: ["₹7,000", "₹8,000", "US $180", "US $200"],
      },
      {
        category: "Academician",
        fees: ["₹9,000", "₹10,000", "US $240", "US $250"],
      },
      {
        category: "Industry Professional",
        fees: ["₹11,000", "₹12,000", "US $290", "US $300"],
      },
      {
        category: "Attendee Only",
        fees: ["₹4,000", "₹4,000", "US $100", "US $100"],
      },
      {
        category: "Additional Paper",
        fees: ["₹5,000", "₹5,000", "US $100", "US $100"],
      },
    ],
    registrationInfoPoints: [
      "The registration fee includes conference materials, meals, and certificate of participation.",
      "IEEE members must provide proof of active membership during registration to avail the discount.",
      "At least one author of each accepted paper must register to present the work.",
      "Participation certificate will be awarded to all registered participants.",
    ],
    registrationContactDetails: {
      officerLabel: "Registration Contact",
      officerName: "Dr. Vishal H. Shah / Dr. Dileep Kumar Upadhayay",
      emailLabel: "Email",
      email: "iccosd@bitmesra.ac.in",
      phoneLabel: "Phone",
      phone: "+91-9471503579",
    },
  },
  submission: {
    title: "Paper Submission | ICCoSD-26",
    description:
      "Submit your paper to ICCoSD-26 through Microsoft CMT. IEEE format, 4-6 pages, plagiarism under 15%, no AI-generated content.",
    heroTitle: "Paper Submission",
    heroSubtitle: "Submit your manuscript for ICCoSD-2026",
    heroImage: "/hero-conference.png",
    heroImageUrlMobile: "/hero-conference-mobile.png",
    paperSizeTitle: "Paper Size",
    paperSize:
      "Please ensure the manuscript adheres to the specified length requirement of **4-6 pages** with an abstract word count of **150-250 words**, following the IEEE Conference format guidelines.",
    templateTitle: "Paper Template",
    templateBody: "You can download the template from the provided links.",
    templates: [
      { href: "/doc/ms_word_template.docx", label: "MS Word Template" },
      { href: "/doc/latex_template.zip", label: "LaTeX Template" },
      {
        href: "https://www.ieee.org/conferences/publishing/templates.html",
        label: "IEEE Manuscript Templates",
      },
    ],
    stepsTitle: "Instructions for Paper Submission",
    step: "Select the track as per the suitable theme of the conference as mentioned in the Call for Papers.",
    cmtLead:
      "Click the button below to open the Microsoft CMT submission portal for ICCoSD-2026. Make sure your paper follows IEEE format before submitting.",
    cmtButton: "Submit via CMT",
    cmtHelp: "Having issues? Contact us",
    qrTitle: "Scan to Submit",
    qrCaption: "Microsoft CMT Portal",
    policyTitle: "IEEE Policies",
    policyBody:
      "Papers are reviewed on the basis that they do not contain plagiarized material and have not been submitted to any other conference at the same time (double submission).",
    plagiarismTitle: "Plagiarism",
    plagiarismBody:
      "Learn how to avoid plagiarism. IEEE defines plagiarism as the use of another's ideas, processes, results, or words without explicitly acknowledging the original author and source. Plagiarism in any form is unacceptable and is considered a serious breach of professional conduct, with potentially severe ethical and legal consequences (IEEE Publication Services and Products Board Operations Manual, Section 8.2.1.B.7).",
    plagiarismCheck:
      "Follow proper citation practices noted above to avoid plagiarism. All papers are checked for plagiarism before the review process and the **plagiarism should not exceed 15% (including references). There should be no AI plagiarism**.",
  },
  // Student Volunteers page
  studentVolunteers: {
    title: "Student Volunteers | ICCoSD-26",
    description: "Meet the student volunteers of ICCoSD-26.",
    heroTitle: "Student Volunteers",
    heroSubtitle: "Supporting ICCoSD-26 with enthusiasm and dedication",
    heroImage: "hero-conference.png",
    heroImageUrlMobile: "/hero-conference-mobile.png",
    intro:
      "We are grateful for the dedicated student volunteers who support the organization and execution of ICCoSD-26. Their enthusiasm, energy, and commitment are invaluable to making this conference a success.",
    volunteers: [
      "Ms. Turio Sinha",
      "Mrs. Nikhat Anjum",
      "Ms. Arti Kumari",
      "Mr. Himadri Nirjhar Mandal",
      "Mr. Mukesh Kumar",
      "Ms. Rani Ankita",
      "Dr. Ravi Chandra",
      "Mr. Sachin Kumar Singh",
      "Ms. Sushmita Upadhyay",
      "Mr. Abhinav Kumar Choudhary",
    ],
    contributions: `- Registration desk management and participant coordination
- Technical session support and speaker coordination
- Event logistics and venue management
- Hospitality and participant guidance
- Documentation and feedback collection`,
  },
  // Directions page
  directions: {
    title: "Directions | ICCoSD-26",
    description: "How to reach BIT Mesra, Ranchi for ICCoSD-26.",
    heroTitle: "How to Reach BIT Mesra",
    heroSubtitle: "Easy directions to the conference venue",
    heroImage: "hero-conference.png",
    heroImageUrlMobile: "/hero-conference-mobile.png",
    intro:
      "BIT Mesra is located in Ranchi, the capital of Jharkhand, India. The institute is well-connected by air, rail, and road.",
    transportTitles: {
      byAir: "By Air",
      byTrain: "By Train",
      byRoad: "By Road",
      localTransport: "Local Transport",
    },
    locationTitle: "BIT Mesra Location",
    distanceTitle: "Distance from Major Cities",
    accommodationTitle: "Accommodation",
    byAir: `**Ranchi Airport (Birsa Munda Airport)** is the nearest airport and is well-connected with major cities like Delhi, Kolkata, Mumbai, and Bangalore.
From the airport, you can take a taxi or cab to reach BIT Mesra, which is about 15–20 kilometers away.`,
    byTrain: `**Ranchi Railway Station** is the nearest major railway station.
From the station, you can take a shared auto-rickshaw or a cab to get to BIT Mesra. The distance is approximately 10 kilometers.`,
    byRoad: `If you are driving, you can follow the main road leading to Ranchi. BIT Mesra is well-signposted, and you can use GPS navigation for directions.
The institute is accessible from all major highways connecting Ranchi to other cities.`,
    localTransport: `Local options include auto-rickshaws, taxis, and app-based ride-sharing services.
BIT Mesra is a well-known destination, so most local drivers will be familiar with the route.`,
    location: `**Birla Institute of Technology Mesra**
Ranchi, Jharkhand-835215
INDIA

**Latitude:** 23.26°N
**Longitude:** 85.26°E`,
    distances: [
      { city: "Kolkata", distance: "~430 km" },
      { city: "Patna", distance: "~200 km" },
      { city: "Delhi", distance: "~1300 km" },
      { city: "Mumbai", distance: "~1100 km" },
      { city: "Bangalore", distance: "~1400 km" },
      { city: "Hyderabad", distance: "~900 km" },
    ],
    accommodation: `The Institute can accommodate guest attendees in its hostels on a first-come-first-served basis. Advanced booking is recommended.

There are several hotels available in Ranchi city ranging from budget to luxury options. For accommodation arrangements and inquiries, please contact the Accommodation and Transport Committee.`,
  },
  // Abstract Proceedings page
  abstractProceedings: {
    title: "Abstract Proceedings | ICCoSD-26",
    description: "Download the abstract proceedings from ICCoSD-26.",
    heroTitle: "Proceedings",
    heroSubtitle:
      "IEEE International Conference on Communication and Smart Devices - 2026",
    heroImage: "hero-conference.png",
    heroImageUrlMobile: "/hero-conference-mobile.png",
    intro:
      "Access the proceedings of ICCoSD-26 containing abstracts and research papers presented at the conference.",
    proceedingsTitle: "Conference Proceedings",
    aboutTitle: "About the Proceedings",
    downloadTitle: "Download Proceedings",
    downloadButtonText: "Download Abstract Proceedings",
    downloadHelpText:
      "Click above to download the PDF containing all conference abstracts (Format: PDF, Size: ~15-20 MB)",
    publicationTitle: "Publication Details",
    citationTitle: "Citation Information",
    aboutProceedings:
      "The proceedings will contain abstracts of all papers presented at **ICCoSD-26**. Selected papers meeting IEEE quality standards will be considered for publication in the IEEE Xplore Digital Library for global accessibility and citation.",
    downloadSection:
      "The complete proceedings document with all accepted paper abstracts will be available for download closer to the conference dates.",
    publication: [
      { label: "Publisher", value: "IEEE (Xplore Digital Library)" },
      { label: "Conference", value: "ICCoSD-26, December 17-18, 2026" },
      { label: "Location", value: "BIT Mesra, Ranchi, India" },
      { label: "Technical Co-sponsorship", value: "IEEE Kolkata Section" },
    ],
    note: "All papers presented at ICCoSD-26 will undergo a rigorous review process. Only papers that meet IEEE quality standards and are presented at the conference will be eligible for indexing in the IEEE Xplore Digital Library.",
    citation: `@inproceedings{ICCoSD2026,
  title={From Silicon to Intelligence},
  booktitle={Proceedings of ICCoSD-26},
  year={2026},
  organization={IEEE},
  address={Ranchi, India}
}`,
  },
  // CMT acknowledgement page
  cmtAcknowledgement: {
    title: "CMT Acknowledgement | ICCoSD-26",
    description:
      "Acknowledgement of Microsoft Conference Management Toolkit (CMT) for peer review at ICCoSD-26.",
    heroTitle: "CMT Acknowledgement",
    heroSubtitle: "Microsoft Conference Management Toolkit",
    heroImage: "/hero-conference.png",
    heroImageUrlMobile: "/hero-conference-mobile.png",
    body: `The Microsoft CMT service was used for managing the peer-reviewing process for this conference. This service was provided for free by Microsoft and they bore all expenses, including costs for Azure cloud services as well as for software development and support.`,
  },
  // Contact page
  contact: {
    title: "Contact Us - ICCoSD-26",
    description: "Get in touch with the ICCoSD-26 organizing committee",
    heroTitle: "Reach Us",
    heroSubtitle: "Contact Information for ICCoSD-26",
    heroImage: "hero-conference.png",
    heroImageUrlMobile: "/hero-conference-mobile.png",
    contactInfoTitle: "Contact Information",
    generalInquiriesTitle: "General Inquiries",
    keyContactsTitle: "Key Contact Numbers",
    sendMessageTitle: "Send us a Message",
    addressLabel: "Address",
    emailLabel: "Email",
    phoneLabel: "Phone",
    formLabels: {
      fullName: "Full Name",
      emailAddress: "Email Address",
      subject: "Subject",
      message: "Message",
    },
    formPlaceholders: {
      fullName: "Your name",
      emailAddress: "your@email.com",
      subject: "Subject of your inquiry",
      message: "Your message...",
    },
    submitButtonText: "Send Message",
    responseTimeText: "We will get back to you within 24-48 hours.",
    mainEmail: "iccosd@bitmesra.ac.in",
    mainPhone: "+91-9471503579",
    organizingContacts: [
      {
        role: "Convenor",
        name: "Dr. Sitanshu Sekhar Sahu",
        title: "BIT Mesra",
        phone: "+91-9472760260",
        email: "iccosd@bitmesra.ac.in",
      },
      {
        role: "Co-Convenor",
        name: "Dr. Richa Mishra",
        title: "BIT Mesra",
        phone: "+91-9002248104",
        email: "iccosd@bitmesra.ac.in",
      },
      {
        role: "Co-Convenor",
        name: "Dr. Rupesh Kumar Sinha",
        title: "BIT Mesra",
        phone: "+91-9470369133",
        email: "iccosd@bitmesra.ac.in",
      },
    ],
    secretaries: [
      {
        name: "Dr. Vishal H. Shah",
        title: "Secretary",
        phone: "+91-9471503579",
        responsibility: "Conference coordination",
      },
      {
        name: "Dr. Dileep Kumar Upadhayay",
        title: "Secretary",
        phone: "+91-9470978325",
        responsibility: "Conference coordination",
      },
    ],
    department: {
      name: "Department of Electronics and Communication Engineering",
      institution: "Birla Institute of Technology Mesra",
      city: "Ranchi",
      state: "Jharkhand",
      country: "India",
      pincode: "835215",
      email: "iccosd@bitmesra.ac.in",
      phone: "+91-9471503579",
      website: "https://bitmesra.ac.in",
    },
    quickContacts: [
      {
        category: "Publication",
        person: "Dr. Sanjeet Kumar",
        phone: "Available upon request",
      },
      {
        category: "Finance (Treasurer)",
        person: "Dr. Santashraya Prasad",
        phone: "Available upon request",
      },
      {
        category: "Finance (Joint Treasurer)",
        person: "Dr. Megha Dadel",
        phone: "Available upon request",
      },
    ],
    content: `## Contact the Organizing Committee

Have questions about the conference? Need assistance with registration or paper submission? Our team is here to help. Reach out to the appropriate committee members based on your inquiry.

## Contact for Specific Inquiries

**Registration Related Questions:**
Contact the Registration Committee through the main email address. Include your full name and registration ID if already registered.

**Paper Submission & Peer Review:**
Email details to iccosd@bitmesra.ac.in with subject line: "Paper Submission Query"

**Accommodation & Travel:**
The Registration Committee handles all accommodation and travel-related inquiries.

**Event Sponsorship:**
For sponsorship opportunities, please contact the Finance Chair or the main conference email.

**Media & Press Inquiries:**
Contact the Publicity and Media Committee through iccosd@bitmesra.ac.in

**Volunteer Opportunities:**
Interested in volunteering? Email your details to the Student Volunteer Coordinator.

## Office Hours

The ICCoSD-26 office operates during the following hours:

- **Weekdays:** 9:00 AM - 5:00 PM IST
- **Weekends:** Closed
- **Holidays:** Closed

For urgent matters, please mark your email as "URGENT" in the subject line.

For any other queries not covered above, please don't hesitate to contact us at iccosd@bitmesra.ac.in or call +91-9471503579.`,
  },
  // Keynote Speakers page
  keynoteSpeakers: {
    title: "Keynote Speakers | ICCoSD-26",
    description: "Meet the distinguished keynote speakers at ICCoSD-26.",
    heroTitle: "Keynote Speakers",
    heroSubtitle:
      "Distinguished voices in communication and smart Intelligence",
    heroImage: "hero-conference.png",
    heroImageUrlMobile: "/hero-conference-mobile.png",
    featuredSpeakers: [
      {
        name: "Dr. Haruyuki Hiratani",
        position: "CEO, Takasago Fluidic Systems",
        affiliation: "Japan",
        imageUrl: "/speakers/image1.jpeg",
      },
      {
        name: "Prof. Alexander Kocian",
        position: "Department of Engineering (DIING)",
        affiliation: "University of Basilicata, Italy",
        imageUrl: "/speakers/image2.jpeg",
      },
      {
        name: "Prof. Juan Rafael Orozco-Arroyave",
        position: "School of Engineering",
        affiliation: "Universidad de Antioquia, Medellín, Colombia",
        imageUrl: "/speakers/image3.jpeg",
      },
      {
        name: "Dr. Aatmesh Shrivastava",
        position: "Department of Electrical and Computer Engineering",
        affiliation: "Northeastern University, Boston, USA",
        imageUrl: "/speakers/image8.jpeg",
      },
      {
        name: "Prof. Tapan K. Gandhi",
        position: "Department of Electrical Engineering",
        affiliation: "Indian Institute of Technology, Delhi",
        imageUrl: "/speakers/image5.jpeg",
      },
      {
        name: "Dr. Jyoti Mansukhani",
        position: "Scientist ‘G’ and Technology Director",
        affiliation: "Directorate of Range Systems, DRDL, Hyderabad",
        imageUrl: "/speakers/image9.jpeg",
      },
      {
        name: "Dr. Satyasai Jagannath Nanda",
        position: "Department of Electronics and Communication Engineering",
        affiliation: "Malaviya National Institute of Technology, Jaipur",
        imageUrl: "/speakers/image7.png",
      },
    ],
    sections: {
      inaugural: {
        heading: "Guest for Inaugural Ceremony",
        accentColor: "gold",
        speakers: [
          {
            role: "Chief Guest",
            name: "Mr. Varun Ranjan, IAS",
            position:
              "Managing Director, Jharkhand Industrial Infrastructure Development Corporation Ltd (JIIDCO), Dept of Industries",
          },
          {
            role: "Guest of Honour",
            name: "Prof. Saswat Chakrabarti",
            position:
              "Professor, GS Sanyal School of Telecommunications, IIT Kharagpur",
          },
        ],
      },
      valedictory: {
        heading: "Guest for Valedictory Ceremony",
        accentColor: "teal",
        speakers: [
          {
            role: "Chief Guest",
            name: "Ms. Nancy Sahay, IAS",
            position:
              "Managing Director, Jharkhand Industrial Infrastructure Development Corporation Ltd (JIIDCO), Dept of Industries",
          },
        ],
      },
      day1: {
        heading: "Invited Speakers: 17th December 2026",
        accentColor: "blue",
        speakers: [
          {
            role: "Plenary Talk",
            name: "Prof. Saswat Chakrabarti",
            position:
              "Professor, GS Sanyal School of Telecommunications, IIT Kharagpur",
          },
          {
            role: "Invited Talk",
            name: "Prof. Preetam Kumar",
            position:
              "Professor, Department of Electrical Engineering, IIT Patna",
          },
          {
            role: "Invited Talk",
            name: "Prof. Xiao-Zhi Gao",
            position:
              "Professor in University of Eastern Finland, Finland (online)",
          },
        ],
      },
      day2: {
        heading: "Invited Speakers: 18th December 2026",
        accentColor: "green",
        speakers: [
          {
            role: "Invited Talk",
            name: "Dr. Sumit Chakravarty",
            position:
              "Associate Professor, Kennesaw State University, USA (Online)",
          },
          {
            role: "Invited Talk",
            name: "Professor Ganapati Panda",
            position:
              "Professor and Research Advisor, C V Raman Global University, Bhubaneswar, India",
          },
          {
            role: "Invited Talk",
            name: "Dr. Rajeev Kumar Ranjan",
            position:
              "Associate Professor, Department of Electronics Engineering, Indian Institute of Technology (ISM), Dhanbad, Jharkhand India",
          },
          {
            role: "Invited Talk",
            name: "Dr. Manish Okade",
            position:
              "Associate Professor, Department of Electronics and Communication Engineering, National Institute of Technology (NIT), Rourkela, India-769008WB, India",
          },
          {
            role: "Invited Talk",
            name: "Prof. Suvra Sekhar Das",
            position:
              "Professor, G.S Sanyal School of Telecommunication, Indian Institute of Technology Kharagpur, WB, India",
          },
        ],
      },
    },
  },
  // Accepted Papers page
  acceptedPapers: {
    title: "Accepted Papers | ICCoSD-26",
    description:
      "List of accepted research papers for ICCoSD-26 across all four technical tracks.",
    heroTitle: "Accepted Papers",
    heroSubtitle: "List of Accepted Papers for ICCoSD-2026",
    heroImage: "/hero-conference.png",
    heroImageUrlMobile: "/hero-conference-mobile.png",
    summaryTitle: "Accepted Papers Overview",
    summaryBody:
      "Congratulations to all authors whose papers have been accepted for presentation at ICCoSD-2026. A total of 62 papers have been accepted across four technical tracks.",
    tableHeaders: ["S. No.", "Paper ID", "Title", "Author", "Email ID"],
    tracks: [
      {
        id: "vlsi-embedded-systems",
        name: "VLSI & Embedded Systems",
        papers: [
          {
            serialNumber: 1,
            paperId: "2",
            title:
              "Design of a Smart Barcode-Based Inventory System for Electrical Stores",
            authors: [
              "Kondapalli Sree",
              "M. Devika Rani",
              "Thati Kavya",
              "Kdivya Tulasi",
            ],
            emails: [
              "barcodeproject26@gmail.com",
              "devikamothukuri@pvpsiddhartha.ac.in",
              "thatikavya01@gmail.com",
              "kdivya.ck@gmail.com",
            ],
          },
          {
            serialNumber: 2,
            paperId: "231",
            title:
              "Gate-Connected Field Plate Length Optimization in Al0.3Ga0.7N/GaN HEMTs: Breakdown, RF, and Electrothermal Trade-offs for MMIC Applications",
            authors: [
              "Sayan Mandal",
              "Anant Kumar Kushwaha",
              "Satya Prakash",
              "Anjali Kumari",
              "Shagufta Parveen Asif Akhtar",
              "Santashraya Prasad",
              "Aminul Islam",
            ],
            emails: [
              "btech10280.23@bitmesra.ac.in",
              "phdec10051.24@bitmesra.ac.in",
              "btech60166.23@bitmesra.ac.in",
              "anjaali.kumari11@gmail.com",
              "phdec10051.22@bitmesra.ac.in",
              "s.prashad@bitmesra.ac.in",
              "aminulislam@bitmesra.ac.in",
            ],
          },
          {
            serialNumber: 3,
            paperId: "232",
            title:
              "Electro-Thermal Performance Investigation of Field-Plated AlGaN/GaN HEMT on Diamond Substrate for High Power RF Applications",
            authors: [
              "Sayan Mandal",
              "Anant Kumar Kushwaha",
              "Satya Prakash",
              "Anjali Kumari",
              "Shagufta Parveen Asif Akhtar",
              "Santashraya Prasad",
              "Aminul Islam",
            ],
            emails: [
              "btech10280.23@bitmesra.ac.in",
              "phdec10051.24@bitmesra.ac.in",
              "btech60166.23@bitmesra.ac.in",
              "anjaali.kumari11@gmail.com",
              "phdec10051.22@bitmesra.ac.in",
              "s.prashad@bitmesra.ac.in",
              "aminulislam@bitmesra.ac.in",
            ],
          },
          {
            serialNumber: 4,
            paperId: "235",
            title:
              "Electrothermal Analysis in Al0.30Ga0.70N/GaN HEMT on 4H-SiC: Impact of Field-Plate and Gate Length",
            authors: [
              "Satya Prakash",
              "Anant Kumar Kushwaha",
              "Sayan Mandal",
              "Anjali Kumari",
              "Shagufta Parveen Asif Akhtar",
              "Santashraya Prasad",
              "Aminul Islam",
            ],
            emails: [
              "btech60166.23@bitmesra.ac.in",
              "phdec10051.24@bitmesra.ac.in",
              "btech10280.23@bitmesra.ac.in",
              "anjaali.kumari11@gmail.com",
              "phdec10051.22@bitmesra.ac.in",
              "s.prashad@bitmesra.ac.in",
              "aminulislam@bitmesra.ac.in",
            ],
          },
          {
            serialNumber: 5,
            paperId: "253",
            title:
              "First Principle Atomistic Modelling of Co2ScSb/ScN/Co2ScSb based Magnetic Tunnel Junction",
            authors: [
              "Shagufta Parveen Asif Akhtar",
              "Manana Samanta",
              "Rajdeep Kumar",
              "Anant Kumar Kushwaha",
              "Md. Waseem Akram",
              "Aminul Islam",
            ],
            emails: [
              "akhtarshagufta@gmail.com",
              "btech10278.24@bitmesra.ac.in",
              "btech10275.24@bitmesra.ac.in",
              "phdec10051.24@bitmesra.ac.in",
              "makram1@jmi.ac.in",
              "aminulislam@bitmesra.ac.in",
            ],
          },
          {
            serialNumber: 6,
            paperId: "254",
            title: "Nanoscale CMOS Memory Design and Reliability Analysis",
            authors: [
              "Sweta Kumari",
              "Suman Kumari",
              "Nidhi Sinha",
              "Divya Kumari",
            ],
            emails: [
              "sweta.kumari@bitmesra.ac.in",
              "sumantiwari9102@gmail.com",
              "nidhisinha040904@gmail.com",
              "divya.royy20@gmail.com",
            ],
          },
          {
            serialNumber: 7,
            paperId: "305",
            title:
              "Transistor-Level Optimization of a 45 nm FinFET D Flip-Flop for High-Speed Low-Power Applications",
            authors: ["Poola Subbarayudu"],
            emails: ["psubbarayudu472@gmail.com"],
          },
          {
            serialNumber: 8,
            paperId: "306",
            title:
              "Thermally Enhanced Ultra-Wide Bandgap AlN/AlGaN/AlN-on-Diamond HEMTs Incorporating Field Plate Structure for Next-Generation High-Power Applications",
            authors: ["Anant Kushwaha", "Santashraya Prasad"],
            emails: [
              "phdec10051.24@bitmesra.ac.in",
              "s.prashad@bitmesra.ac.in",
            ],
          },
          {
            serialNumber: 9,
            paperId: "307",
            title:
              "Enhancement of the Reliability of the Device on a 4H-SiC Substrate of AlN/GaN/AlN HEMT",
            authors: [
              "Udeshya Sharan",
              "Anant Kumar Kushwaha",
              "Santashraya Prasad",
            ],
            emails: [
              "mtec10002.25@bitmesra.ac.in",
              "phdec10051.24@bitmesra.ac.in",
              "s.prashad@bitmesra.ac.in",
            ],
          },
          {
            serialNumber: 10,
            paperId: "308",
            title:
              "Adaptive Genetic Algorithm Optimized Hybrid FIR Filter for Reliable ECG Signal Conditioning in Wearable Biosensor Application",
            authors: ["Punam Toppo", "Dr. Sonal"],
            emails: ["er.punam1907@gmail.com", "sonal@bitmesra.ac.in"],
          },
        ],
      },
      {
        id: "next-generation-communication-systems",
        name: "Next Generation Communication Systems",
        papers: [
          {
            serialNumber: 1,
            paperId: "122",
            title:
              "Robust Indoor Localization Using WiFi RSSI Fingerprinting under Missing Access Point and Noise Impairments",
            authors: ["Gowtham Ankolu", "Dr. Sumit Chakravarty"],
            emails: ["ankolu.gowtham@gmail.com", "schakra2@kennesaw.edu"],
          },
          {
            serialNumber: 2,
            paperId: "139",
            title:
              "Wideband Microwave Signal Generation Based On Optical External Modulation and Fabry–Perot Resonance Filtering",
            authors: [
              "Thayaba Nausheen A",
              "Kajal Shiv Raj Meena",
              "Kirti Gangadhar Yalagi",
              "Mandeep Singh",
            ],
            emails: [
              "thayabanausheena@gmail.com",
              "kajal.ucl22@gmail.com",
              "kirtigy.252cn023@nitk.edu.in",
              "mandeep.singh@nitk.edu.in",
            ],
          },
          {
            serialNumber: 3,
            paperId: "150",
            title:
              "The Industrial Black Box: A Lightweight Blockchain System for Securing Low-Power IIoT Devices",
            authors: [
              "Priya Ponnuswamy",
              "Pavan Kumar",
              "Sivaranjani A",
              "Devipriya A",
            ],
            emails: [
              "p.priya@vit.ac.in",
              "Pindiprolu.phani2023@vitstudent.ac.in",
              "sivarajani.a@vit.ac.in",
              "devipriya.a@vit.ac.in",
            ],
          },
          {
            serialNumber: 4,
            paperId: "152",
            title:
              "Performance Analysis of Wireless Sensor Networks with Estimated CSI and Hardware Distortion in the Presence of Interference",
            authors: ["Sanskar Singh", "Afaque Azam"],
            emails: ["work.sanskarsingh13@gmail.com", "mailtohim365@gmail.com"],
          },
          {
            serialNumber: 5,
            paperId: "158",
            title:
              "A Controlled Retrieval-Augmented Framework for Reducing Hallucination in Website-Trained Conversational Agents",
            authors: [
              "Devesh Nhalade",
              "Puja Cholke",
              "Harshal Marathe",
              "Vedant Mehar",
              "Aum Mishra",
              "Mayur Chikhale",
            ],
            emails: [
              "devesh.nhalade24@vit.edu",
              "puja.cholke@vit.edu",
              "harshal.marathe24@vit.edu",
              "vedant.mehar24@vit.edu",
              "aum.mishra24@vit.edu",
              "mayur.chikhale24@vit.edu",
            ],
          },
          {
            serialNumber: 6,
            paperId: "177",
            title:
              "Hybridized Machine Learning Framework for Cardiac Prediction in Internet of Healthcare Things",
            authors: [
              "Ramakanta Behera",
              "Tusharkanta Samal",
              "Nayan Ranjan Samal",
              "Dr. Satyabrat Sahoo",
            ],
            emails: [
              "ramakanta77@gmail.com",
              "samaltushar1@gmail.com",
              "dr.nsamal@driems.ac.in",
              "satyabratsahoovssut@gmail.com",
            ],
          },
          {
            serialNumber: 7,
            paperId: "298",
            title:
              "Post-quantum Lattice-based Cryptographic Primitives Natively Implemented in Swift Runtime",
            authors: ["Gitanjali Gupta", "Vijay Kumar", "Abhishek Kumar"],
            emails: [
              "gitagupta32@gmail.com",
              "vijay.garg@lpu.co.in",
              "abhishek28mca@gmail.com",
            ],
          },
          {
            serialNumber: 8,
            paperId: "304",
            title:
              "Robust Trajectory Tracking of a 2-DOF Gimbal System for Antenna Pointing Using Model Predictive Control",
            authors: ["Brajesh Kumar", "Subrat Kumar Swain"],
            emails: ["brajesh_1821ee02@iitp.ac.in", "skswain@manit.ac.in"],
          },
          {
            serialNumber: 9,
            paperId: "354",
            title:
              "PhishGuard: A Regularized and Explainable Decision-Tree Framework for Phishing URL Detection with LLM-Generated Natural-Language Warnings",
            authors: [
              "Krithish Ravindra Suvarna",
              "Ramesh Chandra Poonia",
              "Vandana Mehndiratta",
            ],
            emails: [
              "suvarnakrithish24@gmail.com",
              "rameshchandra.poonia@christuniversity.in",
              "vandana.mehndiratta@christuniversity.in",
            ],
          },
          {
            serialNumber: 10,
            paperId: "358",
            title:
              "Real-Time Ambient Environment Adaptation Through Multi-Modal Sensor Fusion and Mood Classification",
            authors: [
              "Harshith B",
              "Hariprasad T",
              "Sivaranjani A",
              "Priya Ponnuswamy",
            ],
            emails: [
              "harshith.b2023@vitstudent.ac.in",
              "hariprasad.t2023@vitstudent.ac.in",
              "Sivaranjani.A@vit.ac.in",
              "p.priya@vit.ac.in",
            ],
          },
          {
            serialNumber: 11,
            paperId: "387",
            title:
              "A Two-Phase Ensemble Deep Learning Architecture for Telecommunication Customer Churn Prediction",
            authors: [
              "Rounak Agrawal",
              "Rudra Prasad Sahu",
              "Sahil Kumar Lenka",
              "Sunit Kumar Pradhan",
              "Arnapurna Panda",
            ],
            emails: [
              "rounakagrawal335@gmail.com",
              "sahurudraprasad18iter@gmail.com",
              "sahilkumarlenka06@gmail.com",
              "sunitpradhan89@gmail.com",
              "arnapurnapanda@soa.ac.in",
            ],
          },
          {
            serialNumber: 12,
            paperId: "410",
            title:
              "Explainable AI-Enabled Big Data Analytics for Early Prediction of Chronic Diseases Using Multimodal Healthcare Records",
            authors: ["Roopasree A"],
            emails: ["roopaece91@gmail.com"],
          },
          {
            serialNumber: 13,
            paperId: "399",
            title:
              "A Multiprocessing and Multithreading Framework for Real-Time FPGA Receiver Monitoring and Data Recording",
            authors: [
              "Tanvi Bhadauria",
              "Vineet Kumar",
              "Jyoti Mansukhani",
              "K. Kamini Maheswari",
            ],
            emails: [
              "tanvibhadauria2511@gmail.com",
              "soni.vineet0248@gov.in",
              "mjyothi.drdl@gov.in",
              "kkmaheswari.drdl@gov.in",
            ],
          },
        ],
      },
      {
        id: "sensors-and-devices",
        name: "Sensors and Devices",
        papers: [
          {
            serialNumber: 1,
            paperId: "125",
            title:
              "Fringing-Field Capacitive Impedance Sensing for Rapid Seed Viability Assessment",
            authors: ["Anamika Lata", "Brajesh Kumar", "Praveen Maurya"],
            emails: [
              "anamikalata20@gmail.com",
              "brajesh.nitrkl@gmail.com",
              "praveenec1077@gmail.com",
            ],
          },
          {
            serialNumber: 2,
            paperId: "132",
            title: "IoT-Based Smart Traffic Controller for Hilly Blind Curves",
            authors: [
              "Krosuri Lakshmi Revathi",
              "Krishna Puppala",
              "Sunkara Jnanesh",
              "Chilukuri Subhash",
            ],
            emails: [
              "lakshmirevathi@vrsiddhartha.ac.in",
              "kartikeyapuppala@gmail.com",
              "jnanesh.sunkara@gmail.com",
              "subhashbrahmajich1@gmail.com",
            ],
          },
          {
            serialNumber: 3,
            paperId: "145",
            title:
              "AI-Driven IoT Smart Learning Framework for Enhancing Engineering Education and Skill Development",
            authors: [
              "Shrikant Upadhyay",
              "N. Indumathi",
              "V. Radhika Devi",
              "Partha Paul",
              "Binod Kumar",
              "Malekadi Vishwanath Reddy",
              "Aditi Upadhyay",
            ],
            emails: [
              "shrikant.upadhay@mlrit.ac.in",
              "induarivu27@gmail.com",
              "headiqac@mlrinstitutions.ac.in",
              "ppaul@bitmesra.ac.in",
              "bit.binod15@gmail.com",
              "23r21a04g4@mlrit.ac.in",
              "sweetcadit@gmail.com",
            ],
          },
          {
            serialNumber: 4,
            paperId: "236",
            title:
              "Adaptive MAC Performance Analysis in Dense Wireless Networks (corrected submission)",
            authors: ["Fatima Pathan", "Anna Marie", "Sumit Chakravarty"],
            emails: [
              "fatima.khan8030@gmail.com",
              "ajame139@students.kennesaw.edu",
              "schakra2@kennesaw.edu",
            ],
          },
          {
            serialNumber: 5,
            paperId: "242",
            title:
              "Full-Wave Rectifier with Booster Circuit Design for Piezoelectric Energy Harvesting in Underground Mine Safety Applications",
            authors: ["Richa Mishra"],
            emails: ["richa@bitmesra.ac.in"],
          },
          {
            serialNumber: 6,
            paperId: "247",
            title:
              "An Extensive Review of Federated Learning for Future-Oriented Smart Agriculture: Architectures, Applications, Challenges, and Future Directions",
            authors: [
              "Binod Kumar",
              "Sanjay Mahto",
              "Kumar Amrendra",
              "Partha Paul",
            ],
            emails: [
              "bit.binod15@gmail.com",
              "research.sanjaykumarmahto@gmail.com",
              "anshu.amrendra@gmail.com",
              "ppaul@bitmesra.ac.in",
            ],
          },
          {
            serialNumber: 7,
            paperId: "249",
            title:
              "Load Monitoring and Automatic Power Factor Correction System for Smart Grid Applications",
            authors: ["Buvanesan K"],
            emails: ["buvanesan890@gmail.com"],
          },
          {
            serialNumber: 8,
            paperId: "259",
            title:
              "Development of a Wireless Multi-Relay Communication System for Coal Mine Safety Application",
            authors: ["Richa Mishra"],
            emails: ["richa@bitmesra.ac.in"],
          },
          {
            serialNumber: 9,
            paperId: "269",
            title:
              "TCAD-Based Investigation of GaN HEMTs for High-Efficiency Class-D Power Amplifier Applications",
            authors: [
              "Srishti Kumari",
              "Khushi",
              "Aniruddha Dey",
              "Payal Bhardwaj",
              "Mahendra Kumar Das",
            ],
            emails: [
              "btech60002.24@bitmesra.ac.in",
              "btech60009.24@bitmesra.ac.in",
              "btech600115.24@bitmesra.ac.in",
              "payalbhardwaj@bitmesra.ac.in",
              "mahe@bitmesra.ac.in",
            ],
          },
          {
            serialNumber: 10,
            paperId: "271",
            title:
              "Sensing and Optimization of Energy-Carbon Equivalent Factors for Industrial Park",
            authors: ["Chandrasekar Perumal"],
            emails: ["drchandrasekar@veltech.edu.in"],
          },
          {
            serialNumber: 11,
            paperId: "272",
            title:
              "Temporal Dynamics of Air Quality in Ludhiana, India: Integrating Remote Sensing, GIS, and Residue Burning Analysis",
            authors: ["Kusum Lata", "Daulat Ram", "Mohit Arora"],
            emails: [
              "verma.kusum91@gmail.com",
              "daulat.e13701@cumail.in",
              "mohitarora.prsc@gmail.com",
            ],
          },
          {
            serialNumber: 12,
            paperId: "310",
            title:
              "First-Principles Investigation of a Biaxial Strain-Sensitive Fe/hBN/Fe Magnetic Tunnel Junction toward Healthcare Strain Sensor Applications",
            authors: [
              "Shagufta Parveen Asif Akhtar",
              "Santashraya Prasad",
              "Aminul Islam",
            ],
            emails: [
              "akhtarshagufta@gmail.com",
              "s.prashad@bitmesra.ac.in",
              "aminulislam@bitmesra.ac.in",
            ],
          },
          {
            serialNumber: 13,
            paperId: "330",
            title:
              "Theoretical Analysis of Graphene-Based Terahertz Photodetectors via Plasmonic, Photo-Thermoelectric, and Advanced Kubo Transport Mechanisms",
            authors: [
              "Yash Siriah",
              "Kanak Bajaj",
              "Anjali Kumari",
              "Rajesh Kumar Lal",
              "Mahendra Kumar Das",
            ],
            emails: [
              "btech60154.23@bitmesra.ac.in",
              "btech60151.23@bitmesra.ac.in",
              "btech60149.23@bitmesra.ac.in",
              "rklal@bitmesra.ac.in",
              "mahe@bitmesra.ac.in",
            ],
          },
          {
            serialNumber: 14,
            paperId: "391",
            title:
              "A Mechanically Coupled Annular Support Beam MEMS Touch Mode Capacitive Pressure Sensor with Accurate Low-Pressure Measurement with Circular Silicon Diaphragm Structure",
            authors: ["Shabana S", "Sumit Jindal"],
            emails: [
              "shabana.s2025@vitstudent.ac.in",
              "sumit.jindal@vit.ac.in",
            ],
          },
          {
            serialNumber: 15,
            paperId: "229",
            title:
              "Development of a Smart and Scalable IoT Architecture using ESP32 and LoRa for Remote Health Surveillance and Cloud-Enabled Data Management",
            authors: [
              "Sudhakar Ajmera",
              "Mudavath Raju Naik",
              "Sangeetha Kumari",
              "Maddoori Vijay Bharath",
              "Macha Sandhya Rani",
            ],
            emails: [
              "ajmera.sudhakar@gmail.com",
              "rajunaik@mlrinstitutions.ac.in",
              "kumarisangeetha789@gmail.com",
              "vijaybharathmaddoori@gmail.com",
              "sandhyaranimacha2193@gmail.com",
            ],
          },
          {
            serialNumber: 16,
            paperId: "123",
            title:
              "Digital Twin-Based Functional Safety Evaluation of LifeLink: A Multi-Sensor AI Assisted Vehicle Emergency Response System",
            authors: [
              "Aryan Jumde",
              "Dr. Sharvari Deshmukh",
              "Tintu Philip",
              "Samiha Khan",
              "Ashwini Agashe",
            ],
            emails: [
              "jumdearyan7@gmail.com",
              "deshmukhsc_1@rknec.edu",
              "philipte@rknec.edu",
              "khansm@rknec.edu",
              "agashear@rknec.edu",
            ],
          },
        ],
      },
      {
        id: "signal-image-processing",
        name: "Signal & Image Processing",
        papers: [
          {
            serialNumber: 1,
            paperId: "144",
            title:
              "Permutation Driven Reversible Image Watermarking Using a Multi-Cover Averaging Strategy",
            authors: ["Ande Bharghav", "Dola Sundeep", "Ramakrishna Vadlamudi"],
            emails: [
              "bhargav.chanti@gmail.com",
              "sundeepdola@gmail.com",
              "ramavsd@gmail.com",
            ],
          },
          {
            serialNumber: 2,
            paperId: "148",
            title:
              "Multi-Level Medical Image Encryption Using Chaotic Systems for Telemedicine Purposes",
            authors: ["Pallavi Bharti"],
            emails: ["pallavismit2013@gmail.com"],
          },
          {
            serialNumber: 3,
            paperId: "213",
            title:
              "Intelligent Cybersecurity for the Internet of Things: An AI-Based Adaptive Model and Landscape Analysis",
            authors: ["Hareshwar Prasad"],
            emails: ["hprasad@bitmesra.ac.in"],
          },
          {
            serialNumber: 4,
            paperId: "218",
            title:
              "EEG Source Localization using MUSIC and Weighted Peak Fusion Algorithm",
            authors: ["Geetha P", "Satyasai Jagannath Nanda"],
            emails: ["geethap@bitmesra.ac.in", "sjnanda.ece@mnit.ac.in"],
          },
          {
            serialNumber: 5,
            paperId: "239",
            title:
              "Prediction of Vehicle Detection and Traffic Sign Optimization for Real-Time Traffic Monitoring Using Deep Learning",
            authors: [
              "Kummari Thirumala Raju",
              "Areddy VishnuVardhan Reddy",
              "ACK Sathish",
              "Kiran Kumar Raju",
              "Saifullah Saifullah",
              "Vikram Singh",
            ],
            emails: [
              "2300031248@kluniversity.in",
              "2300032846@kluniversity.in",
              "2300060031@kluniversity.in",
              "2300060004@kluniversity.in",
              "2300060015@kluniversity.in",
              "vikramsingh@kluniversity.in",
            ],
          },
          {
            serialNumber: 6,
            paperId: "244",
            title:
              "An Empirical Evaluation of LSTM Models for NBA Player Scoring Prediction",
            authors: [
              "Dabbara Prashanth",
              "Arvind Kumar",
              "Mishri Bhavsar",
              "Mallikarjun Aralimarad",
              "Anand H. Unibhavi",
              "Mahesh Chandra",
            ],
            emails: [
              "prashanthnaidu2003@gmail.com",
              "arvind9835@gmail.com",
              "23bec022@nirmauni.ac.in",
              "mcaralimarad@gmail.com",
              "anandhu.rampur@gmail.com",
              "shrotriya69@gmail.com",
            ],
          },
          {
            serialNumber: 7,
            paperId: "268",
            title:
              "TraffiSense: Edge-AI Based Traffic Behavior Monitoring in Unstructured Environments",
            authors: ["Pallavi Nayak"],
            emails: ["pallavinayak534@gmail.com"],
          },
          {
            serialNumber: 8,
            paperId: "273",
            title: "CNN-Based Image Denoising Under Multiple Noise Conditions",
            authors: [
              "Prem Prakash",
              "Gauri Shanker Gupta",
              "Deep Shekhar Acharya",
              "Deepak Kumar",
              "Pankaj Mishra",
              "Vijay Kumar Jha",
            ],
            emails: [
              "pprakash@bitmesra.ac.in",
              "gaurishankergupta@bitmesra.ac.in",
              "dsacharya@bitmesra.ac.in",
              "deepak.ee@mnit.ac.in",
              "pankajmishra@bitmesra.ac.in",
              "vkjha@bitmesra.ac.in",
            ],
          },
          {
            serialNumber: 9,
            paperId: "287",
            title:
              "Hybrid Adaptive Thresholding for Odia Text Extraction From Degraded Documents",
            authors: [
              "Urbi Purohit",
              "Adarsh Nayak",
              "Priyansu Patra",
              "Mamata P. Wagh",
            ],
            emails: [
              "urbipurohit7@gmail.com",
              "adarshnayaktkd2004@gmail.com",
              "priyansupatra100@gmail.com",
              "mamatacse7@gmail.com",
            ],
          },
          {
            serialNumber: 10,
            paperId: "296",
            title:
              "Direct Cognitive Dataset Acquisition Using Neuromorphic Quantum Deep Learning Brain-Computer Intelligence Framework",
            authors: [
              "Gitanjali Gupta",
              "Sumanshu Jindal",
              "Abhishek Kumar",
              "Vijay Garg",
            ],
            emails: [
              "gitagupta32@gmail.com",
              "sumanshujindal01@gmail.com",
              "abhishek28mca@gmail.com",
              "vijay.garg@lpu.co.in",
            ],
          },
          {
            serialNumber: 11,
            paperId: "303",
            title:
              "Fractional-Order PID Control of a 2-DOF Gimbal System for Imaging Payload Stabilization",
            authors: [
              "Subham Kumar",
              "Tanish Samir",
              "Brajesh Kumar",
              "Sudhansu Kumar Mishra",
              "Prateem Pan",
              "Vikash Kumar Gupta",
            ],
            emails: [
              "mishrasubham0026@gmail.com",
              "tanishsamir81835@gmail.com",
              "brajesh_1821ee02@iitp.ac.in",
              "sudhansumishra@bitmesra.ac.in",
              "prateempan@bitmesra.ac.in",
              "vikashkg@niamt.ac.in",
            ],
          },
          {
            serialNumber: 12,
            paperId: "311",
            title:
              "Advanced Driver Assistance Systems using Embedded Vision and Sensor Fusion for Low-Cost Vehicle",
            authors: [
              "Sutapa Mondal",
              "Monoswini Dey",
              "Aditya Pandey",
              "Ritesh Kumar Upadhyay",
              "Neela Chattoraj",
              "Richa Mishra",
            ],
            emails: [
              "smondal@bitmesra.ac.in",
              "deymonoswini@gmail.com",
              "aditya.pandey11d@gmail.com",
              "ritesh.upadhyay@bitmesra.ac.in",
              "nchattoraj@bitmesra.ac.in",
              "richa@bitmesra.ac.in",
            ],
          },
          {
            serialNumber: 13,
            paperId: "323",
            title:
              "Lightweight CNN Model for Animal Identification Using Edge Device",
            authors: ["Smrutipragya Panda"],
            emails: ["phdec10051.25@bitmesra.ac.in"],
          },
          {
            serialNumber: 14,
            paperId: "328",
            title:
              "Interpretable Brain Tumor Segmentation Using a 2D U-Net and Gradient-Based Explainability",
            authors: ["Bhola Mahto", "Manish Kumar Pandey"],
            emails: [
              "bholamahto3532@gmail.com",
              "manishkpandey@bitmesra.ac.in",
            ],
          },
          {
            serialNumber: 15,
            paperId: "349",
            title:
              "Deep Learning Based Enhancement of Chest X-Ray Images: A U-Net Approach with Synthetic Degradation Training",
            authors: ["Sanchita Kiran"],
            emails: ["sanchitakiran08@gmail.com"],
          },
          {
            serialNumber: 16,
            paperId: "350",
            title:
              "Enhanced Edge Intelligence-Based Vein Detection for Phlebotomy",
            authors: ["Harsh Ranjan", "Richa Verma"],
            emails: ["ied10008.21@bitmesra.ac.in", "rv7392@srmist.edu.in"],
          },
          {
            serialNumber: 17,
            paperId: "352",
            title:
              "A Novel Computational Algorithmic Approach for Much Faster, Reliable and Cost-Effective Neurological Disease Prediction",
            authors: ["Abhisek Acharya"],
            emails: ["Abhisekacharya17@gmail.com"],
          },
          {
            serialNumber: 18,
            paperId: "356",
            title:
              "Hybrid Feature-Based Gradient Boosting Network for Automated White Blood Cell Classification",
            authors: ["Dabbara Prashanth", "Arvind Kumar", "Mahesh Chandra"],
            emails: [
              "prashanthnaidu2003@gmail.com",
              "arvind9835@gmail.com",
              "shrotriya69@gmail.com",
            ],
          },
          {
            serialNumber: 19,
            paperId: "415",
            title:
              "ML-Based Risk Stratification for Cardiovascular Diseases Using Logistic Regression",
            authors: [
              "Vasu Watts",
              "Nikhil",
              "Shishank",
              "Kusum Lata",
              "Ayush Negi",
            ],
            emails: [
              "vwatts.archive@gmail.com",
              "nikhil965890@gmail.com",
              "shishankvashisth484@gmail.com",
              "verma.kusum91@gmail.com",
              "ayushnegi05885@gmail.com",
            ],
          },
          {
            serialNumber: 20,
            paperId: "417",
            title:
              "A Multi-Pooling BioClinicalBERT Framework with Logistic Regression for Robust Medical Dialogue Act Classification",
            authors: ["Hema G", "Soubraylu Sivakumar"],
            emails: ["hc3425@srmist.edu.in", "sivas.postbox@gmail.com"],
          },
          {
            serialNumber: 21,
            paperId: "418",
            title:
              "Design of Regional Graph Mamba Models for Scribble-based Cardiac Image Segmentation",
            authors: [
              "Mohammad Jazbi",
              "Rajesh Kumar Swain",
              "Mohit Sharma",
              "Satyasai Jagannath Nanda",
            ],
            emails: [
              "mohammadjazbi007@gmail.com",
              "rajeshkumarswain1976@gmail.com",
              "2024rec9074@mnit.ac.in",
              "sjnanda.ece@mnit.ac.in",
            ],
          },
          {
            serialNumber: 22,
            paperId: "130",
            title:
              "Amodal Weed Segmentation Using Synthetic Occlusion and Swin Transformer Networks",
            authors: ["Khadija Kaeed Zoher", "Vaibhav Dhore"],
            emails: ["khadijakbhinderwala@gmail.com", "vddhore@ce.vjti.ac.in"],
          },
          {
            serialNumber: 23,
            paperId: "286",
            title:
              "Robust Multi-Task Stuttering Assessment Using a Hybrid CNN–LSTM Network with MFCC Features and Speech Data Augmentation",
            authors: ["Afrin Alam"],
            emails: ["phdcs10055.23@bitmesra.ac.in"],
          },
        ],
      },
    ],
  },
  // Programme Schedule page
  programmeSchedule: {
    title: "Programme Schedule | ICCoSD-26",
    description:
      "Complete two-day programme schedule, online Zoom and Google Meet joining links, keynote & invited talks, parallel technical sessions, and valedictory function for ICCoSD-2026 (17–18 December 2026).",
    heroTitle: "Programme Schedule",
    heroSubtitle: "ICCoSD-2026 | 17–18 December 2026 | BIT Mesra, Ranchi",
    heroImage: "/hero-conference.png",
    heroImageUrlMobile: "/hero-conference-mobile.png",
    overviewTitle: "Conference Programme Overview",
    overviewBody:
      "International Conference on Communication and Smart Devices (ICCoSD-2026) — “From Silicon to Intelligence”, organized by the Department of Electronics and Communication Engineering, Birla Institute of Technology, Mesra, Ranchi, India.",
    days: [
      {
        id: "day-1",
        shortLabel: "Day 1: 17 Dec",
        title: "Day 1: Thursday, 17 December 2026",
        venues: [
          "ECE Seminar Room, Main Building",
          "Signal Processing Lab ECE, Main Building",
          "Seminar Hall-II, R&D Building",
        ],
        mainEvents: [
          {
            time: "09:00 AM",
            event:
              "Conference registration and delegates welcome (Venue: CAT Hall, BIT Mesra)",
            meetingUrl: null as string | null,
          },
          {
            time: "10:00–10:05 AM",
            event:
              "Conference inauguration – arrival of dignitaries, institute prayer, lighting of ceremonial lamp and felicitation",
            meetingUrl:
              "https://us06web.zoom.us/j/83328913771?pwd=e0MFebQAWpm3ukh3OrkhnxkFKAUjjl.1",
          },
          {
            time: "10:05–10:35 AM",
            event:
              "Welcome address and conference overview by Convenor, ICCoSD-2026; remarks by Head, ECE; address by Dean, FA; address by Chief Guest; address by Guest of Honour",
            meetingUrl: null as string | null,
          },
          {
            time: "10:40–10:45 AM",
            event:
              "Release of Conference Souvenir; Vote of thanks; National anthem",
            meetingUrl: null as string | null,
          },
          {
            time: "10:45 AM",
            event: "High tea (Venue: CAT Hall)",
            meetingUrl: null as string | null,
          },
          {
            time: "11:00 AM",
            event:
              "Plenary talk by Dr. Haruyuki Hiratani – CEO, Takasago Fluidic Systems, Takasago Electric, Japan (Venue: CAT Hall, BIT Mesra)",
            meetingUrl: null as string | null,
          },
          {
            time: "12:00 PM",
            event:
              "Keynote talk by Dr. Jyoti Mansukhani, Technology Director, Directorate of Range Systems, DRDL, Hyderabad (Venue: CAT Hall, BIT Mesra)",
            meetingUrl: null as string | null,
          },
          {
            time: "01:15 PM",
            event: "Lunch break (Venue: IGH)",
            meetingUrl: null as string | null,
          },
          {
            time: "2:30 PM",
            event:
              "Invited talk 1 by Prof. Tapan K. Gandhi, Dept. of Electrical Engineering, Indian Institute of Technology, Delhi",
            meetingUrl:
              "https://us06web.zoom.us/j/83328913771?pwd=e0MFebQAWpm3ukh3OrkhnxkFKAUjjl.1",
          },
          {
            time: "4:30 PM",
            event:
              "Invited talk 2 by Prof. Juan Rafael Orozco-Arroyave, School of Engineering, Universidad de Antioquia, Medellín, Colombia",
            meetingUrl:
              "https://us06web.zoom.us/j/83328913771?pwd=e0MFebQAWpm3ukh3OrkhnxkFKAUjjl.1",
          },
        ],
        parallelSessionsId: "day-1-parallel-sessions",
        parallelSessionsTitle: "Parallel Technical Sessions",
        parallelBlocks: [
          {
            breakBefore: null as string | null,
            sessions: [
              {
                track: "VLSI & Embedded Systems",
                meetUrl: "https://meet.google.com/nsj-zrxc-uwz",
              },
              {
                track: "Signal & Image Processing",
                meetUrl: "https://meet.google.com/xdk-nhxa-ggx",
              },
              {
                track: "Next Generation Communication Systems",
                meetUrl: "https://meet.google.com/tbk-txzw-gxx",
              },
            ],
            slots: [
              {
                time: "03:30 PM",
                papers: ["ICCoSD 002", "ICCoSD 130", "ICCoSD 304"],
              },
              {
                time: "03:42 PM",
                papers: ["ICCoSD 231", "ICCoSD 144", "ICCoSD 139"],
              },
              {
                time: "03:54 PM",
                papers: ["ICCoSD 232", "ICCoSD 148", "ICCoSD 150"],
              },
              {
                time: "04:06 PM",
                papers: ["ICCoSD 235", "ICCoSD 311", "ICCoSD 152"],
              },
              {
                time: "04:18 PM",
                papers: ["ICCoSD 253", "ICCoSD 418", "ICCoSD 399"],
              },
            ],
          },
          {
            breakBefore: "Tea Break",
            sessions: [
              {
                track: "Sensors and Devices",
                meetUrl: "https://meet.google.com/nsj-zrxc-uwz",
              },
              {
                track: "Next Generation Communication Systems",
                meetUrl: "https://meet.google.com/xdk-nhxa-ggx",
              },
              {
                track: "Signal & Image Processing",
                meetUrl: "https://meet.google.com/tbk-txzw-gxx",
              },
            ],
            slots: [
              {
                time: "05:30 PM",
                papers: ["ICCoSD 123", "ICCoSD 177", "ICCoSD 239"],
              },
              {
                time: "05:42 PM",
                papers: ["ICCoSD 125", "ICCoSD 298", "ICCoSD 323"],
              },
              {
                time: "05:54 PM",
                papers: ["ICCoSD 132", "ICCoSD 122", "ICCoSD 244"],
              },
              {
                time: "06:06 PM",
                papers: ["ICCoSD 236", "ICCoSD 354", "ICCoSD 268"],
              },
            ],
          },
        ],
        closingSectionId: "day-1-evening",
        closingSectionTitle: "Evening Programme",
        closingEvents: [
          {
            time: "06:30 PM",
            event: "Cultural programme (Venue: CAT Hall, BIT Mesra)",
            meetingUrl: null as string | null,
          },
          {
            time: "07:30 PM",
            event: "Gala Dinner (Venue: IGH, BIT Mesra)",
            meetingUrl: null as string | null,
          },
        ],
      },
      {
        id: "day-2",
        shortLabel: "Day 2: 18 Dec",
        title: "Day 2: Friday, 18 December 2026",
        venues: [
          "ECE Seminar Room, Main Building",
          "Signal Processing Lab ECE Dept., Main Building",
          "Seminar Hall-II, R&D Building",
        ],
        mainEvents: [
          {
            time: "10:00 AM",
            event:
              "Invited talk 3 by Dr. Satyasai Jagannath Nanda, Dept. of Electronics and Communication Engineering, Malaviya National Institute of Technology (MNIT) Jaipur (Venue: Seminar Hall-II, R&D Building)",
            meetingUrl: null as string | null,
          },
          {
            time: "11:00 AM",
            event: "Tea break",
            meetingUrl: null as string | null,
          },
          {
            time: "11:15 AM",
            event:
              "Invited talk 4 by Dr. Aatmesh Shrivastava, Dept. of Electrical and Computer Engineering, Northeastern University, Boston, Massachusetts, United States",
            meetingUrl:
              "https://us06web.zoom.us/j/83328913771?pwd=e0MFebQAWpm3ukh3OrkhnxkFKAUjjl.1",
          },
          {
            time: "01:30 PM",
            event: "Lunch break (Venue: IGH)",
            meetingUrl: null as string | null,
          },
          {
            time: "02:30 PM",
            event:
              "Invited talk 5 by Prof. Alexander Kocian, Department of Engineering (DIING), University of Basilicata, Italy",
            meetingUrl:
              "https://us06web.zoom.us/j/83328913771?pwd=e0MFebQAWpm3ukh3OrkhnxkFKAUjjl.1",
          },
        ],
        parallelSessionsId: "day-2-parallel-sessions",
        parallelSessionsTitle: "Parallel Technical Sessions",
        parallelBlocks: [
          {
            breakBefore: null as string | null,
            sessions: [
              {
                track: "VLSI & Embedded Systems",
                meetUrl: "https://meet.google.com/mxi-jqpz-ujc",
              },
              {
                track: "Next Generation Communication Systems",
                meetUrl: "https://meet.google.com/upd-btez-zui",
              },
              {
                track: "Sensors and Devices",
                meetUrl: "https://meet.google.com/tds-zrbb-aqi",
              },
            ],
            slots: [
              {
                time: "12:15 PM",
                papers: ["ICCoSD 254", "ICCoSD 358", "ICCoSD 229"],
              },
              {
                time: "12:27 PM",
                papers: ["ICCoSD 305", "ICCoSD 387", "ICCoSD 145"],
              },
              {
                time: "12:39 PM",
                papers: ["ICCoSD 306", "ICCoSD 158", "ICCoSD 242"],
              },
              {
                time: "12:51 PM",
                papers: ["ICCoSD 307", "ICCoSD 410", "ICCoSD 247"],
              },
              {
                time: "1:03 PM",
                papers: ["ICCoSD 308", "ICCoSD 273", "ICCoSD 249"],
              },
              {
                time: "1:15 PM",
                papers: ["ICCoSD 286", "ICCoSD 287", "ICCoSD 259"],
              },
            ],
          },
          {
            breakBefore: "Lunch break",
            sessions: [
              {
                track: "Sensors and Devices",
                meetUrl: "https://meet.google.com/mxi-jqpz-ujc",
              },
              {
                track: "Signal & Image Processing",
                meetUrl: "https://meet.google.com/upd-btez-zui",
              },
              {
                track: "Signal & Image Processing",
                meetUrl: "https://meet.google.com/tds-zrbb-aqi",
              },
            ],
            slots: [
              {
                time: "03:30 PM",
                papers: ["ICCoSD 269", "ICCoSD 296", "ICCoSD 352"],
              },
              {
                time: "03:42 PM",
                papers: ["ICCoSD 271", "ICCoSD 303", "ICCoSD 356"],
              },
              {
                time: "03:54 PM",
                papers: ["ICCoSD 272", "ICCoSD 213", "ICCoSD 415"],
              },
              {
                time: "04:06 PM",
                papers: ["ICCoSD 310", "ICCoSD 328", "ICCoSD 417"],
              },
              {
                time: "04:18 PM",
                papers: ["ICCoSD 330", "ICCoSD 349", "ICCoSD 218"],
              },
              {
                time: "04:30 PM",
                papers: ["ICCoSD 391", "ICCoSD 350", ""],
              },
            ],
          },
        ],
        closingSectionId: "valedictory-function",
        closingSectionTitle: "Valedictory Function",
        closingEvents: [
          {
            time: "04:45–05:45 PM",
            event:
              "Arrival of dignitaries; Institute Prayer; Felicitation; welcome address by Convener; address by Chairman Head, ECE; address by Chief Guest, address by Guest of Honour; vote of thanks; certificate distribution; National anthem",
            meetingUrl: null as string | null,
          },
          {
            time: "05:45 PM",
            event: "High tea (Venue: Seminar Hall-II, R&D Building)",
            meetingUrl: null as string | null,
          },
          {
            time: "06:00 PM",
            event: "Group photograph (Location: Seminar Hall-II, R&D Building)",
            meetingUrl: null as string | null,
          },
        ],
      },
    ],
  },
} as const;
