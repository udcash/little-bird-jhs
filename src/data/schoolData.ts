/**
 * ─────────────────────────────────────────────────────────────
 *  The Little Bird Junior High School — central content file
 *  Edit copy, programs, schedule, testimonials, contact details
 *  and Lottie animation paths here. Components read from this.
 * ─────────────────────────────────────────────────────────────
 */

export type Accent = "orange" | "blue" | "green" | "purple" | "pink";

/* ───────── School basics ───────── */
export const school = {
  name: "The Little Bird Junior High School",
  shortName: "Little Bird",
  classes: "Play to 8th Class",
  tagline: "Where Little Wings Learn to Fly",
  phone: "+91 91491 20665", // display format
  phoneHref: "tel:+919149120665",
  whatsappHref: "https://wa.me/919149120665?text=Hi%20Little%20Bird%2C%20I%27d%20like%20to%20know%20more%20about%20admissions.",
  email: "thelittlebird.jhs@gmail.com",
  address: ["Ashok Nagar, near Prachin Shiv Mandir", "Roorkee, Uttarakhand"],
  mapsHref: "https://www.google.com/maps/search/?api=1&query=Ashok+Nagar+near+Prachin+Shiv+Mandir+Roorkee",
  timings: [
    { label: "Mon – Fri", value: "8:30 AM – 1:00 PM" },
    { label: "Daycare", value: "1:00 PM – 6:30 PM" },
    { label: "Saturday", value: "Visits by appointment" },
  ],
  socials: [{ name: "Instagram", href: "https://www.instagram.com/thelittlebird.jhs/" }] as const,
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
  programPrimary: "/animations/primary.json",
  programMiddle: "/animations/middle-school.json",
  contactPlane: "/animations/paper-plane.json",
  successBird: "/animations/success.json",
} as const;

