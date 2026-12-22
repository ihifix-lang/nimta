import { images } from './images';

const { campus } = images;

export type HeroSlide = {
  src: string;
  alt: string;
  label: string;
};

export const heroSlides: HeroSlide[] = [
  {
    src: campus.exterior,
    alt: 'Main building of the NAOWA Institute of Management and Technology, Abuja',
    label: 'The NIMTA Campus',
  },
  {
    src: campus.courtyard,
    alt: 'Campus courtyard surrounded by covered walkways and classrooms',
    label: 'Campus Courtyard',
  },
  {
    src: campus.studentsCohort,
    alt: 'NIMTA fashion students in red uniforms with their facilitator',
    label: 'Our Students',
  },
  {
    src: campus.lab3,
    alt: 'NIMTA computer laboratory with desktop workstations',
    label: 'Computer Laboratory',
  },
];
