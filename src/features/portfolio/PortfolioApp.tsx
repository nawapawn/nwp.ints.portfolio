import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent, type CSSProperties, type PointerEvent, type SyntheticEvent } from 'react';
import { Check, ChevronDown, ChevronLeft, ChevronRight, Download, Moon, Phone, Sun, Volume2, VolumeX, X } from 'lucide-react';
import {
  EDUCATION,
  LOGO_GROUPS,
  NAV_ITEMS,
  PROFILE,
  PROFILE_FALLBACKS,
  PROJECTS,
  SECTIONS,
  SKILL_CATEGORIES,
  type Lang,
  type ProjectItem,
} from '@/data/portfolio';
import { exportResumePdf } from '@/utils/pdfExport';
import { playClickSound, playLampSound, playLogoNote, playPdfSuccessSound, playScrollSound, playSelectSound } from '@/utils/soundEffects';
import { MobileChrome } from '@features/portfolio/MobileChrome';
import { PendantLamp } from '@features/portfolio/PendantLamp';
import { ResumeSheet } from '@features/portfolio/ResumeSheet';

/**
 * PortfolioApp — React Client Island หลักของหน้า Portfolio
 * แปลงจาก Alpine.js เดิมมาเป็น React 19 + TypeScript Strict + Tailwind CSS v4
 */
