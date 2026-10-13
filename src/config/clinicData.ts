export interface Treatment {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  details: string[];
  duration: string;
  suitability: string;
  icon: "check" | "sparkles" | "shield" | "activity" | "smile" | "layers";
}

export interface ClinicConfig {
  name: string;
  shortName: string;
  tagline: string;
  subtitle: string;
  heroHeadline: string;
  heroSubheadline: string;
  
  // Notice Banner
  demoNotice: {
    enabled: boolean;
    badgeText: string;
    message: string;
    callout: string;
  };

  // Editable Contact Placeholders
  contact: {
    addressLine1: string;
    addressLine2: string;
    cityStateZip: string;
    googleMapsSearchUrl: string;
    googleMapsEmbedQuery: string;
    phoneDisplay: string;
    phoneRaw: string; // tel: protocol link
    whatsappDisplay: string;
    whatsappRaw: string; // wa.me link
    email: string;
    emergencyNote: string;
  };

  // Opening Hours
  hours: {
    day: string;
    hours: string;
    status: "open" | "limited" | "closed";
  }[];

  // Core Pillars of Patient Care
  experiencePillars: {
    title: string;
    summary: string;
    detail: string;
    icon: string;
  }[];

  // Treatments Catalog
  treatments: Treatment[];

  // About Clinic Details
  about: {
    heading: string;
    subheading: string;
    storyParagraphs: string[];
    values: {
      label: string;
      desc: string;
    }[];
    clinicianPlaceholderNote: string;
  };
}

