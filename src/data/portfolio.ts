import type { CSSProperties } from 'react';

export type Lang = 'en' | 'th';

export interface LogoChar {
  char: string;
  style: CSSProperties;
}

export interface LogoGroup {
  top: boolean;
  hoverCls: string;
  baseCls: string;
  chars: LogoChar[];
}

export interface ProjectItem {
  num: string;
  title: string;
  tags: string[];
  desc: string;
  descTh: string;
  githubUrl: string;
  liveUrl: string;
  customImg: string;
  previewImg: string;
  liveLabel: string;
  liveLabelTh: string;
}

export interface SkillItem {
  name: string;
  slug?: string;
  custom?: 'css3' | 'groq' | 'edge' | 'vscode' | 'stitch' | 'antigravity' | 'playwright';
  lucide?: 'monitor-smartphone' | 'workflow' | 'audio-lines' | 'captions';
}

export interface SkillCategory {
  title: string;
  titleTh: string;
  wide?: boolean;
  items: SkillItem[];
}

export interface SectionItem {
  id: string;
  label: string;
  type: 'hero' | 'about' | 'projects' | 'education' | 'skills' | 'contact' | 'resume';
  headingPrefix?: string;
  headingScript?: string;
}

export const PROFILE_IMG_ID = '1YuuTGYhvRcoR2jYDJVIfJAvT9Kx9b1Lz';

export const PROFILE_FALLBACKS: readonly string[] = [
  `https://lh3.googleusercontent.com/d/${PROFILE_IMG_ID}=w800`,
  `https://drive.google.com/thumbnail?id=${PROFILE_IMG_ID}&sz=w800`,
  'https://placehold.co/300x400/a7cdf6/940501?text=Nawapawn',
];

export const PROFILE = {
  nameEn: 'Nawapawn Inthisang',
  nameTh: 'นวพร อินธิแสง',
  role: 'Front-End & UX/UI Developer',
  email: 'nawapawn.inthisang@gmail.com',
  phoneDisplay: '099-174-7968',
  phoneRaw: '0991747968',
  locationEn: 'Chiang Mai, Thailand',
  locationShortEn: 'Chiang Mai, TH',
  locationTh: 'เชียงใหม่, ประเทศไทย',
  githubHandle: '@nawapawn',
  githubUrl: 'https://github.com/nawapawn',
  githubDisplay: 'github.com/nawapawn',
  facebookUrl:
    'https://www.facebook.com/search/top?q=%E0%B8%99%E0%B8%A7%E0%B8%9E%E0%B8%A3%20%E0%B8%AD%E0%B8%B4%E0%B8%99%E0%B8%98%E0%B8%B4%E0%B9%81%E0%B8%AA%E0%B8%87',
  instagramUrl: 'https://www.instagram.com/chominnn/',
  instagramHandle: '@chominnn',
  bioEn:
    'Computer Science undergraduate at Maejo University interested in web and mobile app development, UI/UX design, database design, and API integration. Enjoys building responsive, user-friendly applications with a focus on performance and exploring AI to solve practical problems.',
  bioTh:
    'นักศึกษาสาขาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยแม่โจ้ มีความสนใจด้านการพัฒนาเว็บแอปพลิเคชันและแอปมือถือ การออกแบบ UI/UX การออกแบบฐานข้อมูล และการเชื่อมต่อ API ชื่นชอบการสร้างแอปพลิเคชันที่ตอบสนองรวดเร็ว ใช้งานง่าย โดยเน้นประสิทธิภาพและประยุกต์ใช้ AI เพื่อแก้ปัญหาจริง',
  resumeSummaryEn:
    'Computer Science undergraduate at Maejo University specializing in modern web and mobile app development, responsive UI/UX design, database architecture, and AI-assisted workflows.',
  resumeSummaryTh:
    'นักศึกษาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยแม่โจ้ เชี่ยวชาญการพัฒนาเว็บและแอปมือถือ การออกแบบ UI/UX สถาปัตยกรรมฐานข้อมูล และเวิร์กโฟลว์ที่ขับเคลื่อนด้วย AI',
  internship: {
    internEn: '3 May 2027 – 25 June 2027',
    internTh: '3 พฤษภาคม 2027 – 25 มิถุนายน 2027',
    coopEn: '5 July 2027 – 29 October 2027',
    coopTh: '5 กรกฎาคม 2027 – 29 ตุลาคม 2027',
  },
} as const;

