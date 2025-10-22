import { Provider } from "@/types/provider";

export const mockProviders: Provider[] = [
  {
    id: "1",
    name: "Aisha Rahman",
    profilePhoto: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    jobTypes: ["Tailor", "Alterations"],
    shortDescription: "Experienced tailor specializing in formalwear and alterations.",
    longDescription: "With over 10 years of experience, I specialize in tailoring suits, wedding dresses, and all types of alterations. I take pride in delivering impeccable craftsmanship and ensuring every garment fits perfectly. Available for same-day alterations on request.",
    hourlyRate: 25,
    location: { city: "Manchester", postcode: "M1 2AB" },
    tags: ["wedding dresses", "suiting", "alterations", "same-day"],
    rating: 4.8,
    reviews: [
      { id: "r1", name: "Sarah Thompson", rating: 5, comment: "Aisha did an amazing job on my wedding dress! Perfect fit.", date: "2024-09-15" },
      { id: "r2", name: "James Wilson", rating: 5, comment: "Best tailor in Manchester. My suit fits like a glove.", date: "2024-08-20" }
    ],
    yearsExperience: 10,
    verified: true,
    availableNow: true,
    gallery: [
      "https://images.unsplash.com/photo-1558769132-cb1aea1f0e09?w=600",
      "https://images.unsplash.com/photo-1562137369-1a1a0bc66744?w=600"
    ],
    contactEmail: "aisha.rahman@example.com",
    phone: "+44 7700 900123"
  },
  {
    id: "2",
    name: "Marcus Johnson",
    profilePhoto: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    jobTypes: ["Plumber"],
    shortDescription: "Licensed plumber with 15 years experience in residential and commercial plumbing.",
    longDescription: "Fully licensed and insured plumber offering comprehensive plumbing services including repairs, installations, emergency call-outs, and bathroom renovations. Available 24/7 for emergencies. No job too big or small.",
    hourlyRate: 45,
    location: { city: "Birmingham", postcode: "B1 1AA" },
    tags: ["emergency", "licensed", "bathroom renovation", "leak repair"],
    rating: 4.9,
    reviews: [
      { id: "r3", name: "Emily Chen", rating: 5, comment: "Marcus fixed our burst pipe at 2am. True professional!", date: "2024-10-01" },
      { id: "r4", name: "David Brown", rating: 5, comment: "Excellent work on our bathroom renovation. Highly recommend.", date: "2024-09-10" }
    ],
    yearsExperience: 15,
    verified: true,
    availableNow: true,
    gallery: [
      "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=600",
      "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=600"
    ],
    contactEmail: "marcus.johnson@example.com",
    phone: "+44 7700 900456"
  },
  {
    id: "3",
    name: "Sofia Martinez",
    profilePhoto: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
    jobTypes: ["Electrician"],
    shortDescription: "Certified electrician for home and business electrical installations and repairs.",
    longDescription: "Qualified electrician with 12 years experience. Specializing in rewiring, EV charger installation, smart home setups, and electrical fault finding. Part P certified and fully insured. Free quotes provided.",
    hourlyRate: 40,
    location: { city: "London", postcode: "SW1A 1AA" },
    tags: ["certified", "rewiring", "EV charger", "smart home"],
    rating: 4.7,
    reviews: [
      { id: "r5", name: "Robert Green", rating: 5, comment: "Sofia installed our EV charger professionally. Great service!", date: "2024-10-05" },
      { id: "r6", name: "Lisa Wang", rating: 4, comment: "Reliable and knowledgeable. Would use again.", date: "2024-09-18" }
    ],
    yearsExperience: 12,
    verified: true,
    availableNow: false,
    gallery: [
      "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=600"
    ],
    contactEmail: "sofia.martinez@example.com"
  },
  {
    id: "4",
    name: "Ahmed Patel",
    profilePhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    jobTypes: ["Carpenter", "Handyman"],
    shortDescription: "Skilled carpenter and handyman for all your home improvement needs.",
    longDescription: "From custom furniture to kitchen fitting, I provide high-quality carpentry and general handyman services. 20+ years of experience in woodworking, home repairs, and renovations. Competitive rates and reliable service.",
    hourlyRate: 35,
    location: { city: "Leeds", postcode: "LS1 1BA" },
    tags: ["furniture", "kitchen fitting", "decking", "repairs"],
    rating: 4.6,
    reviews: [
      { id: "r7", name: "Michelle Taylor", rating: 5, comment: "Ahmed built us beautiful custom shelves. Excellent craftsmanship.", date: "2024-09-25" }
    ],
    yearsExperience: 20,
    verified: true,
    availableNow: true,
    gallery: [
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600"
    ],
    contactEmail: "ahmed.patel@example.com",
    phone: "+44 7700 900789"
  },
  {
    id: "5",
    name: "Elena Popescu",
    profilePhoto: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop",
    jobTypes: ["Cleaner", "Housekeeper"],
    shortDescription: "Professional cleaner offering residential and office cleaning services.",
    longDescription: "Thorough and reliable cleaning services for homes and offices. End of tenancy cleans, deep cleaning, regular maintenance cleaning. Eco-friendly products available. References available upon request.",
    hourlyRate: 18,
    location: { city: "Bristol", postcode: "BS1 4DJ" },
    tags: ["deep clean", "eco-friendly", "office", "residential"],
    rating: 4.9,
    reviews: [
      { id: "r8", name: "Olivia Martin", rating: 5, comment: "Elena is amazing! My house has never been so clean.", date: "2024-10-10" },
      { id: "r9", name: "Thomas Anderson", rating: 5, comment: "Very professional and thorough. Highly recommended.", date: "2024-09-30" }
    ],
    yearsExperience: 8,
    verified: true,
    availableNow: true,
    gallery: [],
    contactEmail: "elena.popescu@example.com"
  },
  {
    id: "6",
    name: "Liam O'Brien",
    profilePhoto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    jobTypes: ["Gardener", "Landscaper"],
    shortDescription: "Expert gardener and landscaper for garden design and maintenance.",
    longDescription: "Professional gardening and landscaping services including garden design, lawn care, hedge trimming, and seasonal planting. Transforming outdoor spaces for over 14 years. Free consultation and quotes.",
    hourlyRate: 30,
    location: { city: "Edinburgh", postcode: "EH1 1YZ" },
    tags: ["design", "lawn care", "hedge trimming", "landscaping"],
    rating: 4.8,
    reviews: [
      { id: "r10", name: "Claire Robertson", rating: 5, comment: "Liam transformed our garden beautifully!", date: "2024-08-15" }
    ],
    yearsExperience: 14,
    verified: true,
    availableNow: true,
    gallery: [
      "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=600",
      "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600"
    ],
    contactEmail: "liam.obrien@example.com",
    phone: "+44 7700 901234"
  },
  {
    id: "7",
    name: "Priya Sharma",
    profilePhoto: "https://images.unsplash.com/photo-1581403341630-a6e0b9d2d257?w=400&h=400&fit=crop",
    jobTypes: ["Tutor", "Music Teacher"],
    shortDescription: "Experienced piano and theory tutor for all ages and abilities.",
    longDescription: "Qualified music teacher with a degree in Music Education. Offering piano lessons and music theory tuition for beginners to advanced students. Exam preparation (ABRSM) available. Patient and encouraging teaching style.",
    hourlyRate: 35,
    location: { city: "Cambridge", postcode: "CB2 1TP" },
    tags: ["piano", "theory", "ABRSM", "all ages"],
    rating: 5.0,
    reviews: [
      { id: "r11", name: "Hannah Lewis", rating: 5, comment: "Priya is a wonderful teacher. My daughter loves her lessons!", date: "2024-10-01" },
      { id: "r12", name: "Michael Scott", rating: 5, comment: "Excellent tutor. Passed Grade 5 with distinction thanks to Priya.", date: "2024-09-12" }
    ],
    yearsExperience: 9,
    verified: true,
    availableNow: false,
    gallery: [],
    contactEmail: "priya.sharma@example.com"
  },
  {
    id: "8",
    name: "Carlos Mendes",
    profilePhoto: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop",
    jobTypes: ["Painter", "Decorator"],
    shortDescription: "Professional painter and decorator for interior and exterior projects.",
    longDescription: "Over 18 years of painting and decorating experience. Specializing in interior and exterior painting, wallpapering, and spray painting. Attention to detail and clean work guaranteed. Competitive pricing.",
    hourlyRate: 32,
    location: { city: "Liverpool", postcode: "L1 1JD" },
    tags: ["interior", "exterior", "wallpaper", "spray paint"],
    rating: 4.7,
    reviews: [
      { id: "r13", name: "Sophie Turner", rating: 5, comment: "Carlos did a fantastic job painting our living room.", date: "2024-09-28" }
    ],
    yearsExperience: 18,
    verified: true,
    availableNow: true,
    gallery: [
      "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=600"
    ],
    contactEmail: "carlos.mendes@example.com",
    phone: "+44 7700 902345"
  },
  {
    id: "9",
    name: "Yuki Tanaka",
    profilePhoto: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop",
    jobTypes: ["Hairdresser", "Barber"],
    shortDescription: "Mobile hairdresser offering cuts, color, and styling at your location.",
    longDescription: "Fully qualified hairdresser with 11 years experience. Offering mobile services including cuts, coloring, highlights, and special occasion styling. Bringing the salon experience to your home.",
    hourlyRate: 40,
    priceRange: "£30-£120",
    location: { city: "Oxford", postcode: "OX1 1BP" },
    tags: ["mobile", "color", "styling", "special occasions"],
    rating: 4.9,
    reviews: [
      { id: "r14", name: "Emma Watson", rating: 5, comment: "Yuki is fantastic! Love my new color.", date: "2024-10-08" }
    ],
    yearsExperience: 11,
    verified: true,
    availableNow: true,
    gallery: [
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600"
    ],
    contactEmail: "yuki.tanaka@example.com"
  },
  {
    id: "10",
    name: "Mohammed Ali",
    profilePhoto: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop",
    jobTypes: ["Mechanic", "Car Repair"],
    shortDescription: "Experienced mechanic for vehicle servicing, repairs, and diagnostics.",
    longDescription: "Certified mechanic with 16 years experience working on all makes and models. Services include MOT prep, servicing, diagnostics, brakes, clutch, and general repairs. Mobile service available for minor repairs.",
    hourlyRate: 50,
    location: { city: "Manchester", postcode: "M20 3LJ" },
    tags: ["MOT", "diagnostics", "mobile", "all makes"],
    rating: 4.8,
    reviews: [
      { id: "r15", name: "Daniel Kim", rating: 5, comment: "Great service and fair prices. Mohammed knows his stuff.", date: "2024-10-02" }
    ],
    yearsExperience: 16,
    verified: true,
    availableNow: true,
    gallery: [],
    contactEmail: "mohammed.ali@example.com",
    phone: "+44 7700 903456"
  },
  {
    id: "11",
    name: "Isabella Costa",
    profilePhoto: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    jobTypes: ["Personal Trainer", "Fitness Coach"],
    shortDescription: "Qualified personal trainer specializing in weight loss and strength training.",
    longDescription: "Level 3 qualified personal trainer with expertise in weight loss, strength training, and nutrition guidance. Offering 1-1 sessions and small group training. Online coaching also available.",
    hourlyRate: 45,
    location: { city: "Brighton", postcode: "BN1 1AA" },
    tags: ["weight loss", "strength", "nutrition", "online"],
    rating: 5.0,
    reviews: [
      { id: "r16", name: "Rachel Green", rating: 5, comment: "Isabella helped me lose 20kg! Couldn't have done it without her.", date: "2024-09-20" }
    ],
    yearsExperience: 7,
    verified: true,
    availableNow: true,
    gallery: [
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600"
    ],
    contactEmail: "isabella.costa@example.com"
  },
  {
    id: "12",
    name: "Oliver Hughes",
    profilePhoto: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&h=400&fit=crop",
    jobTypes: ["Photographer"],
    shortDescription: "Professional photographer for weddings, events, and portraits.",
    longDescription: "Award-winning photographer with 13 years experience. Specializing in weddings, corporate events, family portraits, and commercial photography. Packages tailored to your needs.",
    priceRange: "£300-£2000",
    location: { city: "Glasgow", postcode: "G1 1AA" },
    tags: ["weddings", "events", "portraits", "commercial"],
    rating: 4.9,
    reviews: [
      { id: "r17", name: "Jennifer Moore", rating: 5, comment: "Oliver captured our wedding day perfectly. Beautiful photos!", date: "2024-08-25" }
    ],
    yearsExperience: 13,
    verified: true,
    availableNow: false,
    gallery: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=600",
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600"
    ],
    contactEmail: "oliver.hughes@example.com",
    phone: "+44 7700 904567"
  },
  {
    id: "13",
    name: "Fatima Al-Rashid",
    profilePhoto: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=400&h=400&fit=crop",
    jobTypes: ["Accountant", "Bookkeeper"],
    shortDescription: "Chartered accountant for small businesses and self-employed professionals.",
    longDescription: "Qualified chartered accountant with 10 years experience. Services include bookkeeping, tax returns, VAT returns, payroll, and financial planning for small businesses and freelancers.",
    hourlyRate: 55,
    location: { city: "London", postcode: "EC1A 1AA" },
    tags: ["chartered", "tax", "VAT", "small business"],
    rating: 4.8,
    reviews: [
      { id: "r18", name: "Peter Johnson", rating: 5, comment: "Fatima saved me so much time and stress with my accounts!", date: "2024-10-05" }
    ],
    yearsExperience: 10,
    verified: true,
    availableNow: true,
    gallery: [],
    contactEmail: "fatima.alrashid@example.com"
  },
  {
    id: "14",
    name: "James MacLeod",
    profilePhoto: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&h=400&fit=crop",
    jobTypes: ["Roofer"],
    shortDescription: "Experienced roofer for repairs, replacement, and new installations.",
    longDescription: "Fully insured roofing specialist with 22 years experience. All types of roofing work undertaken including tiles, slates, flat roofs, guttering, and chimney repairs. Free estimates and guarantees provided.",
    hourlyRate: 42,
    location: { city: "Newcastle", postcode: "NE1 1AA" },
    tags: ["repairs", "replacement", "guttering", "insured"],
    rating: 4.7,
    reviews: [
      { id: "r19", name: "Mary Wilson", rating: 5, comment: "James fixed our roof leak quickly and professionally.", date: "2024-09-15" }
    ],
    yearsExperience: 22,
    verified: true,
    availableNow: true,
    gallery: [
      "https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?w=600"
    ],
    contactEmail: "james.macleod@example.com",
    phone: "+44 7700 905678"
  },
  {
    id: "15",
    name: "Nina Kowalski",
    profilePhoto: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop",
    jobTypes: ["Massage Therapist"],
    shortDescription: "Qualified massage therapist offering deep tissue and sports massage.",
    longDescription: "ITEC qualified massage therapist with 6 years experience. Specializing in deep tissue, sports massage, and injury rehabilitation. Available for home visits or from my treatment room.",
    hourlyRate: 50,
    location: { city: "Cardiff", postcode: "CF10 1AA" },
    tags: ["deep tissue", "sports", "rehabilitation", "mobile"],
    rating: 5.0,
    reviews: [
      { id: "r20", name: "Alex Thompson", rating: 5, comment: "Nina is brilliant. Fixed my back pain in just a few sessions.", date: "2024-10-12" }
    ],
    yearsExperience: 6,
    verified: true,
    availableNow: true,
    gallery: [],
    contactEmail: "nina.kowalski@example.com"
  }
];
