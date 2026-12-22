/**
 * Single source of truth for the admissions window shown across the site
 * (announcement bar, home hero badge, mobile sticky bar, news teasers).
 * Update these values when a new intake opens so every page stays current.
 */
export const intake = {
  /** Shown in the home hero badge, e.g. "Admissions Now Open · 2027 Session" */
  session: '2027 Session',
  /** Shown in the announcement bar, e.g. "2027 Cohort · Scholarships ..." */
  cohort: '2027 Cohort',
  /** Used in sentences, e.g. "Admissions are open for the 2027 intake." */
  intakeName: '2027 intake',
} as const;