export const EDUCATION = [
  {
    periodEn: '2024–Present',
    periodTh: '2567–ปัจจุบัน',
    resumePeriodEn: '2024 – Present',
    resumePeriodTh: '2024 – ปัจจุบัน',
    institutionEn: 'Maejo University',
    institutionTh: 'มหาวิทยาลัยแม่โจ้',
    programEn: 'B.Sc. in Computer Science (CSMJU)',
    programTh: 'วิทยาศาสตรบัณฑิต สาขาวิทยาการคอมพิวเตอร์ (CSMJU)',
    programShortTh: 'วิทยาการคอมพิวเตอร์ (CSMJU)',
  },
  {
    periodEn: '2021–2023',
    periodTh: '2564–2566',
    resumePeriodEn: '2021 – 2023',
    resumePeriodTh: '2021 – 2023',
    institutionEn: 'Niyomsilp Anusorn School',
    institutionTh: 'โรงเรียนนิยมศิลป์อนุสรณ์',
    programEn: 'High School — Chinese Language Program',
    programTh: 'มัธยมศึกษาตอนปลาย — แผนการเรียนภาษาจีน',
    programShortTh: 'มัธยมปลาย — แผนการเรียนภาษาจีน',
  },
] as const;

export const RESUME_SKILLS = [
  { label: 'Programming languages:', value: 'JavaScript, TypeScript, Python, SQL, HTML5, CSS3' },
  { label: 'Front-end:', value: 'React, Next.js, Vite, Tailwind CSS, Responsive Design' },
  { label: 'Backend:', value: 'Node.js, Express, REST API, LINE LIFF, Supabase, Firebase' },
  { label: 'Databases:', value: 'SQL (PostgreSQL), NoSQL (MongoDB)' },
  {
    label: 'Tools & Platforms:',
    value:
      'Git, GitHub, Docker, Postman, Playwright, VS Code, Vercel, Google Stitch, Antigravity, Gemini, Groq, ElevenLabs, Edge TTS, FFmpeg',
  },
] as const;

const cssVar = (vars: Record<string, string>): CSSProperties => vars as unknown as CSSProperties;

export const LOGO_GROUPS: LogoGroup[] = [
  {
    top: true,
    hoverCls: 'typo-script',
    baseCls: 'font-script font-normal text-crimson dark:text-cream tracking-[-0.03em] mr-[-0.04em]',
    chars: [{ char: 'P', style: cssVar({ '--tx': '-14px', '--ty': '-16px', '--rot': '-8deg', '--dur': '2.6s', '--del': '0s', '--wrot': '4.2deg' }) }],
  },
  {
    top: false,
    hoverCls: 'typo-serif',
    baseCls: 'font-serif font-normal text-skysoft tracking-[-0.04em]',
    chars: [
      { char: 'o', style: cssVar({ '--tx': '-4px', '--ty': '-10px', '--rot': '5deg', '--dur': '2.3s', '--del': '0.25s', '--wrot': '4.8deg' }) },
      { char: 'r', style: cssVar({ '--tx': '0px', '--ty': '-14px', '--rot': '-4deg', '--dur': '2.8s', '--del': '0.5s', '--wrot': '4deg' }) },
      { char: 't', style: cssVar({ '--tx': '4px', '--ty': '-10px', '--rot': '6deg', '--dur': '2.4s', '--del': '0.15s', '--wrot': '5deg' }) },
    ],
  },
  {
    top: true,
    hoverCls: 'typo-script',
    baseCls: 'font-script font-normal text-crimson dark:text-cream tracking-[-0.03em] ml-[-0.02em] mr-[-0.01em]',
    chars: [
      { char: 'f', style: cssVar({ '--tx': '2px', '--ty': '-18px', '--rot': '7deg', '--dur': '2.9s', '--del': '0.65s', '--wrot': '4.5deg' }) },
      { char: 'o', style: cssVar({ '--tx': '6px', '--ty': '-8px', '--rot': '-5deg', '--dur': '2.2s', '--del': '0.35s', '--wrot': '5.2deg' }) },
    ],
  },
  {
    top: false,
    hoverCls: 'typo-serif',
    baseCls: 'font-serif font-normal text-skysoft tracking-[-0.04em]',
    chars: [
      { char: 'l', style: cssVar({ '--tx': '6px', '--ty': '-16px', '--rot': '4deg', '--dur': '2.7s', '--del': '0.8s', '--wrot': '4deg' }) },
      { char: 'i', style: cssVar({ '--tx': '10px', '--ty': '-12px', '--rot': '-6deg', '--dur': '2.5s', '--del': '0.45s', '--wrot': '4.8deg' }) },
    ],
  },
  {
    top: true,
    hoverCls: 'typo-script',
    baseCls: 'font-script font-normal text-crimson dark:text-cream tracking-[-0.03em] ml-[-0.02em]',
    chars: [{ char: 'o', style: cssVar({ '--tx': '16px', '--ty': '-10px', '--rot': '9deg', '--dur': '2.4s', '--del': '0.95s', '--wrot': '4.5deg' }) }],
  },
];

