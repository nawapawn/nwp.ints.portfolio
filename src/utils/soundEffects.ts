/**
 * ============================================================================
 * Interactive Sound Effects Player (Local Pixabay MP3 + Web Audio Fallback)
 * ============================================================================
 * รองรับไฟล์เสียงจริงจาก Pixabay ในโฟลเดอร์ `public/sounds/`:
 * - /sounds/click.mp3       (Mouse Click 290204)
 * - /sounds/scroll.mp3      (Paper Slide Short 478835)
 * - /sounds/lamp.mp3        (Light Switch 81967)
 * - /sounds/pdf-success.mp3 (Twinkle Sparkle 115095 — เล่นเมื่อดาวน์โหลด PDF สำเร็จ)
 *
 * หากยังไม่ได้วางไฟล์ .mp3 ลงใน public/sounds/ ระบบจะสลับไปใช้เสียงสังเคราะห์
 * Web Audio API ให้อัตโนมัติโดยไม่เกิด Error
 * ============================================================================
 */

type SoundKey = 'click' | 'scroll' | 'lamp' | 'pdfSuccess';

const SOUND_PATHS: Record<SoundKey, string> = {
  click: '/sounds/click.mp3',
  scroll: '/sounds/scroll.mp3',
  lamp: '/sounds/lamp.mp3',
  pdfSuccess: '/sounds/pdf-success.mp3',
};

const audioPool: Partial<Record<SoundKey, HTMLAudioElement>> = {};
const missingAudio = new Set<SoundKey>();

let sharedCtx: AudioContext | null = null;
let lastClickIdx = -1;
let lastScrollIdx = -1;
let lastSelectIdx = -1;
let lastScrollTime = 0;
let lastLampTime = 0;

const CLICK_NOTES = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];
const SCROLL_NOTES = [440.0, 493.88, 523.25, 587.33, 659.25, 783.99];
const SELECT_CHORDS: ReadonlyArray<[number, number]> = [
  [659.25, 987.77],
  [587.33, 880.0],
  [523.25, 783.99],
  [783.99, 1174.66],
  [698.46, 1046.5],
];

function getAudioContext(): AudioContext | null {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedCtx) sharedCtx = new AudioCtx();
    if (sharedCtx.state === 'suspended') sharedCtx.resume().catch(() => {});
    return sharedCtx;
  } catch {
    return null;
  }
}

function pickNonRepeatingIndex(length: number, lastIdx: number): number {
  if (length <= 1) return 0;
  let next = Math.floor(Math.random() * length);
  if (next === lastIdx) {
    next = (next + 1 + Math.floor(Math.random() * (length - 1))) % length;
  }
  return next;
}

/**
 * พยายามเล่นไฟล์ MP3 จาก `public/sounds/` ก่อน
 * หากไฟล์ไม่มีหรือโหลดไม่สำเร็จ จะเรียก fallbackFn (Web Audio) ทันที
 */
function playFileOrFallback(
  key: SoundKey,
  options: { volume?: number; playbackRate?: number },
  fallbackFn: () => void
): void {
  if (missingAudio.has(key)) {
    fallbackFn();
    return;
  }

  try {
    let baseAudio = audioPool[key];
    if (!baseAudio) {
      baseAudio = new Audio(SOUND_PATHS[key]);
      baseAudio.preload = 'auto';
      baseAudio.addEventListener('error', () => {
        missingAudio.add(key);
      });
      audioPool[key] = baseAudio;
    }

    const instance = baseAudio.cloneNode(true) as HTMLAudioElement;
    instance.volume = options.volume ?? 0.55;
    instance.playbackRate = options.playbackRate ?? 1;

    const playPromise = instance.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        missingAudio.add(key);
        fallbackFn();
      });
    }
  } catch {
    missingAudio.add(key);
    fallbackFn();
  }
}

/** 1. เสียงคลิกเมาส์ (ใช้ /sounds/click.mp3 พร้อมสุ่ม pitch เล็กน้อยให้ไม่ซ้ำซาก) */
export function playClickSound(muted: boolean): void {
  if (muted) return;
  // ป้องกันเสียงคลิกดังซ้อนกับเสียงดึงสายโคมไฟ
  if (Date.now() - lastLampTime < 280) return;
  const randomRate = 0.94 + Math.random() * 0.14;

  playFileOrFallback('click', { volume: 0.45, playbackRate: randomRate }, () => {
    const ctx = getAudioContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const idx = pickNonRepeatingIndex(CLICK_NOTES.length, lastClickIdx);
      lastClickIdx = idx;
      const baseFreq = CLICK_NOTES[idx] ?? 659.25;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq * 0.88, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.12, now + 0.045);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.09, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.075);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.08);
    } catch {
      // ignore
    }
  });
}

