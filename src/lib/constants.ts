export const NAV_LINKS = ["About", "Expect", "Services", "Trainers", "Testimonials", "FAQ", "Contact"];

export interface ExpectItem { icon: string; title: string; desc: string }
export interface Service    { icon: string; title: string; desc: string; details: string[]; images: string[] }
export interface Trainer    { name: string; dan: string; specialization: string; achievements: string[]; initials: string; wa: string }
export interface Testimonial{ name: string; role: string; text: string; stars: number }
export interface Faq        { q: string; a: string }
export interface Social     { icon: string; href: string; label: string }

export const EXPECT_ITEMS: ExpectItem[] = [
  { icon: "verified",    title: "Expert Coaching",       desc: "Train under certified 2nd and 3rd Dan black belts with national and international competition experience." },
  { icon: "shield",      title: "Safe Environment",      desc: "Structured, age-appropriate classes with proper supervision, warm-ups, and progressive skill building." },
  { icon: "emoji_events",title: "Competition Pathways",  desc: "A clear development pathway from basics through to state, national, and international competitions." },
  { icon: "groups",      title: "Community & Family",    desc: "A welcoming club culture where students and parents become part of the EWT family for life." },
];

// Placeholder: replace image URLs with real per-class photos when available
const IMG = "https://xdqkwfljwqlpsjqiaxfs.supabase.co/storage/v1/object/public/bucket/background%20image.jpg";

export const SERVICES: Service[] = [
  {
    icon: "sports_martial_arts",
    title: "Senior Kyorugi Class",
    desc: "High-intensity competitive sparring for advanced athletes. Tournament strategy, speed drills, and elite conditioning.",
    images: [IMG, IMG, IMG],
    details: [
      "Suitable for athletes aged 15 and above with prior Taekwondo experience.",
      "Olympic-style point sparring with full protective gear — hogu, helmet, and guards.",
      "Structured periodisation: technical drills, combination attacks, counter-fighting, and live sparring.",
      "Direct competition pathway to state, national, and international tournaments.",
      "Conditioning sessions include agility ladders, plyometrics, and sparring endurance circuits.",
      "Coached by certified black belts with active national competition experience.",
    ],
  },
  {
    icon: "child_friendly",
    title: "Junior Kyorugi Class",
    desc: "Age-appropriate sparring for young fighters. Building competitive foundations with proper technique and sportsmanship.",
    images: [IMG, IMG, IMG],
    details: [
      "Designed for students aged 8 to 14 years old.",
      "Controlled contact sparring with age-appropriate protective equipment.",
      "Emphasis on footwork, distance management, and basic combination kicks.",
      "Builds confidence, discipline, and respect both inside and outside the dojang.",
      "Progressive pathway from junior club events up to state-level junior competitions.",
      "Parent observation sessions held regularly to track progress.",
    ],
  },
  {
    icon: "self_improvement",
    title: "Poomsae Class",
    desc: "Precision pattern training. Form, balance, and technical excellence — the art within the sport.",
    images: [IMG, IMG, IMG],
    details: [
      "Open to all ages and belt levels — from white belt through black belt patterns.",
      "Trains the Taegeuk series and advanced black belt Poomsae (Koryo, Keumgang, and beyond).",
      "Develops body coordination, balance, power, and precision of technique.",
      "Judged competitively on presentation, accuracy, and power — a separate discipline from sparring.",
      "Competition pathway to state and national Poomsae championships.",
      "Ideal for students who prefer the artistic and technical side of Taekwondo.",
    ],
  },
  {
    icon: "view_in_ar",
    title: "VR Taekwondo Class",
    desc: "Cutting-edge virtual reality training for immersive skill-building, reaction training, and tactical simulation.",
    images: [IMG, IMG, IMG],
    details: [
      "Uses VR headsets to simulate sparring scenarios and reaction challenges.",
      "Trains visual processing speed, decision-making, and kick timing in a safe virtual environment.",
      "Ideal supplement to physical sparring — accelerates pattern recognition and counter-reaction.",
      "Sessions are individual and coach-guided for maximum effectiveness.",
      "Suitable for all levels — beginners benefit from gamified learning, advanced athletes use it for tactical simulation.",
      "One of the few clubs in Malaysia offering VR-assisted Taekwondo training.",
    ],
  },
  {
    icon: "fitness_center",
    title: "Basic Class",
    desc: "Where every champion begins. Foundations of discipline, fitness, and core Taekwondo techniques for newcomers.",
    images: [IMG, IMG, IMG],
    details: [
      "Open to complete beginners from age 4 and above — no experience required.",
      "Covers the foundational kicks, stances, blocks, and strikes of Taekwondo.",
      "Structured belt progression system: white → yellow → green → blue → red → black.",
      "Each class includes warm-up, technique drilling, patterns (Poomsae), and cool-down.",
      "Develops physical fitness, flexibility, coordination, and mental focus.",
      "Small class sizes ensure each student receives personalised coaching attention.",
    ],
  },
];