const RAW_PROJECTS: Array<Omit<ProjectItem, 'num' | 'previewImg' | 'customImg' | 'liveLabel' | 'liveLabelTh'> & Partial<Pick<ProjectItem, 'customImg' | 'liveLabel' | 'liveLabelTh'>>> = [
  {
    title: 'Time Capsule',
    tags: ['UI/UX Design', 'Frontend', 'Authentication', 'Interactive Web', 'Data Storage'],
    desc: 'An emotionally crafted digital time capsule UI/UX and web application for preserving memories, photos, and future messages with user authentication.',
    descTh: 'เว็บแอปพลิเคชันแคปซูลเวลาดิจิทัลที่ออกแบบ UI/UX อย่างประณีต สำหรับบันทึกความทรงจำ รูปภาพ และข้อความถึงอนาคต พร้อมระบบยืนยันตัวตน',
    githubUrl: 'https://github.com/nawapawn/time-capsule-app-v1',
    liveUrl: 'https://memorycapsule.vercel.app/login',
  },
  {
    title: 'MoovyEng',
    tags: ['UI/UX Design', 'React', 'Frontend', 'Groq', 'Gemini', 'Edge TTS', 'ElevenLabs', 'FFmpeg'],
    desc: 'An interactive AI-powered English learning studio UI/UX that generates short video clips and flashcards from real movie scenes.',
    descTh: 'สตูดิโอเรียนรู้ภาษาอังกฤษด้วย AI ที่ออกแบบ UI/UX ให้ใช้งานลื่นไหล สร้างคลิปวิดีโอสั้นและแฟลชการ์ดฝึกคำศัพท์จากฉากภาพยนตร์จริง',
    githubUrl: 'https://github.com/nawapawn/MoovyEng',
    liveUrl: 'https://moovyeng.vercel.app/about',
  },
  {
    title: '1st-ep (LINE Mini App)',
    customImg: 'https://lh3.googleusercontent.com/d/110hAztcyjywpBihmBtZ8elpg9UnGfkGd=w900',
    tags: ['UI/UX Design', 'Next.js', 'TypeScript', 'Tailwind CSS', 'LINE LIFF', 'Cloudflare Workers', 'Gemini'],
    desc: 'A mobile-first LINE LIFF Mini App & OA experience crafted with Next.js, Tailwind CSS, Cloudflare Workers, D1, and Gemini AI. Add Friend: @782fsyud.',
    descTh: 'ประสบการณ์ LINE LIFF Mini App และ LINE OA แบบ Mobile-First ออกแบบ UI/UX ด้วย Next.js, Tailwind CSS, Cloudflare Workers และ Gemini AI (@782fsyud)',
    githubUrl: 'https://github.com/Anuphap2/hackathon',
    liveUrl: 'https://line.me/R/ti/p/@782fsyud',
    liveLabel: 'Add LINE @782fsyud ↗',
    liveLabelTh: 'เพิ่มเพื่อน LINE @782fsyud ↗',
  },
  {
    title: 'CSMJU-SHOP',
    tags: ['UI/UX Design', 'React', 'TypeScript', 'E-Commerce', 'Frontend', 'Vercel'],
    desc: 'A modern E-Commerce storefront UI/UX and merchandise management web platform built for the Computer Science Department at Maejo University.',
    descTh: 'หน้าร้านออนไลน์และระบบจัดการสินค้าที่ออกแบบ UI/UX ทันสมัย สำหรับสาขาวิชาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยแม่โจ้',
    githubUrl: 'https://github.com/nawapawn/CSMJU-SHOP',
    liveUrl: 'https://cs-mju-shop.vercel.app/index.html',
  },
  {
    title: 'Thai MP Registry',
    tags: ['UI/UX Design', 'Frontend', 'API Integration', 'Information Architecture', 'Data Management'],
    desc: 'A clean civic information UI/UX and searchable directory of Thailand Members of Parliament designed for clear data visualization and fast lookup.',
    descTh: 'ระบบทำเนียบและฐานข้อมูลสมาชิกสภาผู้แทนราษฎรไทยที่ออกแบบ UI/UX ให้ค้นหาและอ่านข้อมูลได้ชัดเจน เข้าถึงง่าย',
    githubUrl: 'https://github.com/nawapawn/thai-mp-registry',
    liveUrl: 'https://thai-mp-registry.vercel.app/',
  },
  {
    title: 'Course Drop System',
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'UI/UX', 'Web Application'],
    desc: 'An interactive university course withdrawal simulation and management system with real-time enrollment status and prerequisite checks.',
    descTh: 'ระบบจำลองและจัดการการถอนรายวิชาของมหาวิทยาลัยแบบอินเทอร์แอคทีฟ พร้อมตรวจสอบสถานะการลงทะเบียนและเงื่อนไขรายวิชาแบบเรียลไทม์',
    githubUrl: 'https://github.com/nawapawn/course-drop-system',
    liveUrl: 'https://course-drop-system.vercel.app/',
  },
  {
    title: 'React State Management',
    tags: ['React', 'TypeScript', 'Vite', 'State Management', 'Component Architecture'],
    desc: 'A lightweight, intuitive state management library for React designed for predictable reactivity and minimal boilerplate.',
    descTh: 'ไลบรารีจัดการ State ขนาดเบาสำหรับ React ที่ออกแบบให้ทำงานอย่างเป็นระบบ คาดเดาได้ง่าย และลดความซับซ้อนของโค้ด',
    githubUrl: 'https://github.com/nawapawn/reactstatemanagementlibrary',
    liveUrl: 'https://reactstatemanagementlibrary.vercel.app/',
  },
  {
    title: 'GPA Tracker',
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Data Processing', 'UI/UX'],
    desc: 'A semester GPA and cumulative GPAX calculator and academic progress tracker to help students plan their coursework.',
    descTh: 'เว็บแอปคำนวณเกรดเฉลี่ยรายภาคเรียน (GPA) และเกรดเฉลี่ยสะสม (GPAX) เพื่อช่วยนักศึกษาวางแผนและติดตามผลการเรียน',
    githubUrl: 'https://github.com/nawapawn/gpa-tracker',
    liveUrl: 'https://gpa-tracker-six.vercel.app/',
  },
  {
    title: 'TCAS69 Portfolio',
    tags: ['Web Technologies', 'Responsive UI', 'Portfolio Development', 'UI/UX'],
    desc: 'A dedicated digital portfolio showcase web application tailored for TCAS69 university admissions.',
    descTh: 'เว็บแอปพลิเคชันแสดงแฟ้มสะสมผลงานดิจิทัล ออกแบบเฉพาะสำหรับการยื่นสมัครเข้าศึกษาต่อระดับมหาวิทยาลัยระบบ TCAS69',
    githubUrl: 'https://github.com/nawapawn/tcas69-portfolio-app',
    liveUrl: 'https://tcas69-portfolio-app.vercel.app/',
  },
  {
    title: 'Thanomsub 193 Portal',
    tags: ['Web Technologies', 'Portal Development', 'Information Presentation'],
    desc: 'An integrated community information hub, news board, and online service portal for Thanomsub 193 members.',
    descTh: 'ศูนย์รวมข้อมูลข่าวสาร บอร์ดประชาสัมพันธ์ และพอร์ทัลบริการออนไลน์แบบครบวงจรสำหรับสมาชิกถนอมทรัพย์ 193',
    githubUrl: 'https://github.com/nawapawn/thanomsub-193-portal',
    liveUrl: 'https://thanomsub-193-portal.vercel.app/',
  },
  {
    title: 'Grape Scanner',
    tags: ['Web Technologies', 'Data Processing', 'Scanner Application', 'Data Analysis'],
    desc: 'An AI computer vision application for scanning, inspecting, and grading grape quality through automated image analysis.',
    descTh: 'แอปพลิเคชันวิเคราะห์ภาพด้วย AI สำหรับสแกน ตรวจสอบ และคัดเกรดคุณภาพขององุ่นผ่านการประมวลผลภาพอัตโนมัติ',
    githubUrl: 'https://github.com/nawapawn/grape_scanner',
    liveUrl: 'https://grape-scanner-sandy.vercel.app/',
  },
];

