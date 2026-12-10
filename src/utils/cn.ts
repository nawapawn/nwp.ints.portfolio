import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * รวมและจัดการชื่อคลาส Tailwind CSS อย่างปลอดภัย
 * ป้องกันคลาสซ้ำซ้อนหรือขัดแย้งกัน (เช่น `px-2 px-4` -> `px-4`)
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
