/* ==========================================================================
   SITE CONTENT — edit text, images, links here. No layout code needs to change.
   The site is built from Akshay's own sketches (config/sketches.js, assets/sketches/).
   The only photograph is his portrait (assets/photos/akshay-*.jpg).
   ========================================================================== */
window.SITE = {
  meta: {
    title: "Akshay Adroja — Architecture & Interior Design",
  },

  brand: {
    name: "Akshay Adroja",
    tagline: "Architecture · Space Planner · Interior Designer · Material Selector",
    short: "Architecture & Interiors",
    logo: "assets/logo/aa-monogram.svg",          // AA monogram (header, footer, favicon)
  },

  nav: [
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
    { label: "Profile", href: "#profile" },
  ],

  hero: {
    // Opening banner. The sheet image is one of Akshay's sketches (assets/sketches/…).
    eyebrow: "Akshay Adroja Portfolio",
    slogan: "Every great structure begins as a precise *line*.",
    subtext: "Clear, accurate drawings for local builds and international remote projects.",
    chips: ["Local Projects", "International Remote", "CAD & Drafting", "Design Packages"],
    // Background artwork for the hero (assets/hero/). Text and the call-to-action block overlap it.
    bg: { src: "assets/hero/hero-sketchbook.webp", alt: "Architectural pencil sketch of a curved-roof building in an open sketchbook", w: 936, h: 306 },
    // Used in the About section only (the portrait is no longer repeated in the hero).
    portrait: { name: "akshay", big: 1254, alt: "Portrait of Akshay Adroja" },   // assets/photos/akshay-800.jpg + akshay-1254.jpg
  },

  links: {
    drive: "https://drive.google.com/drive/folders/1cltjgKU2eoXaCNu6QV52C-cCj590141Q?usp=sharing",
    behance: "https://www.behance.net/akshayadroja",
    linkedin: "https://www.linkedin.com/in/akshayadroja/",
    himalayas: "https://himalayas.app/@akshayadroja",
  },

  services: {
    index: "02", title: "Services",
    intro: "From first sketch to finished space — design services for residential and commercial clients.",
    list: [
      { icon: "architecture", sketch: "architecture", image: "services/architectural-design.webp", title: "Architectural Design", text: "Concept to construction drawings with a clear, buildable design language." },
      { icon: "planning", sketch: "isometric", image: "services/space-planning.webp", title: "Space Planning", text: "Efficient layouts that improve flow, light and everyday use of every room." },
      { icon: "interior", sketch: "interior", image: "services/interior-design.webp", title: "Interior Design", text: "Furniture, lighting and styling that make a space feel complete and personal." },
      { icon: "materials", sketch: "materials", image: "services/material-selection.webp", title: "Material Selection", text: "Considered finishes, textures and palettes that age well and suit your budget." },
      { icon: "residential", sketch: "furniture", image: "services/residential-design.webp", title: "Residential Design", text: "Homes, apartments and villas designed around how you actually live." },
      { icon: "commercial", sketch: "urban", image: "services/commercial-design.webp", title: "Commercial Design", text: "Offices, studios and retail spaces that support brand and productivity." },
      { icon: "viz3d", sketch: "foundations", image: "services/3d-visualization.webp", title: "3D Visualization", text: "Realistic renders so you can see and approve the design before it is built." },
    ],
  },

  // One consultation card. No pricing plans.
  consultation: {
    title: "Need Professional Design Consultation?",
    text: "Let's discuss your architecture, space planning, interior design, or material selection requirements.",
    whatsappMessage: "Hello Akshay, I visited your portfolio website and would like to discuss my architecture/interior design requirements. Could we connect?",
    emailSubject: "Design Consultation Enquiry — Portfolio Website",
    emailBody: "Hello Akshay,\n\nI visited your portfolio website and would like to discuss my architecture/interior design requirements. Could we connect?\n\nProject type:\nLocation:\nTimeline:\n\nThank you.",
  },

  about: {
    index: "03", title: "About",
    headerIntro: "The person, the practice and the way every project is approached.",
    name: "Akshay Adroja",
    role: "Architect · Space Planner · Interior Designer · Material Selector",
    // PLACEHOLDER copy below — replace with Akshay's own words, experience and education.
    lead: "I design spaces that are precise to build and a pleasure to live in.",
    paragraphs: [
      "My work connects architecture, space planning, interior design and material selection into one joined-up process — so the plan, the finishes and the final look all support each other.",
      "I work with homeowners, developers and businesses locally, and with international clients remotely, delivering clear drawings, considered design and honest guidance from the first conversation to the final detail.",
    ],
    // Facts taken from this site's own content — update if they change.
    stats: [
      { value: 4, label: "Design disciplines" },
      { value: 8, label: "Services offered" },
      { value: 2, label: "Markets — local & international" },
      { value: 1, label: "Direct point of contact" },
    ],
    motto: "Precision in every line, clarity in every space.",   // PLACEHOLDER
    pillars: {
      title: "What I do", intro: "Four disciplines, one connected process.",
      items: [
        { icon: "architecture", title: "Architecture", text: "Buildable concepts and documentation, from sketch to construction drawings." },
        { icon: "planning", title: "Space Planning", text: "Layouts that make the most of light, flow and every square metre." },
        { icon: "interior", title: "Interior Design", text: "Furniture, lighting and styling that bring a space together." },
        { icon: "materials", title: "Material Selection", text: "Finishes and textures chosen for character, durability and budget." },
      ],
    },
    approach: {
      title: "How I work", intro: "A clear, collaborative process — you always know what happens next.",
      steps: [
        { icon: "consult", title: "Listen", text: "Understand your needs, site, budget and taste." },
        { icon: "planning", title: "Plan", text: "Test layouts and flow before anything is drawn in detail." },
        { icon: "pencil", title: "Design", text: "Develop the concept into drawings and details." },
        { icon: "materials", title: "Select", text: "Choose materials, colours and finishes together." },
        { icon: "viz3d", title: "Visualize", text: "Review realistic 3D views before decisions are final." },
        { icon: "check", title: "Deliver", text: "Hand over clear, complete documents ready to build." },
      ],
    },
    markets: {
      title: "Where I work",
      items: [
        { icon: "pin", title: "Local & regional", text: "On-site visits, measurements and hands-on support for projects close to home." },
        { icon: "globe", title: "International, remotely", text: "Drafting and design delivered online, with clear communication across time zones." },
      ],
    },
    goals: {
      title: "Our goals",
      items: [
        "Win local on-site and regional projects with dependable, on-time delivery.",
        "Serve international clients with remote design across time zones.",
        "Grow a body of work that reflects past achievements and a clear future vision.",
        "Contribute real value to the market through quality and reliability.",
      ],
    },
  },

  // "Portfolio & profiles" tiles. href keys come from `links`; whatsapp/email are built from contact details.
  profiles: {
    index: "05", title: "Portfolio & Profiles",
    intro: "See more of the work, check credentials and connect on the platforms below.",
    items: [
      { icon: "linkedin", name: "LinkedIn", text: "Professional profile, experience and recommendations.", link: "linkedin" },
      { icon: "behance", name: "Behance", text: "Visual portfolio of design and architecture projects.", link: "behance" },
      { icon: "himalayas", name: "Himalayas", text: "Remote-work profile for international opportunities.", link: "himalayas" },
      { icon: "drive", name: "Google Drive", text: "The full portfolio folder with drawings and project files.", link: "drive" },
      { icon: "whatsapp", name: "WhatsApp", text: "Start a chat for quick questions and consultations.", link: "whatsapp" },
      { icon: "mail", name: "Email", text: "Send project details or a brief by email.", link: "email" },
    ],
  },

  contact: {
    index: "04", title: "Consultation & Contact",
    intro: "Let\'s discuss your architecture, space planning, interior design, or material selection requirements.",
    replyNote: "Typically replies within one working day",          // PLACEHOLDER — confirm with Akshay
    email: "adrojaakshay@gmail.com",
    // Same number as WhatsApp: one number for both calls and chat.
    phone: { label: "(+91) 88668 11778", tel: "+918866811778" },
    whatsapp: { label: "(+91) 88668 11778", number: "918866811778" },
    // Optional topic chips and timeline choices shown on the form
    topics: ["Architectural Design", "Space Planning", "Interior Design", "Material Selection", "3D Visualization", "Other"],
    timelines: ["As soon as possible", "Within 1–3 months", "3–6 months", "Just exploring"],
    // "What happens next" — PLACEHOLDER wording, edit to match Akshay's real process
    steps: [
      { title: "Share your requirements", text: "Send a message or WhatsApp with a few details about your space." },
      { title: "Discovery conversation", text: "We talk through scope, ideas, timeline and budget." },
      { title: "Proposal & next steps", text: "You receive a clear approach and the way forward." },
    ],
    // Form delivery: "mailto" opens the visitor's mail app. To receive messages directly
    // (Formspree, Web3Forms…) set formEndpoint to its URL and it will POST JSON instead.
    formEndpoint: "",
  },

  // Second screen (#profile) — tailored for recruiters, studios & job opportunities.
  jobProfile: {
    metaTitle: "Akshay Adroja — Job Market Profile",
    eyebrow: "Job Market Profile",
    headline: "Architect, CAD Drafter & *Interior* Designer ready for your team.",
    availability: "Open to Full-Time, Contract & International Remote Roles",
    resume: {
      label: "Download Resume",
      href: "assets/cv/CV_AkshayAdroja.pdf",
      fileName: "CV_AkshayAdroja.pdf",
    },
    summary: "Detail-driven architectural and interior design professional bridging concept sketching, precise CAD documentation, space planning, and material specification — prepared for both on-site studio teams and remote global workflows.",
    facts: [
      { label: "Target Roles", value: "Architect · CAD Drafter · Interior Designer" },
      { label: "Work Mode", value: "On-Site & International Remote" },
      { label: "Core Focus", value: "Residential, Commercial & Interiors" },
      { label: "Availability", value: "Immediate / Flexible Notice" },
    ],
    targetRoles: {
      index: "01",
      title: "Roles & Engagement",
      intro: "Positions and collaboration formats I am actively available for.",
      items: [
        { icon: "architecture", title: "Architectural Drafter / CAD Technician", text: "Accurate working drawings, plans, sections, elevations, and construction-ready documentation." },
        { icon: "interior", title: "Interior Designer & Space Planner", text: "Functional room layouts, furniture and lighting plans, joinery details, and finish schedules." },
        { icon: "viz3d", title: "3D Modeling & Presentation Support", text: "Clean concept models, visual boards, and client-ready presentation packages." },
        { icon: "globe", title: "Remote International Design Support", text: "Reliable drafting and design backup for studios and contractors across time zones." },
      ],
    },
    skills: {
      index: "02",
      title: "Skills & Tools",
      intro: "Practical drafting, design, and visualization capabilities for studio production.",
      groups: [
        {
          title: "Drafting & Architecture",
          items: ["2D CAD Drafting", "Construction Drawings", "Floor Plans & Elevations", "Sections & Detailing", "Space Planning", "Site Measurement & Layout"],
        },
        {
          title: "Interiors & Materials",
          items: ["Interior Concepting", "Furniture & Lighting Layout", "Material & Finish Selection", "Kitchen & Wardrobe Detailing", "Mood & Sample Boards", "BOQ / Schedule Coordination"],
        },
        {
          title: "Software & Presentation",
          items: ["AutoCAD", "SketchUp", "3D Visualization & Rendering", "Architectural Sketching", "Adobe Photoshop", "Client Presentation Decks"],
        },
      ],
    },
    value: {
      index: "03",
      title: "What I Bring to a Team",
      intro: "Built for studios, builders, and international design teams seeking dependable execution.",
      items: [
        { title: "Precision in Every Sheet", text: "Clean layer discipline, readable annotations, and buildable dimensions that reduce site confusion." },
        { title: "Concept-to-Detail Continuity", text: "Able to translate freehand sketches and client briefs straight into coordinated drawings and material palettes." },
        { title: "Versatile Project Scope", text: "Comfortable working across villas, apartments, offices, retail interiors, and renovation packages." },
        { title: "Clear Communication", text: "Structured progress updates and direct coordination via WhatsApp, email, or call across time zones." },
      ],
    },
    linksTitle: "Credentials & Work Samples",
    linksIntro: "Review full architectural drawings, design boards, and verified profiles before connecting.",
  },

  footer: { note: "© " + new Date().getFullYear() + " Akshay Adroja. All rights reserved." },
};