export const PROJECTS: ProjectItem[] = RAW_PROJECTS.map((proj, idx) => ({
  customImg: '',
  liveLabel: 'Live Demo ↗',
  liveLabelTh: 'เปิดดูเว็บไซต์ ↗',
  ...proj,
  num: `${String(idx + 1).padStart(2, '0')}.`,
  previewImg: `https://s0.wp.com/mshots/v1/${encodeURIComponent(proj.liveUrl)}?w=800&h=500`,
}));

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: '1. Programming Languages',
    titleTh: '1. ภาษาโปรแกรมมิ่ง',
    items: [
      { name: 'JavaScript', slug: 'javascript' },
      { name: 'TypeScript', slug: 'typescript' },
      { name: 'Python', slug: 'python' },
      { name: 'SQL', slug: 'mysql' },
      { name: 'HTML5', slug: 'html5' },
      { name: 'CSS3', custom: 'css3' },
    ],
  },
  {
    title: '2. Frontend Development',
    titleTh: '2. การพัฒนา Frontend',
    items: [
      { name: 'React.js', slug: 'react' },
      { name: 'Next.js', slug: 'nextdotjs' },
      { name: 'Vite', slug: 'vite' },
      { name: 'Tailwind CSS', slug: 'tailwindcss' },
      { name: 'Responsive Design', lucide: 'monitor-smartphone' },
    ],
  },
  {
    title: '3. Backend & API',
    titleTh: '3. Backend และ API',
    items: [
      { name: 'Node.js', slug: 'nodedotjs' },
      { name: 'Express.js', slug: 'express' },
      { name: 'REST API', lucide: 'workflow' },
      { name: 'LINE Messaging API', slug: 'line' },
      { name: 'LINE LIFF SDK', slug: 'line' },
    ],
  },
  {
    title: '4. Database & Cloud',
    titleTh: '4. ฐานข้อมูลและคลาวด์',
    items: [
      { name: 'SQL (PostgreSQL)', slug: 'postgresql' },
      { name: 'NoSQL (MongoDB)', slug: 'mongodb' },
      { name: 'Supabase', slug: 'supabase' },
      { name: 'Firebase', slug: 'firebase' },
    ],
  },
  {
    title: '5. AI & Machine Learning',
    titleTh: '5. AI และ Machine Learning',
    items: [
      { name: 'Google Gemini', slug: 'googlegemini' },
      { name: 'Groq API', custom: 'groq' },
      { name: 'ElevenLabs', slug: 'elevenlabs' },
      { name: 'Microsoft Edge TTS', custom: 'edge' },
    ],
  },
  {
    title: '6. Media Processing',
    titleTh: '6. การประมวลผลสื่อและเสียง',
    items: [
      { name: 'FFmpeg', slug: 'ffmpeg' },
      { name: 'Text-to-Speech', lucide: 'audio-lines' },
      { name: 'Subtitle Processing', lucide: 'captions' },
    ],
  },
  {
    title: '7. Development & Deployment',
    titleTh: '7. เครื่องมือพัฒนาและ Deploy',
    wide: true,
    items: [
      { name: 'Git', slug: 'git' },
      { name: 'GitHub', slug: 'github' },
      { name: 'Docker', slug: 'docker' },
      { name: 'Postman', slug: 'postman' },
      { name: 'Playwright', custom: 'playwright' },
      { name: 'VS Code', custom: 'vscode' },
      { name: 'npm', slug: 'npm' },
      { name: 'Vercel', slug: 'vercel' },
      { name: 'Google Stitch', custom: 'stitch' },
      { name: 'Antigravity', custom: 'antigravity' },
    ],
  },
];

