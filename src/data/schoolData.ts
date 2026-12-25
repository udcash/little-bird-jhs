/**
 * ─────────────────────────────────────────────────────────────
 *  Little Birds Play School — central content file
 *  Edit copy, programs, schedule, testimonials, contact details
 *  and Lottie animation paths here. Components read from this.
 * ─────────────────────────────────────────────────────────────
 */

export type Accent = "orange" | "blue" | "green" | "purple" | "pink";

/* ───────── School basics ───────── */
export const school = {
  name: "Little Birds Play School",
  shortName: "Little Birds",
  tagline: "Where Little Wings Learn to Fly",
  phone: "+91 98765 43210", // display format
  phoneHref: "tel:+919876543210",
  whatsappHref: "https://wa.me/919876543210?text=Hi%20Little%20Birds%2C%20I%27d%20like%20to%20know%20more%20about%20admissions.",
  email: "hello@littlebirds.school",
  address: ["12 Sunflower Lane, Green Park", "Your City – 000000"],
  mapsHref: "https://maps.google.com/?q=Little+Birds+Play+School",
  timings: [
    { label: "Mon – Fri", value: "8:30 AM – 1:00 PM" },
    { label: "Daycare", value: "1:00 PM – 6:30 PM" },
    { label: "Saturday", value: "Visits by appointment" },
  ],
  socials: [
    { name: "Instagram", href: "https://instagram.com/" },
    { name: "Facebook", href: "https://facebook.com/" },
    { name: "YouTube", href: "https://youtube.com/" },
  ] as const,
};

/* ───────── Lottie animation paths ─────────
 * Drop your downloaded files in /public/animations/ using these names
 * (or change the paths). Both Lottie .json and .lottie files work.
 * If a file is missing, a friendly animated SVG fallback is shown.
 */
export const lottie = {
  heroBird: "/animations/hero-bird.json",
  programBlocks: "/animations/blocks.json",
  programPainting: "/animations/painting.json",
  programMusic: "/animations/music.json",
  programReading: "/animations/reading.json",
  contactPlane: "/animations/paper-plane.json",
  successBird: "/animations/success.json",
} as const;

