import { images } from './images';

const { campus } = images;

/* ─────────────────────────── Campus photographs ─────────────────────────── */

export type CampusPhotoCategory = 'grounds' | 'labs' | 'fashion' | 'students';

export type CampusPhoto = {
  src: string;
  title: string;
  category: CampusPhotoCategory;
  alt: string;
};

export const campusPhotoFilters: { id: 'all' | CampusPhotoCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'grounds', label: 'Campus Grounds' },
  { id: 'labs', label: 'Computer Labs' },
  { id: 'fashion', label: 'Fashion Studio' },
  { id: 'students', label: 'Our Students' },
];

export const campusPhotos: CampusPhoto[] = [
  {
    src: campus.exterior,
    title: 'Main Building',
    category: 'grounds',
    alt: 'Front of the NAOWA Institute of Management and Technology main building in Abuja',
  },
  {
    src: campus.labStudents1,
    title: 'Students at Work',
    category: 'labs',
    alt: 'NIMTA students working at desktop computers in the technology lab',
  },
  {
    src: campus.fashionSewing1,
    title: 'Sewing Practical',
    category: 'fashion',
    alt: 'Fashion students in green uniforms sewing on treadle machines',
  },
  {
    src: campus.studentsGroup,
    title: 'The Full Cohort',
    category: 'students',
    alt: 'A large group of NIMTA students in red uniforms with their facilitators in the courtyard',
  },
  {
    src: campus.techClassTeaching,
    title: 'Lesson in Progress',
    category: 'labs',
    alt: 'A facilitator teaching a technology class of students working on laptops',
  },
  {
    src: campus.fashionSewing2,
    title: 'At the Machines',
    category: 'fashion',
    alt: 'Fashion students working on garments at their sewing machines',
  },
  {
    src: campus.tiedyePractical,
    title: 'Tie-Dye Practical',
    category: 'fashion',
    alt: 'Fashion students tying and dyeing fabric with their facilitator',
  },
  {
    src: campus.courtyard,
    title: 'The Courtyard',
    category: 'grounds',
    alt: 'Paved inner courtyard surrounded by covered walkways and classrooms',
  },
  {
    src: campus.labStudents2,
    title: 'Hands-on in the Lab',
    category: 'labs',
    alt: 'Students at computer workstations during a lab session',
  },
  {
    src: campus.fashionTiedye,
    title: 'Student Tie-Dye Work',
    category: 'fashion',
    alt: 'Tie-dye fabrics made by NIMTA fashion students on a display rail',
  },
  {
    src: campus.techClassLaptops,
    title: 'Laptop Class',
    category: 'labs',
    alt: 'Students with laptops during a class in a NIMTA training room',
  },
  {
    src: campus.fashionClass,
    title: 'Design Class',
    category: 'fashion',
    alt: 'Fashion students working together at a table in the design studio',
  },
  {
    src: campus.studentsFacilitator,
    title: 'Fashion Students',
    category: 'students',
    alt: 'Fashion students with measuring tapes and the tote bags they made, standing with their facilitator',
  },
  {
    src: campus.lab3,
    title: 'Computer Laboratory',
    category: 'labs',
    alt: 'NIMTA computer laboratory with desktop workstations and glass-fronted cabinets',
  },
  {
    src: campus.fashion1,
    title: 'NAOWA Stitches & Design Studio',
    category: 'fashion',
    alt: 'Fashion studio with sewing machines and a large cutting table',
  },
  {
    src: campus.lab5,
    title: 'Technology Lab',
    category: 'labs',
    alt: 'Spacious technology lab with rows of workstations',
  },
  {
    src: campus.fashion2,
    title: 'Sewing Stations',
    category: 'fashion',
    alt: 'Industrial sewing machines lined up in the NIMTA fashion studio',
  },
  {
    src: campus.bakery,
    title: 'NAOWA Delight Bakery',
    category: 'grounds',
    alt: 'The NAOWA Delight Bakery building on the NIMTA campus',
  },
  {
    src: campus.fashion3,
    title: 'Studio Workspace',
    category: 'fashion',
    alt: 'Sewing machines and work chairs in the fashion studio',
  },
  {
    src: campus.walkway,
    title: 'Covered Walkways',
    category: 'grounds',
    alt: 'Covered walkway running alongside classrooms',
  },
  {
    src: campus.lab4,
    title: 'Lab Workstations',
    category: 'labs',
    alt: 'Computer workstations along a counter in a NIMTA lab',
  },
  {
    src: campus.fashion4,
    title: 'Cutting Table',
    category: 'fashion',
    alt: 'Fabric laid out on the cutting table in the fashion studio',
  },
  {
    src: campus.stitchesEntrance,
    title: 'Studio Entrance',
    category: 'fashion',
    alt: 'Entrance to the NAOWA Stitches and Design studio',
  },
  {
    src: campus.exteriorWide,
    title: 'Campus Frontage',
    category: 'grounds',
    alt: 'Wide view of the NIMTA campus frontage and car park',
  },
  {
    src: campus.corridor,
    title: 'Classroom Block',
    category: 'grounds',
    alt: 'Corridor along the classroom block',
  },
];

/* ─────────────────────────── Featured spaces ─────────────────────────── */

export type CampusSpace = {
  title: string;
  kicker: string;
  description: string;
  points: string[];
  images: [string, string, string];
  alts: [string, string, string];
};

