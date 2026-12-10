/**
 * ศูนย์รวมตัวแปรสภาพแวดล้อมฝั่ง Public ที่ปลอดภัยต่อการเปิดเผยบน Client
 * หมายเหตุ: ห้ามเก็บ Secret Key หรือ Private API Key ในตัวแปรที่ขึ้นต้นด้วย PUBLIC_
 */
export const env = {
  siteUrl: import.meta.env.PUBLIC_SITE_URL ?? 'https://your-domain.vercel.app',
  apiBaseUrl: import.meta.env.PUBLIC_API_BASE_URL ?? '',
} as const;
