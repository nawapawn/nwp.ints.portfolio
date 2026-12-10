import type { SiteConfig } from '@/types/site';
import { env } from '@lib/env';

/**
 * ค่าเริ่มต้นของเว็บไซต์ (ปรับแก้ได้ตามโปรเจกต์ที่นำไปใช้ต่อ)
 */
export const SITE_CONFIG: SiteConfig = {
  name: 'Astro React Starter',
  description:
    'A clean, reusable, production-ready frontend starter built with Astro, React, TypeScript, and Tailwind CSS v4.',
  url: env.siteUrl,
  locale: 'en_US',
  navItems: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
};