export default function PortfolioApp() {
  const [isDark, setIsDark] = useState(false);
  const [lang, setLang] = useState<Lang>('en');
  const [activeStep, setActiveStep] = useState(0);
  const [projectIndex, setProjectIndex] = useState(0);
  const [controlsVisible, setControlsVisible] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  // สถานะโคมไฟดึงสาย
  const [lampPulling, setLampPulling] = useState(false);
  const [isLampDragging, setIsLampDragging] = useState(false);
  const [lampDragY, setLampDragY] = useState(0);
  const lampWasDraggedRef = useRef(false);

  // สถานะ Parallax โลโก้หน้า Hero
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isPressed, setIsPressed] = useState(false);

  // สถานะการลาก 3D Laptop Carousel
  const [isCarouselDragging, setIsCarouselDragging] = useState(false);
  const [carouselDragOffset, setCarouselDragOffset] = useState(0);
  const carouselStartXRef = useRef(0);

  // สถานะโปรเจกต์ รูปโปรไฟล์ คัดลอกเบอร์ และสร้าง PDF
  const [projects, setProjects] = useState<ProjectItem[]>(PROJECTS);
  const [profileImg, setProfileImg] = useState<string>(PROFILE_FALLBACKS[0] ?? '');
  const profileFallbackIdxRef = useRef(0);
  const [phoneCopied, setPhoneCopied] = useState(false);
  const [pdfGenerating, setPdfGenerating] = useState(false);
  const [soundMuted, setSoundMuted] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [openSkillIdx, setOpenSkillIdx] = useState<number | null>(0);
  const [activeMobileCharIdx, setActiveMobileCharIdx] = useState<number | null>(null);
  const mobileCharTimerRef = useRef<number | null>(null);
  const lastMobileCharIdxRef = useRef<number | null>(null);
  const lastSelectedTextRef = useRef('');

  // Refs สำหรับจัดการแอนิเมชันและ Touch Swipe
  const isAnimatingRef = useRef(false);
  const touchStartRef = useRef({ x: 0, y: 0 });
  const phoneTimerRef = useRef<number | null>(null);

  const currentProject = projects[projectIndex] ?? projects[0]!;

  // ซิงก์คลาส `.dark` บน <html> และ localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('portfolio_theme_dark');
    if (savedTheme !== null) {
      const dark = savedTheme === 'true';
      setIsDark(dark);
      document.documentElement.classList.toggle('dark', dark);
    }

    const savedLang = localStorage.getItem('portfolio_lang');
    if (savedLang === 'th' || savedLang === 'en') setLang(savedLang);

    const savedMuted = localStorage.getItem('portfolio_sound_muted');
    if (savedMuted === 'true') setSoundMuted(true);

    const timer = window.setTimeout(() => setControlsVisible(true), 120);
    return () => window.clearTimeout(timer);
  }, []);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      localStorage.setItem('portfolio_theme_dark', String(next));
      return next;
    });
  }, []);

  const toggleLang = useCallback(() => {
    setLang((prev) => {
      const next: Lang = prev === 'en' ? 'th' : 'en';
      localStorage.setItem('portfolio_lang', next);
      return next;
    });
  }, []);

  const toggleSound = useCallback(() => {
    setSoundMuted((prev) => {
      const next = !prev;
      localStorage.setItem('portfolio_sound_muted', String(next));
      if (!next) playClickSound(false);
      return next;
    });
  }, []);

  const pullLampSwitch = useCallback(() => {
    setLampPulling(false);
    requestAnimationFrame(() => setLampPulling(true));
    playLampSound(isDark, soundMuted);
    toggleTheme();
    window.setTimeout(() => setLampPulling(false), 500);
  }, [isDark, soundMuted, toggleTheme]);

  const startLampCordDrag = useCallback(
    (e: PointerEvent<SVGGElement>) => {
      const startY = e.clientY;
      let latestDragY = 0;
      setIsLampDragging(true);
      lampWasDraggedRef.current = false;
      setLampDragY(0);

      const onMove = (moveEvent: globalThis.PointerEvent) => {
        const dy = moveEvent.clientY - startY;
        if (dy > 3) lampWasDraggedRef.current = true;
        latestDragY = Math.max(0, Math.min(26, dy * 0.72));
        setLampDragY(latestDragY);
      };

      const onUp = () => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
        setIsLampDragging(false);
        setLampDragY(0);
        if (latestDragY >= 8 || !lampWasDraggedRef.current) {
          pullLampSwitch();
        }
        window.setTimeout(() => {
          lampWasDraggedRef.current = false;
        }, 60);
      };

      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
    },
    [pullLampSwitch]
  );

  const goToStep = useCallback((step: number) => {
    setResumeModalOpen(false);
    const clamped = Math.max(0, Math.min(SECTIONS.length - 1, step));
    setActiveStep((prev) => {
      if (clamped === prev || isAnimatingRef.current) return prev;
      isAnimatingRef.current = true;
      window.setTimeout(() => {
        isAnimatingRef.current = false;
      }, 700);
      return clamped;
    });
  }, []);

  const nextProject = useCallback(() => {
    setProjectIndex((prev) => (prev + 1) % projects.length);
  }, [projects.length]);

  const prevProject = useCallback(() => {
    setProjectIndex((prev) => (prev - 1 + projects.length) % projects.length);
  }, [projects.length]);

  // Global Event Listeners (Wheel, Touch, Keydown, Pointer)
  useEffect(() => {
    const onPointerMove = (e: globalThis.PointerEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      });
    };
    const onPointerDown = (e: globalThis.PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && !target.closest('button, a, input, label, [role="button"], [role="switch"]')) {
        setIsPressed(true);
      }
    };
    const onPointerUp = () => {
      setIsPressed(false);
      // ตรวจจับการคลุมข้อความ (Text Selection) เพื่อเล่นเสียงกระดิ่งวิ้งๆ ไม่ซ้ำกัน
      window.setTimeout(() => {
        const selected = window.getSelection()?.toString().trim() ?? '';
        if (selected.length > 0 && selected !== lastSelectedTextRef.current) {
          lastSelectedTextRef.current = selected;
          playSelectSound(soundMuted);
        } else if (selected.length === 0) {
          lastSelectedTextRef.current = '';
        }
      }, 10);
    };

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      // ไม่เล่นเสียงคลิกซ้ำกับโคมไฟ (โคมไฟมีเสียงสวิตช์เฉพาะของตัวเอง) หรือขณะคลุมข้อความ
      if (target?.closest('.lamp-fixture-group')) return;
      if ((window.getSelection()?.toString().trim().length ?? 0) > 0) return;
      playClickSound(soundMuted);
    };

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) >= 12) {
        playScrollSound(e.deltaY > 0 ? 'down' : 'up', soundMuted);
      }
      if (resumeModalOpen || isAnimatingRef.current || Math.abs(e.deltaY) < 24) return;
      goToStep(activeStep + (e.deltaY > 0 ? 1 : -1));
    };

    const onTouchStart = (e: TouchEvent) => {
      if (resumeModalOpen || !e.touches.length) return;
      touchStartRef.current = { x: e.touches[0]!.clientX, y: e.touches[0]!.clientY };
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (resumeModalOpen || !e.changedTouches.length) return;
      const dy = e.changedTouches[0]!.clientY - touchStartRef.current.y;
      const dx = e.changedTouches[0]!.clientX - touchStartRef.current.x;
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 45) {
        goToStep(activeStep + (dy < 0 ? 1 : -1));
      }
    };

    const onKeydown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && resumeModalOpen) {
        e.preventDefault();
        setResumeModalOpen(false);
        return;
      }
      if (resumeModalOpen) return;

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        goToStep(activeStep + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        goToStep(activeStep - 1);
      } else if (activeStep === 2 && e.key === 'ArrowRight') {
        e.preventDefault();
        nextProject();
      } else if (activeStep === 2 && e.key === 'ArrowLeft') {
        e.preventDefault();
        prevProject();
      }
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('click', onClick);
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKeydown);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('click', onClick);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKeydown);
    };
  }, [activeStep, goToStep, nextProject, prevProject, resumeModalOpen, soundMuted]);

  const logoStyle: CSSProperties = useMemo(() => {
    if (activeStep === 0) {
      const offsetX = mousePos.x * (isPressed ? 26 : 14);
      const offsetY = mousePos.y * (isPressed ? 20 : 10);
      const scale = isPressed ? 0.96 : 1;
      const transition = isPressed
        ? 'transform 0.2s ease-out, top 0.8s cubic-bezier(0.22, 1, 0.36, 1), left 0.8s cubic-bezier(0.22, 1, 0.36, 1)'
        : 'transform 0.65s cubic-bezier(0.16, 1, 0.3, 1), top 0.8s cubic-bezier(0.22, 1, 0.36, 1), left 0.8s cubic-bezier(0.22, 1, 0.36, 1)';
      return {
        top: '48%',
        left: '50%',
        transform: `translate3d(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px), 0) scale(${scale})`,
        transition,
      };
    }
    return {
      top: '14px',
      left: '16px',
      transform: 'translate3d(0, 0, 0) scale(1)',
      transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
    };
  }, [activeStep, isPressed, mousePos.x, mousePos.y]);

  const getCircularOffset = (index: number) => {
    const total = projects.length;
    let diff = index - projectIndex;
    while (diff > total / 2) diff -= total;
    while (diff < -total / 2) diff += total;
    return diff;
  };

  const getLaptopSlotStyle = (index: number): CSSProperties => {
    const offset = getCircularOffset(index);
    const dragShift = isCarouselDragging ? carouselDragOffset / 240 : 0;
    const pos = offset + dragShift;
    const absPos = Math.abs(pos);

    if (absPos > 2.6) {
      return {
        opacity: 0,
        pointerEvents: 'none',
        transform: 'translate3d(-50%, -50%, -350px) scale(0.45)',
        zIndex: 1,
      };
    }

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
    const xSpacing = isMobile ? 155 : 295;
    const translateX = pos * xSpacing;
    const translateZ = -absPos * (isMobile ? 95 : 155);
    const rotateY = Math.max(-34, Math.min(34, -pos * 24));
    const scale = Math.max(0.55, 1 - absPos * 0.22);
    const opacity = Math.max(0, 1 - Math.max(0, absPos - 0.85) * 0.65);
    const zIndex = Math.round(30 - absPos * 10);

    return {
      transform: `translate3d(calc(-50% + ${translateX}px), -50%, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
      opacity,
      zIndex,
      pointerEvents: absPos < 1.6 ? 'auto' : 'none',
    };
  };

  const onProfileImgError = (e: SyntheticEvent<HTMLImageElement>) => {
    profileFallbackIdxRef.current += 1;
    const nextFallback = PROFILE_FALLBACKS[profileFallbackIdxRef.current];
    if (nextFallback) {
      setProfileImg(nextFallback);
      e.currentTarget.src = nextFallback;
    } else {
      e.currentTarget.onerror = null;
    }
  };

  const onProfileFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setProfileImg(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const onProjectImgError = (e: SyntheticEvent<HTMLImageElement>, proj: ProjectItem) => {
    if (proj.customImg) {
      setProjects((prev) => prev.map((p) => (p.num === proj.num ? { ...p, customImg: '' } : p)));
      e.currentTarget.src = proj.previewImg;
      return;
    }
    e.currentTarget.onerror = null;
    e.currentTarget.src = `https://placehold.co/800x500/fdfaf2/940501?text=${encodeURIComponent(proj.title)}`;
  };

  const copyPhoneNumber = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(PROFILE.phoneRaw).catch(() => {});
    }
    setPhoneCopied(true);
    if (phoneTimerRef.current) window.clearTimeout(phoneTimerRef.current);
    phoneTimerRef.current = window.setTimeout(() => setPhoneCopied(false), 2200);
  };

  const handleDownloadPdf = async () => {
    if (pdfGenerating) return;
    setPdfGenerating(true);
    try {
      await exportResumePdf({ lang, profileImg, projects });
      playPdfSuccessSound(soundMuted);
    } finally {
      setPdfGenerating(false);
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden select-none">
      {/* 1. โลโก้ "Portfolio" (Desktop Only — บนมือถือใช้ MobileChrome + Hero แนวตั้ง) */}
      <div
        onClick={() => activeStep > 0 && goToStep(0)}
        style={logoStyle}
        className={`hidden md:block fixed select-none ${activeStep > 0 ? 'logo-minimized cursor-pointer z-40' : 'z-20 pointer-events-auto'}`}
      >
        <h1
          id="portfolio-logo"
          aria-label="Portfolio"
          onTouchMove={(e) => {
            if (activeStep !== 0) return;
            const touch = e.touches[0];
            if (!touch) return;
            const el = document.elementFromPoint(touch.clientX, touch.clientY) as HTMLElement | null;
            const idxAttr = el?.getAttribute('data-logo-idx');
            if (idxAttr === null || idxAttr === undefined) return;
            const idx = Number(idxAttr);
            if (!Number.isNaN(idx) && idx !== lastMobileCharIdxRef.current) {
              lastMobileCharIdxRef.current = idx;
              playLogoNote(idx, soundMuted);
              setActiveMobileCharIdx(idx);
              if (mobileCharTimerRef.current) window.clearTimeout(mobileCharTimerRef.current);
              mobileCharTimerRef.current = window.setTimeout(() => setActiveMobileCharIdx(null), 420);
            }
          }}
          onTouchEnd={() => {
            lastMobileCharIdxRef.current = null;
          }}
          className={`relative inline-flex items-baseline select-none leading-none whitespace-nowrap transition-all duration-700 ${
            activeStep === 0 ? 'p-3 sm:p-8 text-[clamp(52px,17vw,320px)] cursor-pointer' : 'text-[1.45rem] sm:text-[1.85rem]'
          }`}
        >
          {LOGO_GROUPS.map((grp, gIdx) => {
            const startIdx = LOGO_GROUPS.slice(0, gIdx).reduce((sum, g) => sum + g.chars.length, 0);
            return (
              <span key={gIdx} className={grp.top ? 'relative z-20' : 'relative z-10'}>
                {grp.chars.map((ch, cIdx) => {
                  const charIdx = startIdx + cIdx;
                  return (
                    <span
                      key={cIdx}
                      data-logo-idx={charIdx}
                      style={ch.style}
                      onMouseEnter={() => {
                        if (activeStep === 0) playLogoNote(charIdx, soundMuted);
                      }}
                      onPointerDown={(e) => {
                        if (activeStep !== 0 || e.pointerType === 'mouse') return;
                        e.stopPropagation();
                        lastMobileCharIdxRef.current = charIdx;
                        playLogoNote(charIdx, soundMuted);
                        setActiveMobileCharIdx(charIdx);
                        if (mobileCharTimerRef.current) window.clearTimeout(mobileCharTimerRef.current);
                        mobileCharTimerRef.current = window.setTimeout(() => setActiveMobileCharIdx(null), 420);
                      }}
                      className={`${activeStep === 0 ? `typo-char ${grp.hoverCls}` : 'wiggle-char'} ${grp.baseCls} ${
                        activeStep === 0 && activeMobileCharIdx === charIdx ? 'typo-char-active' : ''
                      }`}
                    >
                      {ch.char}
                    </span>
                  );
                })}
              </span>
            );
          })}
        </h1>
      </div>

      {/* 2. โคมไฟแขวนแบบวินเทจ */}
      <PendantLamp
        isDark={isDark}
        controlsVisible={controlsVisible}
        lampPulling={lampPulling}
        isLampDragging={isLampDragging}
        lampDragY={lampDragY}
        onLampClick={() => {
          if (!lampWasDraggedRef.current) pullLampSwitch();
        }}
        onPullSwitch={pullLampSwitch}
        onStartCordDrag={startLampCordDrag}
      />

      {/* 3. ปุ่มสลับภาษา & ธีมมุมขวาบน (Desktop Only — บนมือถืออยู่ใน Drawer) */}
      <div
        className={`hidden md:flex fixed top-3.5 right-3.5 sm:top-5 sm:right-5 z-40 items-center gap-1.5 sm:gap-2 transition-all duration-1000 ease-out ${
          controlsVisible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-2 pointer-events-none'
        }`}
      >
        <button
          type="button"
          onClick={toggleLang}
          title={lang === 'en' ? 'แปลคำอธิบายเป็นภาษาไทย (TH)' : 'Switch descriptions to English (EN)'}
          className="px-2.5 py-1 rounded-full border border-roseborder/80 dark:border-cream/35 bg-cream/85 dark:bg-cream/15 text-crimson dark:text-cream font-sans text-[11px] sm:text-xs font-semibold tracking-wide transition-all hover:scale-105 active:scale-95 focus:outline-none cursor-pointer"
        >
          {lang === 'en' ? 'TH' : 'EN'}
        </button>

        <button
          type="button"
          onClick={toggleSound}
          title={soundMuted ? 'เปิดเสียงเอฟเฟกต์ (Unmute)' : 'ปิดเสียงเอฟเฟกต์ (Mute)'}
          aria-label={soundMuted ? 'Unmute sound effects' : 'Mute sound effects'}
          className="p-2 rounded-full transition-all hover:scale-110 active:scale-95 focus:outline-none text-crimson dark:text-cream cursor-pointer"
        >
          {soundMuted ? <VolumeX className="w-5 h-5 opacity-60" /> : <Volume2 className="w-5 h-5" />}
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          title={isDark ? 'Switch to Day Mode' : 'Switch to Night Mode'}
          aria-label={isDark ? 'Switch to Day Mode' : 'Switch to Night Mode'}
          className="p-2 rounded-full transition-all hover:scale-110 active:scale-95 focus:outline-none text-crimson dark:text-cream cursor-pointer"
        >
          {isDark ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
        </button>
      </div>

      {/* 4. จุดบอกตำแหน่งสไลด์ด้านขวา (Desktop Only) */}
      <aside
        aria-label="Section progress"
        className={`hidden md:flex fixed right-1 sm:right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-2.5 sm:gap-3.5 transition-all duration-1000 ease-out ${
          controlsVisible ? 'opacity-100 translate-x-0 pointer-events-auto' : 'opacity-0 translate-x-3 pointer-events-none'
        }`}
      >
        {SECTIONS.map((sec, idx) => (
          <button
            key={sec.id}
            type="button"
            onClick={() => goToStep(idx)}
            title={sec.label}
            aria-label={sec.label}
            className="group relative flex items-center justify-center w-3.5 h-3.5 sm:w-4 sm:h-4 focus:outline-none cursor-pointer"
          >
            <span
              className={`rounded-full transition-all duration-300 ${
                activeStep === idx
                  ? 'w-2 h-2 sm:w-2.5 sm:h-2.5 bg-crimson dark:bg-cream scale-110'
                  : 'w-1.5 h-1.5 bg-roseborder dark:bg-cream/40 group-hover:bg-crimson/70 dark:group-hover:bg-cream/80 group-hover:scale-125'
              }`}
            />
          </button>
        ))}
      </aside>

      {/* 5. พื้นที่สไลด์ทั้ง 7 หน้า (เปิด select-text เพื่อให้คลุมข้อความได้) */}
      <main className="relative z-10 w-full h-full overflow-hidden select-text">
        {SECTIONS.map((sec, idx) => (
          <section
            key={sec.id}
            aria-hidden={activeStep !== idx}
            style={{
              transform: `translate3d(0, ${(idx - activeStep) * 100}%, 0)`,
              transition: 'transform 0.85s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="safe-section-scroll absolute inset-0 w-full h-full overflow-y-auto md:overflow-hidden flex flex-col justify-start md:justify-center px-4 sm:px-8 md:px-24 lg:px-32 pt-[calc(5.25rem+env(safe-area-inset-top))] pb-[calc(5.25rem+env(safe-area-inset-bottom))] md:pt-16 md:pb-16 will-change-transform"
          >
            {/* STEP 0: HERO (แสดงเฉพาะโลโก้ Portfolio กลางจอทั้ง Desktop และ Mobile พร้อมเสียงโน้ต + เอฟเฟกต์เมื่อสัมผัสบนมือถือ) */}
            {sec.type === 'hero' && (
              <>
                <div className="hidden md:block w-full h-full pointer-events-none" />
                <div className="md:hidden w-full my-auto flex flex-col items-center justify-center text-center px-2 py-6">
                  <div
                    onTouchMove={(e) => {
                      const touch = e.touches[0];
                      if (!touch) return;
                      const el = document.elementFromPoint(touch.clientX, touch.clientY) as HTMLElement | null;
                      const idxAttr = el?.getAttribute('data-logo-idx');
                      if (idxAttr === null || idxAttr === undefined) return;
                      const idx = Number(idxAttr);
                      if (!Number.isNaN(idx) && idx !== lastMobileCharIdxRef.current) {
                        lastMobileCharIdxRef.current = idx;
                        playLogoNote(idx, soundMuted);
                        setActiveMobileCharIdx(idx);
                        if (mobileCharTimerRef.current) window.clearTimeout(mobileCharTimerRef.current);
                        mobileCharTimerRef.current = window.setTimeout(() => setActiveMobileCharIdx(null), 420);
                      }
                    }}
                    onTouchEnd={() => {
                      lastMobileCharIdxRef.current = null;
                    }}
                    className="inline-flex items-baseline leading-none text-[clamp(56px,18vw,84px)] select-none touch-pan-y"
                  >
                    {LOGO_GROUPS.map((grp, gIdx) => {
                      const startIdx = LOGO_GROUPS.slice(0, gIdx).reduce((sum, g) => sum + g.chars.length, 0);
                      return (
                        <span key={gIdx} className={grp.top ? 'relative z-20' : 'relative z-10'}>
                          {grp.chars.map((ch, cIdx) => {
                            const charIdx = startIdx + cIdx;
                            return (
                              <span
                                key={cIdx}
                                data-logo-idx={charIdx}
                                style={ch.style}
                                onPointerDown={(e) => {
                                  e.stopPropagation();
                                  lastMobileCharIdxRef.current = charIdx;
                                  playLogoNote(charIdx, soundMuted);
                                  setActiveMobileCharIdx(charIdx);
                                  if (mobileCharTimerRef.current) window.clearTimeout(mobileCharTimerRef.current);
                                  mobileCharTimerRef.current = window.setTimeout(() => setActiveMobileCharIdx(null), 420);
                                }}
                                className={`typo-char ${grp.hoverCls} ${grp.baseCls} ${
                                  activeMobileCharIdx === charIdx ? 'typo-char-active' : ''
                                }`}
                              >
                                {ch.char}
                              </span>
                            );
                          })}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {/* STEP 1: ABOUT ME */}
            {sec.type === 'about' && (
              <div className="w-full max-w-4xl mx-auto my-auto py-1">
                <h2 className="font-serif text-[30px] sm:text-4xl md:text-5xl text-crimson dark:text-cream tracking-tight mb-3 sm:mb-6">
                  <span className="text-skysoft font-normal">{sec.headingPrefix}</span>{' '}
                  <span className="font-script text-crimson dark:text-cream text-4xl sm:text-5xl md:text-6xl ml-1">
                    {sec.headingScript}
                  </span>
                  <span className="text-crimson dark:text-cream font-serif">*</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 sm:gap-6 md:gap-9 items-center">
                  <div className="hidden md:flex md:col-span-4 justify-center">
                    <div className="group relative w-48 aspect-[3/4] rounded-3xl overflow-hidden border border-roseborder dark:border-cream/35 bg-[#a7cdf6]">
                      <img
                        src={profileImg}
                        alt={`${PROFILE.nameEn} Profile Photo`}
                        onError={onProfileImgError}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <label className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-cream/95 dark:bg-crimson/95 text-crimson dark:text-cream border border-roseborder/70 dark:border-cream/30 font-sans text-[10px] font-medium opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity cursor-pointer">
                        <span>Change</span>
                        <input type="file" accept="image/*" onChange={onProfileFileChange} className="hidden" />
                      </label>
                    </div>
                  </div>

                  <div className="md:col-span-8 space-y-3 sm:space-y-3.5 font-sans">
                    {/* Mobile: รูปโปรไฟล์อยู่ด้านบนกึ่งกลางตามแบบ */}
                    <div className="flex flex-col items-center md:block">
                      <div className="md:hidden group relative w-36 aspect-[3/4] mb-3 rounded-2xl overflow-hidden border border-roseborder dark:border-cream/35 bg-[#a7cdf6] shadow-sm">
                        <img src={profileImg} alt={`${PROFILE.nameEn} Profile Photo`} onError={onProfileImgError} className="w-full h-full object-cover object-top" />
                        <label className="absolute bottom-1.5 right-1.5 px-2 py-0.5 rounded-full bg-cream/95 dark:bg-crimson/95 text-crimson dark:text-cream border border-roseborder/70 dark:border-cream/30 font-sans text-[10px] font-medium cursor-pointer">
                          <span>Edit</span>
                          <input type="file" accept="image/*" onChange={onProfileFileChange} className="hidden" />
                        </label>
                      </div>
                      <div className="w-full min-w-0 space-y-0.5 sm:space-y-1 text-left">
                        <div className="text-[10px] sm:text-xs uppercase tracking-wider text-skysoft font-semibold">
                          {lang === 'th' ? 'ข้อมูลส่วนตัว' : 'PROFILE INFORMATION'}
                        </div>
                        <h3 className="font-serif text-[clamp(22px,6vw,28px)] font-semibold text-crimson dark:text-cream leading-tight">
                          {lang === 'th' ? PROFILE.nameTh : PROFILE.nameEn}
                        </h3>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm leading-relaxed text-crimson/85 dark:text-cream/85">
                      {lang === 'th' ? PROFILE.bioTh : PROFILE.bioEn}
                    </p>

                    <div className="border-t border-roseborder/70 dark:border-cream/25 pt-2.5 sm:pt-3.5 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:gap-4 text-xs sm:text-sm">
                      <div>
                        <div className="text-[9px] sm:text-[10px] uppercase tracking-wider text-skysoft font-semibold">
                          {lang === 'th' ? 'มหาวิทยาลัย' : 'UNIVERSITY'}
                        </div>
                        <div className="font-medium text-crimson dark:text-cream leading-snug mt-0.5">
                          {lang === 'th' ? 'มหาวิทยาลัยแม่โจ้ (CSMJU)' : 'Maejo University (CSMJU)'}
                        </div>
                      </div>
                      <div>
                        <div className="text-[9px] sm:text-[10px] uppercase tracking-wider text-skysoft font-semibold">
                          {lang === 'th' ? 'ความเชี่ยวชาญ' : 'FOCUS'}
                        </div>
                        <div className="font-medium text-crimson dark:text-cream leading-snug mt-0.5">
                          {lang === 'th' ? 'การพัฒนา Front-End และ UX/UI' : 'Front-End & UX/UI Development'}
                        </div>
                      </div>
                      <div>
                        <div className="text-[9px] sm:text-[10px] uppercase tracking-wider text-skysoft font-semibold">
                          {lang === 'th' ? 'ที่อยู่' : 'LOCATION'}
                        </div>
                        <div className="font-medium text-crimson dark:text-cream leading-snug mt-0.5">
                          {lang === 'th' ? PROFILE.locationTh : PROFILE.locationEn}
                        </div>
                      </div>
                      <div>
                        <div className="text-[9px] sm:text-[10px] uppercase tracking-wider text-skysoft font-semibold">GITHUB</div>
                        <div className="font-medium text-crimson dark:text-cream leading-snug mt-0.5">{PROFILE.githubHandle}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: SELECTED PROJECTS */}
            {sec.type === 'projects' && (
              <div className="w-full max-w-6xl mx-auto my-auto py-1">
                <h2 className="font-serif text-[28px] sm:text-4xl md:text-5xl text-crimson dark:text-cream tracking-tight mb-1.5 sm:mb-3">
                  <span className="text-skysoft font-normal">{sec.headingPrefix}</span>{' '}
                  <span className="font-script text-crimson dark:text-cream text-4xl sm:text-5xl md:text-6xl ml-1">
                    {sec.headingScript}
                  </span>
                  <span className="text-crimson dark:text-cream font-serif">*</span>
                </h2>

                <div
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    setIsCarouselDragging(true);
                    carouselStartXRef.current = e.clientX;
                    setCarouselDragOffset(0);
                  }}
                  onPointerMove={(e) => {
                    e.stopPropagation();
                    if (isCarouselDragging) setCarouselDragOffset(e.clientX - carouselStartXRef.current);
                  }}
                  onPointerUp={(e) => {
                    e.stopPropagation();
                    if (!isCarouselDragging) return;
                    const dx = carouselDragOffset;
                    setIsCarouselDragging(false);
                    setCarouselDragOffset(0);
                    if (dx < -45) nextProject();
                    else if (dx > 45) prevProject();
                  }}
                  className="laptop-carousel-stage relative mx-auto w-full h-[175px] sm:h-[265px] md:h-[305px] flex items-center justify-center select-none overflow-hidden sm:overflow-visible rounded-xl sm:rounded-none"
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      prevProject();
                    }}
                    aria-label="Previous project"
                    className="flex items-center justify-center absolute left-1 md:left-4 top-1/2 -translate-y-1/2 z-40 w-11 h-11 md:w-10 md:h-10 rounded-full border border-roseborder dark:border-cream/40 bg-cream/90 dark:bg-crimson text-crimson dark:text-cream hover:scale-110 active:scale-95 transition cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      nextProject();
                    }}
                    aria-label="Next project"
                    className="flex items-center justify-center absolute right-1 md:right-4 top-1/2 -translate-y-1/2 z-40 w-11 h-11 md:w-10 md:h-10 rounded-full border border-roseborder dark:border-cream/40 bg-cream/90 dark:bg-crimson text-crimson dark:text-cream hover:scale-110 active:scale-95 transition cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  {projects.map((proj, pIdx) => (
                    <div
                      key={proj.num}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (Math.abs(carouselDragOffset) <= 8 && pIdx !== projectIndex) setProjectIndex(pIdx);
                      }}
                      style={getLaptopSlotStyle(pIdx)}
                      className={`laptop-3d-slot w-[235px] sm:w-[370px] md:w-[435px] ${
                        isCarouselDragging ? 'laptop-3d-dragging' : ''
                      } ${getCircularOffset(pIdx) === 0 ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'}`}
                    >
                      <div className="relative w-full aspect-[3944/2564] select-none">
                        <div
                          style={{ width: '76.7123%', height: '76.6379%', top: '49.9863%', left: '50%', transform: 'translate(-50%,-50%)' }}
                          className="absolute z-10 overflow-hidden bg-slate-100"
                        >
                          <img
                            src={proj.customImg || proj.previewImg}
                            alt={proj.title}
                            loading={Math.abs(getCircularOffset(pIdx)) <= 1 ? 'eager' : 'lazy'}
                            draggable={false}
                            onError={(e) => onProjectImgError(e, proj)}
                            className="w-full h-full object-cover object-top pointer-events-none"
                          />
                        </div>
                        <img
                          src="https://mockuphone.com/images/devices_picture/apple-macbookpro14-front.png"
                          alt={`${proj.title} Laptop Mockup`}
                          draggable={false}
                          className="relative z-20 w-full h-full object-contain pointer-events-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="max-w-4xl mx-auto mt-2 sm:mt-3 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-serif italic text-lg sm:text-2xl text-skysoft font-semibold">{currentProject.num}</span>
                      <span className="text-crimson/40 dark:text-cream/40 font-light">|</span>
                      <h3 className="font-serif text-lg sm:text-2xl md:text-[26px] font-semibold text-crimson dark:text-cream tracking-tight">
                        {currentProject.title}
                      </h3>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {currentProject.tags.map((tag) => (
                        <span key={tag} className="px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-sans font-medium bg-skysoft/25 text-crimson dark:text-cream border border-skysoft/50">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="font-sans text-xs sm:text-sm text-crimson/85 dark:text-cream/85 leading-relaxed">
                    {lang === 'th' ? currentProject.descTh : currentProject.desc}
                  </p>

                  <div className="pt-1 sm:pt-1.5 flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2">
                      <a
                        href={currentProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-skysoft bg-cream/80 dark:bg-cream text-crimson font-sans text-xs sm:text-sm font-medium hover:scale-[1.02] transition"
                      >
                        <i className="devicon-github-original text-sm" />
                        <span>GitHub ↗</span>
                      </a>
                      <a
                        href={currentProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-crimson dark:bg-cream text-cream dark:text-crimson font-sans text-xs sm:text-sm font-medium hover:opacity-90 transition"
                      >
                        <span>{lang === 'th' ? currentProject.liveLabelTh : currentProject.liveLabel}</span>
                      </a>
                    </div>

                    <div className="flex items-center gap-2.5 font-sans text-xs sm:text-sm">
                      <span className="px-2.5 py-0.5 rounded-full bg-crimson dark:bg-cream text-cream dark:text-crimson text-xs font-semibold tabular-nums">
                        {String(projectIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                      </span>
                      <div className="hidden sm:flex items-center gap-1">
                        {projects.map((p, pIdx) => (
                          <button
                            key={p.num}
                            type="button"
                            onClick={() => setProjectIndex(pIdx)}
                            aria-label={`Project ${p.num}`}
                            className={`rounded-full transition-all cursor-pointer ${
                              projectIndex === pIdx ? 'w-2 h-2 bg-crimson dark:bg-cream' : 'w-1.5 h-1.5 bg-roseborder dark:bg-cream/40'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: EDUCATION */}
            {sec.type === 'education' && (
              <div className="w-full max-w-4xl mx-auto my-auto py-1">
                <h2 className="font-serif text-[28px] sm:text-4xl md:text-5xl text-crimson dark:text-cream tracking-tight mb-3.5 sm:mb-5">
                  <span className="text-skysoft font-normal">{sec.headingPrefix}</span>{' '}
                  <span className="font-script text-crimson dark:text-cream text-4xl sm:text-5xl md:text-6xl ml-1">
                    {sec.headingScript}
                  </span>
                  <span className="text-crimson dark:text-cream font-serif">*</span>
                </h2>
                {/* Mobile: Vertical Timeline */}
                <div className="md:hidden relative pl-6 border-l-2 border-roseborder/80 dark:border-cream/30 space-y-6 my-2">
                  {EDUCATION.map((edu) => (
                    <div key={edu.institutionEn} className="relative">
                      <span className="absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full bg-crimson dark:bg-cream ring-4 ring-cream dark:ring-crimson" />
                      <div className="font-sans text-xs text-skysoft font-semibold">
                        {lang === 'th' ? edu.periodTh : edu.periodEn}
                      </div>
                      <h3 className="mt-0.5 font-serif text-xl font-semibold text-crimson dark:text-cream leading-snug">
                        {lang === 'th' ? edu.institutionTh : edu.institutionEn}
                      </h3>
                      <p className="mt-0.5 font-sans text-xs text-crimson/85 dark:text-cream/85">
                        {lang === 'th' ? edu.programTh : edu.programEn}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Desktop: Horizontal Grid (เดิม 100%) */}
                <div className="hidden md:block border-t border-b border-roseborder/80 dark:border-cream/25 divide-y divide-roseborder/70 dark:divide-cream/25">
                  {EDUCATION.map((edu) => (
                    <div key={edu.institutionEn} className="py-3.5 sm:py-5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-6 items-start">
                      <div className="sm:col-span-3 font-sans text-xs sm:text-sm text-skysoft font-medium">
                        {lang === 'th' ? edu.periodTh : edu.periodEn}
                      </div>
                      <div className="sm:col-span-5">
                        <h3 className="font-serif text-lg sm:text-xl font-semibold text-crimson dark:text-cream">
                          {lang === 'th' ? edu.institutionTh : edu.institutionEn}
                        </h3>
                      </div>
                      <div className="sm:col-span-4 sm:text-right font-sans text-xs sm:text-sm text-crimson/85 dark:text-cream/85">
                        {lang === 'th' ? edu.programTh : edu.programEn}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 4: SKILLS */}
            {sec.type === 'skills' && (
              <div className="w-full max-w-5xl mx-auto my-auto py-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3 sm:mb-5">
                  <h2 className="inline-flex items-baseline flex-wrap gap-x-2 sm:gap-x-2.5 leading-none tracking-tight">
                    <span className="font-editorial text-[30px] sm:text-[42px] md:text-[50px] font-medium text-skysoft leading-none">
                      {sec.headingPrefix}
                    </span>
                    <span className="font-script text-[42px] sm:text-[56px] md:text-[66px] font-normal text-crimson dark:text-cream leading-[0.85] translate-y-[2px]">
                      {sec.headingScript}
                    </span>
                  </h2>
                  <span className="font-skill text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-crimson/85 dark:text-cream/85 font-semibold">
                    {lang === 'th' ? 'ทักษะทางเทคนิคหลัก 7 หมวดหมู่' : '7 Core Technical Domains'}
                  </span>
                </div>

                {/* Mobile: Accordion แบ่งหมวดหมู่เพื่อประหยัดพื้นที่ */}
                <div className="md:hidden space-y-2 font-skill">
                  {SKILL_CATEGORIES.map((group, gIdx) => {
                    const isOpen = openSkillIdx === gIdx;
                    const visibleItems = isOpen ? group.items : group.items.slice(0, 3);
                    return (
                      <div
                        key={group.title}
                        className="rounded-2xl border border-roseborder/80 dark:border-cream/30 bg-cream/70 dark:bg-cream/10 overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenSkillIdx(isOpen ? null : gIdx)}
                          aria-expanded={isOpen}
                          className="w-full min-h-[48px] px-3.5 py-2.5 flex items-center justify-between gap-2 text-left cursor-pointer"
                        >
                          <span className="text-[13px] font-semibold text-crimson dark:text-cream">
                            {lang === 'th' ? group.titleTh : group.title}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-[11px] text-crimson/75 dark:text-cream/80 shrink-0">
                            <span>
                              {group.items.length} {lang === 'th' ? 'เครื่องมือ' : 'tools'}
                            </span>
                            <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                          </span>
                        </button>
                        <div className="px-3.5 pb-3 flex flex-wrap gap-1.5">
                          {visibleItems.map((skill) => (
                            <div
                              key={skill.name}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-roseborder/80 dark:border-cream/30 bg-cream dark:bg-cream/15 text-xs font-medium text-crimson dark:text-cream"
                            >
                              {skill.slug && (
                                <img
                                  src={`https://cdn.simpleicons.org/${skill.slug}${isDark ? '/fdfaf2' : ''}`}
                                  alt={skill.name}
                                  loading="lazy"
                                  className="w-3.5 h-3.5 shrink-0 object-contain"
                                />
                              )}
                              <span>{skill.name}</span>
                            </div>
                          ))}
                          {!isOpen && group.items.length > 3 && (
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-[11px] font-medium text-skysoft">
                              +{group.items.length - 3}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Desktop: 3-Column Grid (เดิม 100%) */}
                <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3.5 font-skill">
                  {SKILL_CATEGORIES.map((group) => (
                    <div
                      key={group.title}
                      className={`rounded-2xl border border-roseborder/80 dark:border-cream/30 bg-cream/65 dark:bg-cream/10 px-3.5 py-3 sm:px-4 sm:py-3.5 flex flex-col justify-between ${
                        group.wide ? 'sm:col-span-2 lg:col-span-2' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2.5 mb-2.5">
                        <h3 className="font-skill text-[13px] sm:text-[14px] font-semibold tracking-[0.01em] leading-[1.45] text-crimson dark:text-cream">
                          {lang === 'th' ? group.titleTh : group.title}
                        </h3>
                        <span className="font-skill text-[10px] sm:text-[11px] text-crimson/80 dark:text-cream/85 font-medium tabular-nums shrink-0 pt-0.5">
                          {group.items.length} {lang === 'th' ? 'เครื่องมือ' : 'tools'}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {group.items.map((skill) => (
                          <div
                            key={skill.name}
                            className="inline-flex items-center gap-2 px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-full border border-roseborder/80 dark:border-cream/30 bg-cream dark:bg-cream/15 font-skill text-[13px] sm:text-[14px] font-medium leading-[1.35] text-crimson dark:text-cream max-w-full"
                          >
                            {skill.slug && (
                              <img
                                src={`https://cdn.simpleicons.org/${skill.slug}${isDark ? '/fdfaf2' : ''}`}
                                alt={skill.name}
                                loading="lazy"
                                className="w-[15px] h-[15px] shrink-0 object-contain"
                              />
                            )}
                            <span className="truncate">{skill.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 5: CONTACT */}
            {sec.type === 'contact' && (
              <div className="w-full max-w-4xl mx-auto my-auto py-1">
                <h2 className="font-serif text-[28px] sm:text-4xl md:text-5xl text-crimson dark:text-cream tracking-tight mb-3 sm:mb-5">
                  <span className="text-skysoft font-normal">{sec.headingPrefix}</span>{' '}
                  <span className="font-script text-crimson dark:text-cream text-4xl sm:text-5xl md:text-6xl ml-1">
                    {sec.headingScript}
                  </span>
                  <span className="text-crimson dark:text-cream font-serif">*</span>
                </h2>

                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="w-full sm:w-auto min-h-[48px] sm:min-h-0 inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl sm:rounded-full border border-roseborder dark:border-cream/30 bg-cream/75 dark:bg-cream/10 font-sans text-xs sm:text-sm font-medium text-crimson dark:text-cream hover:scale-[1.01] transition"
                  >
                    <span>{PROFILE.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={copyPhoneNumber}
                    className="w-full sm:w-auto min-h-[48px] sm:min-h-0 inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl sm:rounded-full border border-roseborder dark:border-cream/30 bg-cream/75 dark:bg-cream/10 font-sans text-xs sm:text-sm font-semibold text-crimson dark:text-cream hover:scale-[1.01] active:scale-95 transition cursor-pointer"
                  >
                    {phoneCopied ? (
                      <Check className="w-4 h-4 text-emerald-700 dark:text-emerald-300" />
                    ) : (
                      <Phone className="w-4 h-4 text-emerald-700 dark:text-emerald-300" />
                    )}
                    <span>
                      {phoneCopied
                        ? lang === 'th'
                          ? `คัดลอกเบอร์ ${PROFILE.phoneDisplay} แล้ว!`
                          : `Copied ${PROFILE.phoneDisplay}!`
                        : PROFILE.phoneDisplay}
                    </span>
                  </button>
                </div>

                <div className="mt-3 sm:mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
                  <a
                    href={PROFILE.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-2xl border border-roseborder dark:border-cream/30 bg-cream/70 dark:bg-cream/10 px-3.5 py-2 sm:px-4 sm:py-2.5 hover:scale-[1.01] transition"
                  >
                    <div className="min-w-0 font-sans">
                      <div className="text-[9px] sm:text-[10px] uppercase tracking-wider text-skysoft font-semibold">FACEBOOK</div>
                      <div className="text-xs sm:text-sm font-medium text-crimson dark:text-cream truncate">{PROFILE.nameEn} ↗</div>
                    </div>
                  </a>
                  <a
                    href={PROFILE.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-2xl border border-roseborder dark:border-cream/30 bg-cream/70 dark:bg-cream/10 px-3.5 py-2 sm:px-4 sm:py-2.5 hover:scale-[1.01] transition"
                  >
                    <div className="min-w-0 font-sans">
                      <div className="text-[9px] sm:text-[10px] uppercase tracking-wider text-skysoft font-semibold">INSTAGRAM</div>
                      <div className="text-xs sm:text-sm font-medium text-crimson dark:text-cream truncate">{PROFILE.instagramHandle} ↗</div>
                    </div>
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-2xl border border-roseborder dark:border-cream/30 bg-cream/70 dark:bg-cream/10 px-3.5 py-2 sm:px-4 sm:py-2.5 hover:scale-[1.01] transition"
                  >
                    <i className="devicon-github-original text-xl text-crimson dark:text-cream shrink-0" />
                    <div className="min-w-0 font-sans">
                      <div className="text-[9px] sm:text-[10px] uppercase tracking-wider text-skysoft font-semibold">GITHUB</div>
                      <div className="text-xs sm:text-sm font-medium text-crimson dark:text-cream truncate">{PROFILE.githubDisplay} ↗</div>
                    </div>
                  </a>
                </div>
              </div>
            )}

            {/* STEP 6: RESUME PREVIEW & PDF */}
            {sec.type === 'resume' && (
              <div className="w-full max-w-4xl mx-auto my-auto py-1 flex flex-col items-center justify-center">
                <div className="w-full max-w-[460px] flex items-center justify-between gap-2 mb-2.5 sm:mb-3">
                  <h2 className="font-serif text-[24px] sm:text-3xl md:text-4xl text-crimson dark:text-cream tracking-tight leading-none">
                    <span className="text-skysoft font-normal">{sec.headingPrefix}</span>{' '}
                    <span className="font-script text-crimson dark:text-cream text-3xl sm:text-4xl ml-1">{sec.headingScript}</span>
                    <span className="text-crimson dark:text-cream font-serif">*</span>
                  </h2>

                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    disabled={pdfGenerating}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-crimson dark:bg-cream text-cream dark:text-crimson font-sans text-xs font-semibold hover:opacity-90 active:scale-95 disabled:opacity-60 transition cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    <span>{pdfGenerating ? 'Generating PDF...' : 'Download PDF'}</span>
                  </button>
                </div>

                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setResumeModalOpen(true)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setResumeModalOpen(true);
                    }
                  }}
                  className="group relative w-full max-w-[335px] sm:w-[300px] md:w-[335px] aspect-[210/297] mx-auto rounded-lg border border-slate-200 bg-white shadow-sm overflow-hidden cursor-pointer transition-all duration-300 hover:border-crimson hover:scale-[1.015]"
                >
                  <ResumeSheet
                    variant="preview"
                    lang={lang}
                    profileImg={profileImg}
                    projects={projects}
                    onProfileImgError={onProfileImgError}
                  />
                </div>
              </div>
            )}
          </section>
        ))}
      </main>

      {/* 6. Modal ขยาย Resume เต็มจอ */}
      {resumeModalOpen && (
        <div
          onClick={(e) => e.target === e.currentTarget && setResumeModalOpen(false)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center p-2.5 sm:p-4 bg-crimson/55 dark:bg-black/75 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Full Vertical A4 Resume View"
        >
          <div className="w-full max-w-[min(92vw,calc(86dvh*210/297))] flex items-center justify-between gap-2 mb-2 px-1">
            <span className="font-sans text-xs font-semibold text-cream tracking-wide truncate">
              Nawapawn_Inthisang_Resume.pdf (A4)
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={pdfGenerating}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-[38px] rounded-full bg-cream text-crimson font-sans text-xs font-semibold hover:opacity-90 active:scale-95 disabled:opacity-60 transition cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span>{pdfGenerating ? 'Generating PDF...' : 'Download PDF'}</span>
              </button>
              <button
                type="button"
                onClick={() => setResumeModalOpen(false)}
                aria-label="Close A4 Resume preview"
                className="p-2 rounded-full bg-cream/20 border border-cream/40 text-cream hover:bg-cream hover:text-crimson transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="w-[min(92vw,calc(86dvh*210/297))] aspect-[210/297] rounded-lg border border-slate-200 bg-white shadow-2xl overflow-hidden">
            <ResumeSheet
              variant="modal"
              lang={lang}
              profileImg={profileImg}
              projects={projects}
              onProfileImgError={onProfileImgError}
            />
          </div>
        </div>
      )}

      {/* 7. แถบเมนูนำทางด้านล่าง (Desktop Only) */}
      <nav
        aria-label="Primary navigation"
        className={`hidden md:block fixed bottom-1.5 sm:bottom-2.5 left-0 right-0 z-40 px-2.5 sm:px-8 pr-4 sm:pr-10 select-none transition-all duration-1000 ease-out ${
          controlsVisible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <ul className="max-w-6xl mx-auto flex flex-wrap items-baseline justify-center sm:justify-end gap-x-3.5 sm:gap-x-6 gap-y-1">
          {NAV_ITEMS.map((item) => (
            <li key={item.label} className="relative">
              <button
                type="button"
                onClick={() => goToStep(item.step)}
                className={`font-dog leading-none transition-all duration-300 px-1 py-0.5 focus:outline-none whitespace-nowrap cursor-pointer ${
                  activeStep === item.step
                    ? 'text-xl sm:text-2xl text-crimson dark:text-cream font-semibold'
                    : 'text-base sm:text-lg text-blue-700/80 dark:text-skysoft hover:text-crimson dark:hover:text-cream'
                }`}
              >
                <span>{item.label}</span>
                {item.action === 'resume' && (
                  <svg
                    className="pointer-events-none absolute -top-2.5 -left-2.5 w-[132%] h-[165%] text-crimson dark:text-cream overflow-visible"
                    viewBox="0 0 110 46"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path d="M21 15.5 C36 10.5, 72 11.5, 95 23.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
                    <path
                      d="M84 18.5 C64 11.5, 22 13.5, 16.5 23.5 C12 31.5, 31 38.5, 57 38.2 C82 37.9, 95 31.5, 90.5 23.5 C86.5 16.5, 63 12.2, 39 14.5"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      {/* 8. Mobile-only Chrome (Header + 5-Tab Bottom Nav + Slide-Over Drawer) */}
      <MobileChrome
        activeStep={activeStep}
        isDark={isDark}
        lang={lang}
        soundMuted={soundMuted}
        drawerOpen={mobileDrawerOpen}
        onSelectStep={goToStep}
        onOpenDrawer={() => setMobileDrawerOpen(true)}
        onCloseDrawer={() => setMobileDrawerOpen(false)}
        onToggleLang={toggleLang}
        onToggleSound={toggleSound}
        onToggleTheme={toggleTheme}
      />
    </div>
  );
}
