/** โครงสร้างข้อมูลพื้นฐานของเว็บไซต์และ SEO Metadata */
export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  locale: string;
  navItems: NavItem[];
}

export interface NavItem {
  label: string;
  href: string;
}

export interface PageMeta {
  title?: string;
  description?: string;
  image?: string;
  canonicalPath?: string;
  noIndex?: boolean;
}
