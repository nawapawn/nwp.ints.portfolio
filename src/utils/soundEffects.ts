/**
 * ============================================================================
 * Cute Interactive Sound Effects Synthesizer (Web Audio API)
 * ============================================================================
 * สร้างเสียงเอฟเฟกต์น่ารักๆ แบบสุ่มโน้ตไม่ซ้ำเดิม (C-Major Pentatonic / Kalimba / Bubble)
 * โดยไม่ต้องโหลดไฟล์ MP3 ภายนอก:
 * - playClickSound()  : เสียงคลิกแบบฟองสบู่ / มาริมบานุ่มๆ สุ่มโน้ตไม่ซ้ำกัน
 * - playScrollSound() : เสียงหยดน้ำ / พิณเบาๆ ไล่ระดับขึ้น-ลงตามทิศทางสกรอลล์
 * - playSelectSound() : เสียงกระดิ่งวิ้งๆ 2 โน้ต (Chime Arpeggio) เมื่อคลุมข้อความ
 * - playLampSound()   : เสียงคลิกสวิตช์โคมไฟแบบวินเทจ
 * ============================================================================
 */

let sharedCtx: AudioContext | null = null;
let lastClickIdx = -1;
let lastScrollIdx = -1;
let lastSelectIdx = -1;
let lastScrollTime = 0;

/** ชุดโน้ต Pentatonic โทนใส น่ารัก ฟังสบายหู (Hz) */
const CLICK_NOTES = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];
const SCROLL_NOTES = [440.0, 493.88, 523.25, 587.33, 659.25, 783.99];
const SELECT_CHORDS: ReadonlyArray<[number, number]> = [
  [659.25, 987.77], // E5 -> B5
  [587.33, 880.0],  // D5 -> A5
  [523.25, 783.99], // C5 -> G5
  [783.99, 1174.66], // G5 -> D6
  [698.46, 1046.5], // F5 -> C6
];

/** คืนค่า AudioContext กลางและปลุกให้พร้อมทำงานเมื่อผู้ใช้มีปฏิสัมพันธ์ */
function getAudioContext(): AudioContext | null {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedCtx) sharedCtx = new AudioCtx();
    if (sharedCtx.state === 'suspended') {
      sharedCtx.resume().catch(() => {});
    }
    return sharedCtx;
  } catch {
    return null;
  }
}

/** สุ่ม index ใหม่ที่ไม่ซ้ำกับครั้งก่อนหน้า */
function pickNonRepeatingIndex(length: number, lastIdx: number): number {
  if (length <= 1) return 0;
  let next = Math.floor(Math.random() * length);
  if (next === lastIdx) {
    next = (next + 1 + Math.floor(Math.random() * (length - 1))) % length;
  }
  return next;
}

/**
 * เสียงคลิกน่ารักแบบ Bubble Pop / Kalimba นุ่มๆ (สุ่มโน้ตไม่ซ้ำกันทุกครั้งที่คลิก)
 */
export function playClickSound(muted: boolean): void {
  if (muted) return;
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
    // เด้งความถี่ขึ้นเล็กน้อยให้ได้ฟีล "ป๊อป" น่ารัก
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
    // ข้ามเงียบๆ หากเบราว์เซอร์บล็อกเสียง
  }
}

/**
 * เสียงสกรอลล์เมาส์แบบหยดน้ำ / พิณเบาๆ ไล่ระดับตามทิศทาง (มี throttle กันเสียงรัวเกินไป)
 */
export function playScrollSound(direction: 'up' | 'down', muted: boolean): void {
  if (muted) return;
  const nowMs = Date.now();
  if (nowMs - lastScrollTime < 130) return;
  lastScrollTime = nowMs;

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
    const startFreq = direction === 'up' ? baseFreq * 0.92 : baseFreq * 1.08;
    const endFreq = direction === 'up' ? baseFreq * 1.18 : baseFreq * 0.82;

    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.065);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.055, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.075);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.08);
  } catch {
    // ข้ามเงียบๆ
  }
}

/**
 * เสียงคลุมข้อความแบบกระดิ่งวิ้งๆ 2 โน้ต (Sparkle Chime) ไม่ซ้ำคู่โน้ตเดิม
 */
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
    // ข้ามเงียบๆ
  }
}

/**
 * เสียงคลิกสวิตช์โคมไฟแบบวินเทจ
 */
export function playLampSound(isDark: boolean, muted: boolean): void {
  if (muted) return;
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
    // ข้ามเงียบๆ
  }
}