/* ───────── Navigation ───────── */
export const navLinks = [
  { label: "Why Us", href: "#why-us" },
  { label: "Programs", href: "#programs" },
  { label: "Our Day", href: "#our-day" },
  { label: "Gallery", href: "#gallery" },
  { label: "Videos", href: "#videos" },
  { label: "Parents", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

/* ───────── Hero ───────── */
export const hero = {
  eyebrow: "Admissions open for 2027–28",
  headline: "Where Little Wings",
  headlineAccent: "Learn to Fly",
  subcopy:
    "A warm, joyful school from Playgroup to Class 8 in Ashok Nagar, Roorkee. Caring teachers, a safe CCTV-monitored campus, and learning that grows with your child — from first rhymes to confident middle-schoolers.",
  primaryCta: { label: "Book a School Tour", href: "#book-tour" },
  secondaryCta: { label: "Explore Programs", href: "#programs" },
  badges: [
    { label: "Play to 8th", icon: "GraduationCap", accent: "orange" },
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
  /** Optional photo (path in /public) shown on the large card. */
  image?: { src: string; alt: string };
}[] = [
  {
    title: "CCTV & child-safe campus",
    body: "Live-monitored classrooms, rounded furniture, secure ID-card pick-up, background-verified staff — plus daily photo updates on our parent app.",
    icon: "ShieldCheck",
    accent: "green",
    size: "lg",
    image: { src: "/images/gallery/campus-entrance-960.webp", alt: "Teachers welcoming families at our decorated school entrance" },
  },
  {
    title: "Trained, caring educators",
    body: "Early-years specialists for our youngest and qualified subject teachers up to Class 8 — all first-aid trained.",
    icon: "HeartHandshake",
    accent: "pink",
    size: "md",
  },
  {
    title: "Holistic play-based curriculum",
    body: "Play-based early years that grow into activity-led learning, projects and exhibitions through Class 8.",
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
    milestones: ["Reads simple sentences", "Adds & subtracts to 10", "Solves problems with friends", "Ready for Class 1"],
  },
  {
    id: "primary",
    name: "Primary",
    age: "Class 1 – 5",
    blurb: "Strong foundations in reading, maths and curiosity — with activities that keep learning joyful.",
    accent: "pink",
    icon: "Pencil",
    lottie: lottie.programPrimary,
    timing: "8:00 AM – 1:30 PM",
    rhythm: ["Assembly & morning prayer", "English, Hindi & Maths", "EVS projects & experiments", "Art, music & sports"],
    milestones: ["Reads & writes fluently", "Confident with numbers & tables", "Works well on group projects", "Speaks up in class & on stage"],
  },
  {
    id: "middle",
    name: "Middle School",
    age: "Class 6 – 8",
    blurb: "Curious, confident young learners, ready for high school and beyond.",
    accent: "orange",
    icon: "GraduationCap",
    lottie: lottie.programMiddle,
    timing: "8:00 AM – 2:00 PM",
    rhythm: ["Assembly & current affairs", "Science, Maths & Social Studies", "Labs, exhibitions & computers", "Sports, clubs & life skills"],
    milestones: ["Thinks critically & asks why", "Presents projects with confidence", "Builds study habits & responsibility", "Ready for Class 9 and beyond"],
  },
];

/* ───────── A day in our early years ───────── */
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
 * Photos live in /public/images/gallery/ as <slug>-480.webp and <slug>-960.webp.
 * To add one: save both sizes there and add an entry below.
 */
export const galleryCategories = ["Celebrations", "Annual Day", "Independence Day", "Result Day", "Campus"] as const;
export type GalleryCategory = (typeof galleryCategories)[number];

export type GalleryPhoto = { slug: string; alt: string; caption: string; category: GalleryCategory; accent: Accent };

export const gallery: GalleryPhoto[] = [
  { slug: "janmashtami-krishna-radha", alt: "Two children dressed as Krishna and Radha, one playing a flute", caption: "Janmashtami — little Krishna & Radha", category: "Celebrations", accent: "orange" },
  { slug: "annual-day-performance", alt: "Children in red outfits performing a dance on the Annual Day stage", caption: "Annual Day dance performance", category: "Annual Day", accent: "pink" },
  { slug: "independence-day-flag", alt: "A student in uniform proudly holding the Indian flag", caption: "Independence Day pride", category: "Independence Day", accent: "green" },
  { slug: "result-day-medal", alt: "A teacher with a student wearing a graduation cap and medal", caption: "Result Day — a shining medal", category: "Result Day", accent: "purple" },
  { slug: "campus-entrance", alt: "Teachers standing at the decorated school entrance under a colourful Welcome banner", caption: "Our warm welcome at the gate", category: "Campus", accent: "blue" },
  { slug: "janmashtami-costumes", alt: "Two children in festive costumes posing in front of a decorated stage", caption: "Festive dress-up day", category: "Celebrations", accent: "pink" },
  { slug: "annual-day-stage", alt: "Children in colourful costumes on stage at Annual Day", caption: "Stars of the Annual Day stage", category: "Annual Day", accent: "orange" },
  { slug: "independence-day-salute", alt: "Children in uniform dancing and saluting at the Independence Day event", caption: "Dancing for the nation", category: "Independence Day", accent: "green" },
  { slug: "result-day-certificate", alt: "A teacher presenting a certificate to a young student in a graduation cap", caption: "Proud certificate moment", category: "Result Day", accent: "purple" },
  { slug: "festival-teachers", alt: "Teachers in traditional dress celebrating a festival with sweets and fruit", caption: "Our teachers celebrating together", category: "Celebrations", accent: "orange" },
  { slug: "annual-day-award", alt: "Guests presenting an award to a young student on stage", caption: "Applause for our little achievers", category: "Annual Day", accent: "pink" },
  { slug: "independence-day-rally", alt: "Children waving flags during an Independence Day rally on the street", caption: "Tiranga rally", category: "Independence Day", accent: "green" },
  { slug: "graduation-welcome-board", alt: "Handmade 'Welcome to Graduation Ceremony' board with smiling paper faces", caption: "Handmade graduation decor", category: "Result Day", accent: "blue" },
  { slug: "annual-day-trophies", alt: "Rows of trophies arranged on a table beside a Saraswati idol", caption: "Trophies waiting for winners", category: "Annual Day", accent: "orange" },
  { slug: "independence-day-group", alt: "Students, teachers and guests together for an Independence Day group photo", caption: "One big Little Bird family", category: "Independence Day", accent: "blue" },
  { slug: "result-day-report-card", alt: "A student in a graduation cap holding up a report card and trophy", caption: "Report card smiles", category: "Result Day", accent: "purple" },
  { slug: "independence-day-podium", alt: "Decorated podium with the school logo, doves and Indian flags", caption: "Our podium, dressed for the day", category: "Independence Day", accent: "pink" },
  { slug: "result-day-proud-parent", alt: "A parent standing beside a student holding a certificate", caption: "Celebrating with families", category: "Result Day", accent: "green" },
];

/* ───────── Videos ─────────
 * Compressed vertical clips in /public/videos/ (<slug>.mp4 + <slug>-poster.webp).
 * They only download when a visitor taps play.
 */
export const videos: { slug: string; title: string; blurb: string; accent: Accent }[] = [
  { slug: "annual-day", title: "Annual Day", blurb: "Lights, costumes and big performances by our little stars.", accent: "orange" },
  { slug: "holi", title: "Holi Celebration", blurb: "Colours, giggles and safe, gentle festival fun.", accent: "pink" },
  { slug: "campus-tour", title: "Campus Walk-through", blurb: "Take a peek inside our classrooms and corridors.", accent: "blue" },
  { slug: "exhibition", title: "Science Exhibition", blurb: "Young minds proudly showing their models to guests.", accent: "purple" },
  { slug: "independence-day", title: "Independence Day", blurb: "Flags high for our Tiranga rally through the neighbourhood.", accent: "green" },
  { slug: "result-day", title: "Result Day", blurb: "Caps, certificates and proud parents.", accent: "orange" },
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
      "Our son went from shy to confidently doing show-and-tell. After Sr. KG he moved up to Class 1 here without a single tear.",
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
    q: "Which classes do you offer?",
    a: "We teach from Play to 8th Class: Playgroup, Nursery, Jr. KG and Sr. KG in the early years, then Classes 1 to 5 (Primary) and Classes 6 to 8 (Middle School).",
  },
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
  childAges: ["Playgroup (1.5 – 2.5 yrs)", "Nursery (2.5 – 3.5 yrs)", "Jr. KG (3.5 – 4.5 yrs)", "Sr. KG (4.5 – 5.5 yrs)", "Class 1 – 5 (Primary)", "Class 6 – 8 (Middle School)"],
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
  | "Moon"
  | "Pencil"
  | "GraduationCap";