export const campusSpaces: CampusSpace[] = [
  {
    kicker: 'Department of Technology',
    title: 'Computer Laboratories',
    description:
      'Our technology programmes are taught in dedicated, air-conditioned computer laboratories, so lessons are spent at a workstation building things, not watching from the back of a lecture hall.',
    points: [
      'Rows of desktop workstations',
      'Air-conditioned rooms with reference shelving',
      'Home of software, design, data and digital marketing training',
    ],
    images: [campus.labStudents1, campus.techClassTeaching, campus.lab3],
    alts: [
      'NIMTA students working at desktop computers in the technology lab',
      'A facilitator teaching a technology class of students on laptops',
      'NIMTA computer laboratory with desktop workstations',
    ],
  },
  {
    kicker: 'Department of Fashion & Textiles',
    title: 'NAOWA Stitches & Design Studio',
    description:
      'A working fashion studio fitted with industrial sewing machines, cutting tables and finishing stations. This is where participants draft, cut and sew real garments.',
    points: [
      'Industrial and domestic sewing machines',
      'Large pattern-drafting and cutting tables',
      'A separate training room for hand-operated machines',
    ],
    images: [campus.fashionSewing1, campus.fashionSewing2, campus.fashion1],
    alts: [
      'Fashion students in green uniforms sewing on treadle machines',
      'Fashion students working on garments at their sewing machines',
      'NAOWA Stitches and Design fashion studio',
    ],
  },
  {
    kicker: 'On Campus',
    title: 'Grounds & Facilities',
    description:
      'Classrooms, studios and offices open onto shaded walkways around a central courtyard. The campus is also home to the NAOWA Delight Bakery, alongside administrative offices and training rooms.',
    points: [
      'Mambilla Barracks Road, Asokoro, Abuja',
      'Covered walkways connecting every block',
      'NAOWA Delight Bakery on site',
    ],
    images: [campus.exterior, campus.courtyard, campus.bakery],
    alts: [
      'NIMTA main building',
      'Campus courtyard and covered walkways',
      'NAOWA Delight Bakery on the NIMTA campus',
    ],
  },
];

/* ─────────────────────────── Campus videos ─────────────────────────── */

export type CampusVideo = {
  id: string;
  title: string;
  description: string;
  category: string;
  /** Path under /public. Leave undefined until footage is available. */
  src?: string;
  poster?: string;
  duration?: string;
};

/**
 * Videos shown in the "Campus in Motion" section.
 * Entries without `src` are planned footage: they are not rendered until a
 * video file is added to /public/videos and its path set here.
 */
export const campusVideos: CampusVideo[] = [
  {
    id: 'students-computers',
    title: 'Students at work on computers',
    description: 'A lab session in progress: participants working through their exercises at the workstations.',
    category: 'Computer Labs',
    src: '/videos/students-computers.mp4',
    poster: '/videos/posters/students-computers.jpg',
    duration: '0:56',
  },
  {
    id: 'fashion-sewing',
    title: 'Fashion students sewing',
    description: 'A sewing practical: fashion students at their machines, working on garments.',
    category: 'Fashion Studio',
    src: '/videos/fashion-sewing.mp4',
    poster: '/videos/posters/fashion-sewing.jpg',
    duration: '0:59',
  },
  {
    id: 'tiedye-practical',
    title: 'Tie-dye practical',
    description: 'Fashion students tying and dyeing fabric with their facilitator, from folding the cloth to the dye bath.',
    category: 'Fashion & Textiles',
    src: '/videos/tiedye-practical.mp4',
    poster: '/videos/posters/tiedye-practical.jpg',
    duration: '1:23',
  },
  {
    id: 'students-cohort',
    title: 'Meet a NIMTA cohort',
    description: 'Students and facilitators together in the campus courtyard.',
    category: 'Our Students',
    src: '/videos/students-cohort.mp4',
    poster: '/videos/posters/students-cohort.jpg',
    duration: '0:10',
  },
  {
    id: 'campus-courtyard',
    title: 'The courtyard',
    description: 'The central courtyard and the covered walkways around it.',
    category: 'The NIMTA Campus',
    src: '/videos/campus-courtyard.mp4',
    poster: '/videos/posters/campus-courtyard.jpg',
    duration: '0:08',
  },
  {
    id: 'computer-lab-2',
    title: 'Technology lab workstations',
    description: 'Rows of workstations ready for the next class.',
    category: 'Computer Labs',
    src: '/videos/computer-lab-2.mp4',
    poster: '/videos/posters/computer-lab-2.jpg',
    duration: '0:04',
  },

  /* Planned footage: add `src` and `poster` once recorded. */
  {
    id: 'culinary-preparing',
    title: 'Culinary students preparing food',
    description: 'Practical cooking in the training kitchen.',
    category: 'Culinary Arts',
  },
  {
    id: 'teacher-teaching',
    title: 'A facilitator teaching a class',
    description: 'A live lesson, led by a working professional.',
    category: 'In Class',
  },
  {
    id: 'student-presentation',
    title: 'A student presenting their project',
    description: 'Final projects presented to facilitators and peers.',
    category: 'Projects',
  },
  {
    id: 'graduation',
    title: 'Graduation & certificate presentation',
    description: 'Graduates receiving their certificates.',
    category: 'Graduation',
  },
];

export const publishedCampusVideos = campusVideos.filter(
  (video): video is CampusVideo & { src: string } => Boolean(video.src),
);

/* ─────────────────────────── Graduate testimonial videos ─────────────────────────── */

export type GraduateVideo = {
  name: string;
  programme: string;
  /** e.g. "Class of 2025" */
  year?: string;
  src: string;
  poster?: string;
  /** One-line pull quote shown under the video */
  quote?: string;
};

/**
 * Video testimonials recorded with real NIMTA graduates.
 * Add an entry per video (file in /public/videos/testimonials/).
 * While this list is empty, the home page shows the written testimonials instead.
 */
export const graduateVideos: GraduateVideo[] = [];