/* ───────── Navigation ───────── */
export const navLinks = [
  { label: "Why Us", href: "#why-us" },
  { label: "Programs", href: "#programs" },
  { label: "Our Day", href: "#our-day" },
  { label: "Gallery", href: "#gallery" },
  { label: "Parents", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

/* ───────── Hero ───────── */
export const hero = {
  eyebrow: "Admissions open for 2027–28",
  headline: "Where Little Wings",
  headlineAccent: "Learn to Fly",
  subcopy:
    "A warm, play-based preschool for children aged 1.5 to 5. Caring teachers, a safe CCTV-monitored campus, and days filled with curiosity, giggles and gentle growth.",
  primaryCta: { label: "Book a School Tour", href: "#book-tour" },
  secondaryCta: { label: "Explore Programs", href: "#programs" },
  badges: [
    { label: "Ages 1.5–5", icon: "Baby", accent: "orange" },
    { label: "Safe Campus", icon: "ShieldCheck", accent: "green" },
    { label: "1:8 Ratio", icon: "Users", accent: "blue" },
  ] as { label: string; icon: IconName; accent: Accent }[],
};

/* ───────── Why parents love us (bento) ───────── */
export const features: {
  title: string;
  body: string;
  icon: IconName;
  accent: Accent;
  size: "lg" | "md" | "sm";
}[] = [
  {
    title: "CCTV & child-safe campus",
    body: "Live-monitored classrooms, rounded furniture, secure ID-card pick-up, background-verified staff — plus daily photo updates on our parent app.",
    icon: "ShieldCheck",
    accent: "green",
    size: "lg",
  },
  {
    title: "Trained, caring educators",
    body: "Early-childhood certified teachers with first-aid training who greet every child by name.",
    icon: "HeartHandshake",
    accent: "pink",
    size: "md",
  },
  {
    title: "Holistic play-based curriculum",
    body: "Montessori-inspired, theme-based learning that grows language, motor skills and confidence.",
    icon: "Puzzle",
    accent: "purple",
    size: "sm",
  },
  {
    title: "Nutritious snack habits",
    body: "Fresh fruit, home-style snacks and gentle routines that build healthy eating habits.",
    icon: "Apple",
    accent: "orange",
    size: "sm",
  },
];

/* ───────── Trust counters ───────── */
export const stats: { value: number; prefix?: string; suffix?: string; label: string; accent: Accent }[] = [
  { value: 8, prefix: "1:", label: "Teacher–student ratio", accent: "blue" },
  { value: 12, suffix: "+", label: "Years of caring", accent: "orange" },
  { value: 850, suffix: "+", label: "Happy families", accent: "purple" },
  { value: 100, suffix: "%", label: "CCTV-covered campus", accent: "green" },
];

/* ───────── Programs ───────── */
export type Program = {
  id: string;
  name: string;
  age: string;
  blurb: string;
  accent: Accent;
  icon: IconName;
  lottie: string;
  timing: string;
  rhythm: string[];
  milestones: string[];
};

export const programs: Program[] = [
  {
    id: "playgroup",
    name: "Playgroup",
    age: "1.5 – 2.5 yrs",
    blurb: "A gentle first step away from home, full of sensory play and cuddles.",
    accent: "orange",
    icon: "Blocks",
    lottie: lottie.programBlocks,
    timing: "9:00 – 11:30 AM",
    rhythm: ["Warm welcome & free play", "Sensory bins & songs", "Snack & story", "Sand & water play"],
    milestones: ["Settles happily without parent", "Says simple words & names", "Stacks blocks, scribbles", "Plays alongside friends"],
  },
  {
    id: "nursery",
    name: "Nursery",
    age: "2.5 – 3.5 yrs",
    blurb: "Curiosity blooms through stories, rhymes, colours and messy art.",
    accent: "blue",
    icon: "Palette",
    lottie: lottie.programPainting,
    timing: "9:00 AM – 12:30 PM",
    rhythm: ["Morning circle & rhymes", "Theme-based activity", "Messy art studio", "Outdoor play & snack"],
    milestones: ["Speaks in short sentences", "Recognises colours & shapes", "Holds crayons with control", "Takes turns & shares"],
  },
  {
    id: "jr-kg",
    name: "Jr. KG",
    age: "3.5 – 4.5 yrs",
    blurb: "Early literacy, numbers and music woven into joyful play.",
    accent: "purple",
    icon: "Music",
    lottie: lottie.programMusic,
    timing: "8:30 AM – 12:45 PM",
    rhythm: ["Circle time & calendar", "Phonics & number play", "Music & movement", "Library & outdoor time"],
    milestones: ["Knows letter sounds", "Counts objects to 20", "Writes own name", "Expresses feelings in words"],
  },
  {
    id: "sr-kg",
    name: "Sr. KG",
    age: "4.5 – 5.5 yrs",
    blurb: "Confident, school-ready learners who read, reason and wonder.",
    accent: "green",
    icon: "BookOpen",
    lottie: lottie.programReading,
    timing: "8:30 AM – 1:00 PM",
    rhythm: ["Show & tell", "Reading & writing workshop", "Math lab & STEM play", "Projects & field trips"],
    milestones: ["Reads simple sentences", "Adds & subtracts to 10", "Solves problems with friends", "Ready for Grade 1"],
  },
];

/* ───────── A day at Little Birds ───────── */
export const schedule: {
  time: string;
  title: string;
  body: string;
  icon: IconName;
  accent: Accent;
  points: string[];
}[] = [
  {
    time: "9:00 AM",
    title: "Morning Circle",
    body: "Hellos, weather check, feelings chart and a happy welcome song to start the day together.",
    icon: "Sunrise",
    accent: "orange",
    points: ["Greeting song", "Calendar & weather", "Feelings check-in"],
  },
  {
    time: "9:45 AM",
    title: "Messy Art",
    body: "Finger paints, clay, leaf prints and glue — creativity that builds little hand muscles.",
    icon: "Paintbrush",
    accent: "pink",
    points: ["Fine-motor skills", "Colour discovery", "Proud display wall"],
  },
  {
    time: "10:30 AM",
    title: "Storytime",
    body: "Puppets, picture books and story-acting in our cosy reading nook.",
    icon: "BookOpen",
    accent: "purple",
    points: ["New words daily", "Listening & recall", "Imagination play"],
  },
  {
    time: "11:15 AM",
    title: "Outdoor Play",
    body: "Slides, sandpit, tricycles and garden walks on soft, shaded, safety-checked ground.",
    icon: "TreePine",
    accent: "green",
    points: ["Gross-motor play", "Nature discovery", "Teamwork games"],
  },
  {
    time: "12:00 PM",
    title: "Snack & Nap",
    body: "Washing hands, a healthy snack together, then quiet rest with soft music for the little ones.",
    icon: "Moon",
    accent: "blue",
    points: ["Healthy habits", "Self-help skills", "Calm wind-down"],
  },
];

/* ───────── Gallery ─────────
 * Replace `src` with your own photos in /public/images/ (e.g. "/images/classroom.jpg").
 * Placeholder images are from Unsplash.
 */
export const gallery: { src: string; alt: string; caption: string; accent: Accent }[] = [
  {
    src: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=800&q=70",
    alt: "Colourful building blocks on a classroom table",
    caption: "Bright, airy classrooms",
    accent: "orange",
  },
  {
    src: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&q=70",
    alt: "Child painting with bright colours",
    caption: "Messy art studio",
    accent: "pink",
  },
  {
    src: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=800&q=70",
    alt: "Children's toys arranged on shelves",
    caption: "Montessori play corners",
    accent: "purple",
  },
  {
    src: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&q=70",
    alt: "Kids playing outdoors on a sunny day",
    caption: "Shaded outdoor play area",
    accent: "green",
  },
  {
    src: "https://images.unsplash.com/photo-1544776193-352d25ca82cd?auto=format&fit=crop&w=800&q=70",
    alt: "Picture books on a reading shelf",
    caption: "Cosy reading nook",
    accent: "orange",
  },
];

/* ───────── Testimonials ───────── */
export const testimonials: { quote: string; name: string; role: string; accent: Accent }[] = [
  {
    quote:
      "My daughter cried for two days and then started waking us up to go to school! The teachers are so patient and loving.",
    name: "Priya S.",
    role: "Parent of Aanya, Nursery",
    accent: "pink",
  },
  {
    quote:
      "The daily photo updates and CCTV access gave us complete peace of mind as first-time parents.",
    name: "Rahul & Meera K.",
    role: "Parents of Vihaan, Playgroup",
    accent: "blue",
  },
  {
    quote:
      "Our son went from shy to confidently doing show-and-tell. Sr. KG prepared him beautifully for big school.",
    name: "Fatima A.",
    role: "Parent of Zayan, Sr. KG",
    accent: "green",
  },
  {
    quote:
      "Clean, safe and genuinely joyful. You can feel the warmth the moment you walk through the door.",
    name: "Daniel M.",
    role: "Parent of Ella, Jr. KG",
    accent: "purple",
  },
];

/* ───────── FAQ ───────── */
export const faqs: { q: string; a: string }[] = [
  {
    q: "What is the right age to start Playgroup?",
    a: "Children can join Playgroup from 1.5 years. We offer a gentle settling-in week where a parent can stay for the first few days.",
  },
  {
    q: "How do you keep children safe?",
    a: "Our campus is fully CCTV-monitored, entry is restricted, children are released only to registered guardians with an ID card, and all staff are background-verified and first-aid trained.",
  },
  {
    q: "Do you provide meals and snacks?",
    a: "Yes — a fresh, vegetarian snack is served mid-morning. Daycare children also receive a wholesome lunch and evening snack. We are mindful of allergies.",
  },
  {
    q: "Is there daycare after school hours?",
    a: "Yes, our daycare runs until 6:30 PM on weekdays with nap time, supervised play and homework support for older children.",
  },
  {
    q: "How will I know how my child's day went?",
    a: "Teachers share photos, notes and milestones on our parent app every day, and we hold parent-teacher meetings every term.",
  },
];

/* ───────── Tour booking form ───────── */
export const bookingForm = {
  title: "Book a Campus Tour",
  subtitle: "Come see our classrooms, meet our teachers and let your little one explore. Visits take about 30 minutes.",
  childAges: ["1.5 – 2.5 years", "2.5 – 3.5 years", "3.5 – 4.5 years", "4.5 – 5.5 years"],
  visitDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  successTitle: "Yay! Your visit is booked",
  successBody: "We'll call you within one working day to confirm a time. We can't wait to meet your little bird!",
};

/* Icon names used in data — mapped to lucide components in components/Icon.tsx */
export type IconName =
  | "Baby"
  | "ShieldCheck"
  | "Users"
  | "HeartHandshake"
  | "Puzzle"
  | "Apple"
  | "MessageCircle"
  | "Blocks"
  | "Palette"
  | "Music"
  | "BookOpen"
  | "Sunrise"
  | "Paintbrush"
  | "TreePine"
  | "Moon";
