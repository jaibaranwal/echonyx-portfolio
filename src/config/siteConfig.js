/**
 * Centralised site configuration for ECHONYX.
 * Update contact.email when ready to expose a direct mailto address.
 */
export const siteConfig = {
  brand: {
    name: 'ECHONYX',
    tagline: "BUILDING WHAT'S NEXT",
  },
  owner: {
    name: 'JAI BARANWAL',
    roles: ['DEVELOPER', 'AI ENTHUSIAST', 'PRODUCT BUILDER'],
    roleSummary: 'Developer / Product Builder',
    availability: 'AVAILABLE FOR SELECT BUILDS',
  },
  contact: {
    // Set to your real email address (e.g. 'name@domain.com') to enable direct mailto links.
    email: '',
    ctaLabel: 'START A PROJECT',
  },
  social: {
    github: 'https://github.com/jaibaranwal',
    linkedin: 'https://www.linkedin.com/in/jai-baranwal/',
  },
};

/**
 * Returns the configured primary contact URL (mailto if email is set, otherwise LinkedIn).
 */
export function getPrimaryContactHref() {
  if (siteConfig.contact.email) {
    return `mailto:${siteConfig.contact.email}`;
  }
  return siteConfig.social.linkedin;
}