/** 2. เสียงสกรอลล์เมาส์ขึ้น-ลง (ใช้ /sounds/scroll.mp3 ปรับโทนขึ้น/ลงตามทิศทาง) */
export function playScrollSound(direction: 'up' | 'down', muted: boolean): void {
  if (muted) return;
  const nowMs = Date.now();
  if (nowMs - lastScrollTime < 150) return;
  lastScrollTime = nowMs;

  const rate = direction === 'up' ? 1.08 : 0.92;
  playFileOrFallback('scroll', { volume: 0.4, playbackRate: rate }, () => {
    const ctx = getAudioContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const idx = pickNonRepeatingIndex(SCROLL_NOTES.length, lastScrollIdx);
      lastScrollIdx = idx;
      const baseFreq = SCROLL_NOTES[idx] ?? 523.25;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(direction === 'up' ? baseFreq * 0.92 : baseFreq * 1.08, now);
      osc.frequency.exponentialRampToValueAtTime(direction === 'up' ? baseFreq * 1.18 : baseFreq * 0.82, now + 0.065);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.055, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.075);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.08);
    } catch {
      // ignore
    }
  });
}

/** 3. เสียงสวิตช์โคมไฟ (ใช้ /sounds/lamp.mp3) */
export function playLampSound(isDark: boolean, muted: boolean): void {
  if (muted) return;
  lastLampTime = Date.now();

  playFileOrFallback('lamp', { volume: 0.6, playbackRate: isDark ? 0.95 : 1.05 }, () => {
    const ctx = getAudioContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(isDark ? 920 : 1280, now);
      osc.frequency.exponentialRampToValueAtTime(180, now + 0.032);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.036);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.04);
    } catch {
      // ignore
    }
  });
}

/** 4. เสียงดาวน์โหลด PDF สำเร็จ (ใช้ /sounds/pdf-success.mp3 — Twinkle Sparkle) */
export function playPdfSuccessSound(muted: boolean): void {
  if (muted) return;

  playFileOrFallback('pdfSuccess', { volume: 0.6, playbackRate: 1 }, () => {
    const ctx = getAudioContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const start = now + i * 0.065;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.08, start + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.23);
      });
    } catch {
      // ignore
    }
  });
}

const LOGO_SCALE_NOTES = [
  523.25, // P -> C5 (โด)
  587.33, // o -> D5 (เร)
  659.25, // r -> E5 (มี)
  698.46, // t -> F5 (ฟา)
  783.99, // f -> G5 (ซอล)
  880.0,  // o -> A5 (ลา)
  987.77, // l -> B5 (ที)
  1046.5, // i -> C6 (โดสูง)
  1174.66, // o -> D6 (เรสูง)
];

/** 6. เสียงโน้ตดนตรีไล่ระดับ (โด เร มี ฟา ซอล ลา ที โด เร) เฉพาะตอน Hover ตัวอักษรคำว่า Portfolio */
export function playLogoNote(letterIndex: number, muted: boolean): void {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const freq = LOGO_SCALE_NOTES[letterIndex % LOGO_SCALE_NOTES.length] ?? 523.25;

    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();
    const overtoneGain = ctx.createGain();

    // โทนเสียงคาลิมบา / กล่องดนตรีนุ่มๆ
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.34);

    overtoneGain.gain.setValueAtTime(0.001, now);
    overtoneGain.gain.linearRampToValueAtTime(0.022, now + 0.01);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.16);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    gain.connect(ctx.destination);
    overtoneGain.connect(ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 0.35);
    overtone.stop(now + 0.17);
  } catch {
    // ignore
  }
}

/** 5. เสียงคลุมข้อความแบบกระดิ่งวิ้งๆ 2 โน้ต */
export function playSelectSound(muted: boolean): void {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const idx = pickNonRepeatingIndex(SELECT_CHORDS.length, lastSelectIdx);
    lastSelectIdx = idx;
    const [note1, note2] = SELECT_CHORDS[idx] ?? [659.25, 987.77];
    [note1, note2].forEach((freq, i) => {
      const start = now + i * 0.055;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.075, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.17);
    });
  } catch {
    // ignore
  }
}