export const NAV_ITEMS = [
  { label: 'Home', step: 0, action: 'step' as const },
  { label: 'About', step: 1, action: 'step' as const },
  { label: 'Project', step: 2, action: 'step' as const },
  { label: 'Education', step: 3, action: 'step' as const },
  { label: 'Skills', step: 4, action: 'step' as const },
  { label: 'Contact', step: 5, action: 'step' as const },
  { label: 'Resume', step: 6, action: 'resume' as const },
];

export const SECTIONS: SectionItem[] = [
  { id: 'hero', label: 'Home', type: 'hero' },
  { id: 'about', label: 'About', type: 'about', headingPrefix: 'About', headingScript: 'Me' },
  { id: 'projects', label: 'Project', type: 'projects', headingPrefix: 'Selected', headingScript: 'Projects' },
  { id: 'education', label: 'Education', type: 'education', headingPrefix: 'My', headingScript: 'Education' },
  { id: 'skills', label: 'Skills', type: 'skills', headingPrefix: 'Technical', headingScript: 'Skills' },
  { id: 'contact', label: 'Contact', type: 'contact', headingPrefix: 'Get in', headingScript: 'Contact' },
  { id: 'resume', label: 'Resume', type: 'resume', headingPrefix: 'My', headingScript: 'Resume' },
];
