export type SocialPlatform = 'instagram' | 'facebook' | 'tiktok' | 'linkedin';

export type SocialLink = {
  platform: SocialPlatform;
  label: string;
  handle: string;
  href: string;
};

/** Official NIMTA social media pages. */
export const socialLinks: SocialLink[] = [
  {
    platform: 'instagram',
    label: 'Instagram',
    handle: '@nimta.ng',
    href: 'https://www.instagram.com/nimta.ng/',
  },
  {
    platform: 'facebook',
    label: 'Facebook',
    handle: '@nimta.ng',
    href: 'https://www.facebook.com/nimta.ng',
  },
  {
    platform: 'tiktok',
    label: 'TikTok',
    handle: '@nimta.ng',
    href: 'https://www.tiktok.com/@nimta.ng',
  },
  {
    platform: 'linkedin',
    label: 'LinkedIn',
    handle: 'nimta-ng',
    href: 'https://www.linkedin.com/company/nimta-ng/',
  },
];