export const clinicData: ClinicConfig = {
  name: "AP Dental Care",
  shortName: "AP Dental",
  tagline: "Thoughtful Dentistry for Enduring Smiles",
  subtitle: "Modern clinical excellence delivered with warmth, dignity, and gentle precision.",
  heroHeadline: "Gentle, modern dental care crafted around your comfort.",
  heroSubheadline:
    "Experience unhurried dentistry in a tranquil, light-filled environment. From preventive wellness to smile transformations, our focus is your lifelong oral health.",

  demoNotice: {
    enabled: true,
    badgeText: "Website Concept Demo",
    message: "This is a customized presentation demo designed for AP Dental Care.",
    callout: "All addresses, telephone numbers, and staff names are editable placeholders ready to be tailored to your clinic.",
  },

  contact: {
    addressLine1: "[124 Healthcare Boulevard, Suite 300]",
    addressLine2: "[Wellness Pavilion, Central District]",
    cityStateZip: "[City, State / Postal Code - Editable Placeholder]",
    googleMapsSearchUrl: "https://maps.google.com/?q=Dental+Clinic+Central+District",
    googleMapsEmbedQuery: "Dental+Clinic",
    phoneDisplay: "+1 (555) 234-5678",
    phoneRaw: "+15552345678",
    whatsappDisplay: "+1 (555) 234-5678",
    whatsappRaw: "15552345678",
    email: "reception@apdentalcare.example.com",
    emergencyNote: "Urgent dental discomfort? Call us directly for same-day triage guidance.",
  },

  hours: [
    { day: "Monday – Thursday", hours: "08:30 AM – 06:00 PM", status: "open" },
    { day: "Friday", hours: "08:30 AM – 05:00 PM", status: "open" },
    { day: "Saturday", hours: "09:00 AM – 02:00 PM", status: "limited" },
    { day: "Sunday & Bank Holidays", hours: "Closed (Emergency on-call)", status: "closed" },
  ],

  experiencePillars: [
    {
      title: "Unhurried, Gentle Care",
      summary: "We take the time to listen, explain, and proceed only when you feel completely comfortable.",
      detail:
        "Dental anxiety is real. We use gentle numbing protocols, tranquil background atmosphere, and regular check-ins during procedures so you remain in full control.",
      icon: "heart",
    },
    {
      title: "Transparent & Honest Dialogue",
      summary: "Clear diagnostics, open discussions, and zero surprise treatments or hidden fees.",
      detail:
        "Every treatment proposal is supported by digital imaging. We explain your options, pros, cons, and costs before anything begins.",
      icon: "message-circle",
    },
    {
      title: "Strict Sterilization & Hygiene",
      summary: "Rigorous hospital-grade infection control protocols for total peace of mind.",
      detail:
        "Autoclave verification, single-use barriers, and continuous air purification maintain an immaculate, clinical-grade environment in every operatory.",
      icon: "shield-check",
    },
    {
      title: "Advanced Digital Diagnostics",
      summary: "High-definition intraoral cameras and ultra-low dose 3D imaging for pinpoint precision.",
      detail:
        "See exactly what we see. We display clear high-resolution imagery so you understand your oral health clearly and make informed choices.",
      icon: "sparkles",
    },
  ],

  treatments: [
    {
      id: "general-dentistry",
      title: "Comprehensive General Dentistry",
      category: "Preventive & Routine",
      tagline: "Proactive care to protect natural teeth for decades to come.",
      description:
        "Thorough oral examinations, periodontal health checks, digital low-radiation diagnostics, and tooth-colored composite restorations crafted to blend seamlessly.",
      details: [
        "Comprehensive dental & gum wellness mapping",
        "Bio-compatible tooth-colored fillings",
        "Bite assessment & protective night guards",
        "Gentle preventative fissure sealants",
      ],
      duration: "45 – 60 minutes",
      suitability: "Routine 6-month check-ups & early cavity restoration",
      icon: "shield",
    },
    {
      id: "teeth-cleaning",
      title: "Teeth Cleaning & Airflow Hygiene",
      category: "Preventive Hygiene",
      tagline: "Deep stain removal, plaque eradication, and gum rejuvenation.",
      description:
        "Gentle ultrasonic calculus removal paired with fine glycine air-polishing to eliminate persistent tea, coffee, and tobacco stains without scratching enamel.",
      details: [
        "Sub-gingival ultrasonic scaling",
        "Airflow stain lift technology",
        "Fluoride enamel remineralization",
        "Personalized home-care oral hygiene plan",
      ],
      duration: "45 minutes",
      suitability: "Recommended every 6 months for fresh breath & healthy gums",
      icon: "sparkles",
    },
    {
      id: "root-canal",
      title: "Gentle Root Canal Treatment",
      category: "Restorative Endodontics",
      tagline: "Relieve severe pain and save your natural tooth from extraction.",
      description:
        "Modern endodontic therapy performed with rotary instruments and precision electronic apex locators, making the procedure virtually painless and predictable.",
      details: [
        "Rapid acute pain relief & infection control",
        "Microscopic canal cleaning & bio-inert sealing",
        "Preserves your natural jawbone integrity",
        "Crowned protection for long-term strength",
      ],
      duration: "60 – 90 minutes (1-2 visits)",
      suitability: "Deep tooth decay, trauma, or persistent throbbing toothache",
      icon: "activity",
    },
    {
      id: "braces-aligners",
      title: "Braces & Clear Aligners",
      category: "Orthodontics",
      tagline: "Discreet orthodontic alignment tailored to children, teens, and adults.",
      description:
        "Whether you prefer virtually invisible removable aligner trays or traditional ceramic low-profile braces, achieve an aligned bite and confident aesthetic smile.",
      details: [
        "Digital 3D smile projection simulation",
        "Removable clear aligner trays (custom-fit)",
        "Aesthetic ceramic & tooth-toned brackets",
        "Correction of crowding, gaps, and overbites",
      ],
      duration: "Consultation: 45 min (Treatment 6–18 months)",
      suitability: "Crowded teeth, gaps, crossbites, or cosmetic smile alignment",
      icon: "smile",
    },
    {
      id: "teeth-whitening",
      title: "In-Clinic & Home Teeth Whitening",
      category: "Cosmetic Enhancement",
      tagline: "Safely illuminate your natural smile by multiple noticeable shades.",
      description:
        "Clinically supervised whitening utilizing safe, pH-balanced gels that minimize sensitivity while breaking down deep stubborn enamel discoloration.",
      details: [
        "Chairside in-clinic express brightening",
        "Custom vacuum-formed take-home trays",
        "Desensitizing enamel protection agents",
        "Long-lasting maintenance protocol",
      ],
      duration: "Chairside: 60 min | Home: 10–14 days",
      suitability: "Dull, yellowed, or discolored teeth seeking a vibrant glow",
      icon: "sparkles",
    },
    {
      id: "dental-implants",
      title: "Dental Implants & Restorations",
      category: "Permanent Tooth Replacement",
      tagline: "Permanent, rock-solid restorations that look, chew, and feel like real teeth.",
      description:
        "State-of-the-art titanium and zirconia implant posts integrated securely into the jaw, topped with hand-layered ceramic crowns tailored to your bite.",
      details: [
        "Single-tooth, multiple, and full-arch solutions",
        "Prevents jawbone resorption after tooth loss",
        "No compromise to adjacent healthy teeth",
        "Natural chewing force & enduring longevity",
      ],
      duration: "Multi-phase treatment with custom planning",
      suitability: "Missing one or more teeth, or unstable existing dentures",
      icon: "layers",
    },
  ],

  about: {
    heading: "A calm sanctuary where dentistry is personal, unhurried, and precise.",
    subheading: "Founded on the belief that a visit to the dentist should feel welcoming, respectful, and reassuring.",
    storyParagraphs: [
      "At AP Dental Care, we set out to reimagine the dental experience. Too often, clinical visits feel rushed, clinical spaces cold, and treatment decisions confusing. We designed our practice to be the complete opposite: an inviting space where natural light, thoughtful listening, and advanced clinical skill come together.",
      "Every treatment plan is bespoke. We spend time understanding your oral health history, personal lifestyle, and any past apprehensions you may carry. From the moment you step through our doors, our team works as your lifelong health partner.",
    ],
    values: [
      {
        label: "Patient Dignity",
        desc: "We respect your time and comfort, ensuring you never feel judged or pressured.",
      },
      {
        label: "Clinical Precision",
        desc: "We adhere strictly to evidence-based dental science and ongoing clinical education.",
      },
      {
        label: "Gentle Touch",
        desc: "Modern local anaesthetics and calming techniques ensure maximum comfort at every visit.",
      },
    ],
    clinicianPlaceholderNote:
      "[Clinician Bio Placeholder: Lead Dentist Dr. Placeholder (BDS, MDS - Restorative Dentistry). Update with verified qualifications and clinic registrations before official presentation.]",
  },
};
