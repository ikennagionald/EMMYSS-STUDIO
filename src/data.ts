import { PortfolioItem, ServiceCard, Testimonial } from "./types";

export const SERVICES: ServiceCard[] = [
  {
    id: "photography",
    title: "Photography",
    description: "Capturing details, feelings, and frozen moments in time with state-of-the-art sensory lighting and high-definition clarity.",
    iconName: "Camera",
    details: [
      {
        title: "Portrait Photography",
        items: [
          "Editorial & Fashion Portraits",
          "Professional LinkedIn Headshots",
          "Creative Studio Lighting Portraits",
          "Fine-Art Artistic Retouching"
        ]
      },
      {
        title: "Event Photography",
        items: [
          "High-Society Weddings & Receptions",
          "Corporate Galas & Networking Sumits",
          "Concert & Music Festival Coverage",
          "Anniversaries & Private Jubilees"
        ]
      },
      {
        title: "Commercial & Branding",
        items: [
          "Visual Product Spotlights",
          "Luxury Corporate Environment Shoots",
          "Social Media Content Packages",
          "E-commerce Listing Enhancement"
        ]
      }
    ]
  },
  {
    id: "videography",
    title: "Videography",
    description: "Cinematic film production, storytelling, and high-frequency movement capture that conveys deep emotional depth.",
    iconName: "Video",
    details: [
      {
        title: "Event Coverage",
        items: [
          "Complete Wedding Film Packages",
          "Highlight Reels & Sizzle Tapes",
          "Multicamera Live-Stream Setups",
          "Keynote & Corporate Presentation Recap"
        ]
      },
      {
        title: "Promotional & Commercial",
        items: [
          "Cinematic Brand Story Videos",
          "Product Advertisement Loops",
          "High-Impact Social Ad Campaigns",
          "Real Estate Aerial Video Flights"
        ]
      },
      {
        title: "Post-Production Care",
        items: [
          "Premium Hollywood Color Grading",
          "Sound FX Tuning & Master Splicing",
          "Motion Graphics & Dynamic Titles",
          "Social-First Mobile Crops (9:16)"
        ]
      }
    ]
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    description: "Elite visual identity systems, vector assets, and bespoke layout designs that differentiate your brand globally.",
    iconName: "Palette",
    details: [
      {
        title: "Brand Identity Design",
        items: [
          "Custom Signature Typography & Logos",
          "Comprehensive Brand Guideline Manuals",
          "Palette Calibration & Typographic Pairing",
          "Business Stationery Kits"
        ]
      },
      {
        title: "Marketing & Print Materials",
        items: [
          "Event Flyers & Poster Layouts",
          "Editorial Brochure & Catalog Mockups",
          "Billboard & Large Format Banner Specs",
          "Packaging & Label Engineering"
        ]
      },
      {
        title: "Digital Graphics",
        items: [
          "Interactive Social Media Templates",
          "High-converting Keynote Decks",
          "Newsletter Layout Styling",
          "SVG Icons & Custom Vector Work"
        ]
      }
    ]
  }
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "port-1",
    title: "Sovereign Light",
    category: "Portraits",
    imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600",
    description: "Studio portrait calibrating golden hour softbox gradients against dark velvet drapery.",
    aspectRatio: "aspect-[3/4]"
  },
  {
    id: "port-2",
    title: "Timeless Epilogue",
    category: "Weddings",
    imageUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600",
    description: "A candid glance of endless dedication captured in high-grain monochrome ambience.",
    aspectRatio: "aspect-square"
  },
  {
    id: "port-3",
    title: "Chroma Echoes",
    category: "Events",
    imageUrl: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=600",
    description: "High-voltage performance tracking with neon laser refraction and strobe timing mastery.",
    aspectRatio: "aspect-[16/9]"
  },
  {
    id: "port-4",
    title: "Aura of Silk",
    category: "Branding",
    imageUrl: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600",
    description: "Product spotlight highlighting tactile typography, translucent glass elements, and shadows.",
    aspectRatio: "aspect-[4/3]"
  },
  {
    id: "port-5",
    title: "Nocturnal Frame",
    category: "Videography",
    imageUrl: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=600",
    description: "Behind-the-scenes cinema lens perspective during an anamorphic lighting test.",
    aspectRatio: "aspect-[16/9]"
  },
  {
    id: "port-6",
    title: "Bespoke Vanguard",
    category: "Commercial",
    imageUrl: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=600",
    description: "Fine-fabric tailoring editorial exhibiting structure, textile depth, and subtle direct shadow offsets.",
    aspectRatio: "aspect-[3/4]"
  },
  {
    id: "port-7",
    title: "Whispering Grace",
    category: "Portraits",
    imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600",
    description: "Subtle rim lighting accentuating high-definition skin textures and soft, reflective hair details.",
    aspectRatio: "aspect-[3/4]"
  },
  {
    id: "port-8",
    title: "The Golden Union",
    category: "Weddings",
    imageUrl: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=600",
    description: "Ethereal veil dynamics flowing seamlessly in a sun-drenched historical villa garden.",
    aspectRatio: "aspect-square"
  },
  {
    id: "port-9",
    title: "Urban Cadence",
    category: "Branding",
    imageUrl: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=600",
    description: "Clean aesthetic team environment capture showing teamwork alignment in workspace ambient light.",
    aspectRatio: "aspect-[16/9]"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Genevieve Thorne",
    role: "Founder, Thorne Atelier",
    quote: "EMMYSS exceeded our expectations. The editorial photos were breathtaking, professionally delivered, and completely reimagined our digital brand experience.",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150"
  },
  {
    id: "test-2",
    name: "Marcus Vance",
    role: "Creative Lead, Zenith Records",
    quote: "The videography coverage provided by EMMYSS was phenomenal. They captured the raw, authentic energy of our event with elite sound mastery and cinematic grace.",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150"
  },
  {
    id: "test-3",
    name: "Alena Rostova",
    role: "Senior Director, Core Apparel Group",
    quote: "Working with them for our commercial graphic design and branding shoot was seamless. Their attention to detail, rapid turn-around, and gold standard execution is peerless.",
    avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=150"
  }
];

export const WHY_CHOOSE_US = [
  {
    title: "Professional Quality",
    description: "Master-level light calibration, premium color profiles, and immaculate pixel control across standard frame outputs.",
    iconName: "Award"
  },
  {
    title: "Creative Vision",
    description: "Cinematic framing, dynamic angle selection, and customized themes that tell a distinct storytelling narrative.",
    iconName: "Eye"
  },
  {
    title: "Fast Delivery",
    description: "Accelerated, prioritized editing workflows. Sneak peeks within 24 hours, full high-res galleries ahead of schedule.",
    iconName: "Zap"
  },
  {
    title: "Client Satisfaction",
    description: "One-on-one custom pre-shoot layout briefs, fluid direction alignment, and transparent feedback loops.",
    iconName: "Smile"
  },
  {
    title: "Modern Equipment",
    description: "Elite mirrorless bodies, cinema lenses, prime focal glass, dynamic stabilizers, and high-frequency drone grids.",
    iconName: "Cpu"
  },
  {
    title: "Affordable Packages",
    description: "Fully transparent tier pricing. Flexible options optimized to unleash high-end results for startups and weddings.",
    iconName: "Sliders"
  }
];
