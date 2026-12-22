/**
 * Central registry of site imagery under /public/images.
 *
 * `campus.*` are real photographs of the NIMTA campus (from "NIMTA IMGS").
 * Prefer these everywhere. The remaining AI-generated images are only kept
 * where no real photograph exists yet (beauty studio, unpublished team/news
 * pages); replace them as real photos become available.
 */
const campus = {
  exterior: '/images/campus/campus-exterior.jpg',
  exteriorWide: '/images/campus/campus-exterior-wide.jpg',
  courtyard: '/images/campus/campus-courtyard.jpg',
  bakery: '/images/campus/campus-bakery.jpg',
  culinaryBakery: '/images/campus/culinary-bakery.jpg',
  walkway: '/images/campus/campus-walkway.jpg',
  corridor: '/images/campus/campus-corridor.jpg',
  stitchesEntrance: '/images/campus/stitches-design-entrance.jpg',
  lab3: '/images/campus/lab-computer-3.jpg',
  lab4: '/images/campus/lab-computer-4.jpg',
  lab5: '/images/campus/lab-computer-5.jpg',
  fashion1: '/images/campus/fashion-studio-1.jpg',
  fashion2: '/images/campus/fashion-studio-2.jpg',
  fashion3: '/images/campus/fashion-studio-3.jpg',
  fashion4: '/images/campus/fashion-studio-4.jpg',
  studentsCohort: '/images/campus/students-cohort.jpg',
  studentsFacilitator: '/images/campus/students-facilitator.jpg',
  studentsGroup: '/images/campus/students-group.jpg',
  labStudents1: '/images/campus/lab-students-1.jpg',
  labStudents2: '/images/campus/lab-students-2.jpg',
  techClassTeaching: '/images/campus/tech-class-teaching.jpg',
  techClassLaptops: '/images/campus/tech-class-laptops.jpg',
  fashionSewing1: '/images/campus/fashion-sewing-1.jpg',
  fashionSewing2: '/images/campus/fashion-sewing-2.jpg',
  fashionTiedye: '/images/campus/fashion-tiedye.jpg',
  fashionClass: '/images/campus/fashion-class.jpg',
  tiedyePractical: '/images/campus/fashion-tiedye-practical.jpg',
} as const;

export const images = {
  campus,
  presidentPortrait: '/images/president-portrait.png',
  presidentSignature: '/images/president-signature.jpg',
  logo: '/images/logo-nimta.jpeg',
  navLogo: '/images/logs.png',
  footerLogo: '/images/sede.png',
  naowaCrest: '/images/NAOWA%20BLACK.png',
  /** AI-generated: no real beauty studio photo yet */
  deptBeauty: '/images/dept-beauty.jpg',
  /** AI-generated: used only on the unpublished News page */
  newsAnnouncement: '/images/news-announcement-v2.jpg',
  newsGraduation: '/images/news-graduation.jpg',
  newsStory: '/images/news-story.jpg',
  newsBlog: '/images/news-blog.jpg',
  newsEvent: '/images/news-event.jpg',
  newsPress: '/images/news-press.jpg',
  /** AI-generated: used only on the unpublished Our People page */
  teamLeadership: [
    '/images/team-leadership-1.jpg',
    '/images/team-leadership-2.jpg',
    '/images/team-leadership-3.jpg',
    '/images/team-leadership-4.jpg',
    '/images/team-leadership-5.jpg',
    '/images/team-leadership-6.jpg',
  ],
  teamFacilitators: [
    '/images/team-facilitator-1.jpg',
    '/images/team-facilitator-2.jpg',
    '/images/team-facilitator-3.jpg',
    '/images/team-facilitator-4.jpg',
    '/images/team-facilitator-5.jpg',
    '/images/team-facilitator-6.jpg',
  ],
} as const;

export const newsImageMap = {
  'News Image': images.newsAnnouncement,
  'Graduation Image': images.newsGraduation,
  'Story Image': images.newsStory,
  'Blog Image': images.newsBlog,
  'Event Image': images.newsEvent,
  'Press Image': images.newsPress,
} as const;

export const departmentImageMap = [
  campus.labStudents1,
  campus.fashionSewing1,
  campus.culinaryBakery,
  images.deptBeauty,
  campus.techClassTeaching,
] as const;