export const TRAINERS: Trainer[] = [
  { name: "Amirul", dan: "3rd Dan", specialization: "Junior Kyorugi", achievements: ["SUKMA 2018", "MASUM 2021 Bronze", "SUKIPT 2021 Bronze"], initials: "AM", wa: "60123456789" },
  { name: "Zaqwan", dan: "2nd Dan", specialization: "Senior Kyorugi", achievements: ["National Circuit Competitor", "State Level Champion"], initials: "ZQ", wa: "60123456790" },
  { name: "Iqbal",  dan: "2nd Dan", specialization: "Poomsae",        achievements: ["National Poomsae Representative", "Regional Gold Medalist"], initials: "IQ", wa: "60123456791" },
];

export const TESTIMONIALS: Testimonial[] = [
  { name: "Sarah Lim",    role: "Parent of Junior Student",      text: "My son has grown tremendously in discipline and confidence since joining EW. The coaches genuinely care about each child's development.", stars: 5 },
  { name: "Ahmad Razif",  role: "Parent of Two Students",        text: "Both my children train here. The structured program and experienced trainers give us complete confidence. They look forward to every session.", stars: 5 },
  { name: "Priya Nair",   role: "Parent of Senior Student",      text: "My daughter went from beginner to state representative. The dedication of our coaches is truly beyond expectations.", stars: 5 },
  { name: "Tan Wei Ming", role: "Parent of Basic Class Student", text: "Excellent environment for beginners. My son never misses a class. The fundamentals go beyond Taekwondo — it's life skills.", stars: 5 },
];

export const FAQS: Faq[] = [
  { q: "Do I need any prior experience to join?",      a: "Not at all. Our Basic Class is designed specifically for complete beginners of all ages. Our coaches will guide you through every step from day one." },
  { q: "What is the minimum age to enrol?",            a: "We accept students from as young as 4 years old. We have age-appropriate classes for juniors and adults across all skill levels." },
  { q: "Is there a trial class available?",            a: "Yes! We offer trial sessions so you and your child can experience the class before committing. Contact us via WhatsApp to arrange one." },
  { q: "What equipment does my child need?",           a: "Beginners only need comfortable sports attire. Once enrolled, we will guide you on obtaining a dobak (uniform) and any protective gear required." },
  { q: "When are classes held?",                       a: "Classes run on weekdays and weekends. Schedule varies by programme. Enquire via WhatsApp for the latest timetable." },
  { q: "Will my child have opportunities to compete?", a: "Absolutely. We have a clear competition pathway from club level up to state, national and international tournaments. Our coaches actively prepare students for competition." },
  { q: "How many students are in each class?",         a: "We keep class sizes small to ensure each student receives proper attention and coaching. Class capacity varies by programme." },
  { q: "What is the monthly fee structure?",           a: "Fees vary by class type and session frequency. Please contact us directly for the current fee schedule — we offer flexible options." },
];

export const SOCIALS: Social[] = [
  { icon: "bi-facebook",  href: "https://facebook.com",      label: "Facebook" },
  { icon: "bi-instagram", href: "https://instagram.com",     label: "Instagram" },
  { icon: "bi-tiktok",    href: "https://tiktok.com",        label: "TikTok" },
  { icon: "bi-youtube",   href: "https://youtube.com",       label: "YouTube" },
  { icon: "bi-whatsapp",  href: "https://wa.me/60123456789", label: "WhatsApp" },
];
