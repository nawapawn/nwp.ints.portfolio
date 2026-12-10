import {
  BarChart3,
  FileText,
  FolderKanban,
  GraduationCap,
  Home,
  Mail,
  Menu,
  Moon,
  MoreHorizontal,
  Sun,
  User,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { LOGO_GROUPS, type Lang } from '@/data/portfolio';

interface MobileChromeProps {
  activeStep: number;
  isDark: boolean;
  lang: Lang;
  soundMuted: boolean;
  drawerOpen: boolean;
  onSelectStep: (step: number) => void;
  onOpenDrawer: () => void;
  onCloseDrawer: () => void;
  onToggleLang: () => void;
  onToggleSound: () => void;
  onToggleTheme: () => void;
}

const DRAWER_ITEMS = [
  { label: 'Home', step: 0, icon: Home, isResume: false },
  { label: 'About', step: 1, icon: User, isResume: false },
  { label: 'Project', step: 2, icon: FolderKanban, isResume: false },
  { label: 'Education', step: 3, icon: GraduationCap, isResume: false },
  { label: 'Skills', step: 4, icon: BarChart3, isResume: false },
  { label: 'Contact', step: 5, icon: Mail, isResume: false },
  { label: 'Resume ↗', step: 6, icon: FileText, isResume: true },
] as const;

const BOTTOM_TABS = [
  { label: 'Home', step: 0, icon: Home },
  { label: 'About', step: 1, icon: User },
  { label: 'Project', step: 2, icon: FolderKanban },
  { label: 'Skills', step: 4, icon: BarChart3 },
] as const;

/**
 * Mobile-only Chrome (ซ่อนบนหน้าจอ md ขึ้นไป เพื่อคง Desktop เดิม 100%)
 * ประกอบด้วย:
 * 1. Top Header (โลโก้ Portfolio มุมซ้าย + ปุ่ม Hamburger 44x44px มุมขวา)
 * 2. Bottom Navigation 5 เมนู (Home, About, Project, Skills, More) พร้อม Safe Area
 * 3. Slide-Over Drawer ด้านขวา (รวม Education, Contact, Resume และปุ่มสลับภาษา/เสียง/ธีม)
 */
export function MobileChrome({
  activeStep,
  isDark,
  lang,
  soundMuted,
  drawerOpen,
  onSelectStep,
  onOpenDrawer,
  onCloseDrawer,
  onToggleLang,
  onToggleSound,
  onToggleTheme,
}: MobileChromeProps) {
  const isMoreActive = activeStep === 3 || activeStep === 5 || activeStep === 6;

  return (
    <div className="md:hidden">
      {/* 1. Mobile Top Bar (Top-Left Logo + Top-Right Hamburger) */}
      <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-2 pointer-events-none">
        <button
          type="button"
          onClick={() => onSelectStep(0)}
          aria-label="Go to Home"
          className="pointer-events-auto logo-minimized inline-flex items-baseline text-[1.45rem] leading-none min-h-[44px] min-w-[44px] items-center focus:outline-none cursor-pointer"
        >
          {LOGO_GROUPS.map((grp, gIdx) => (
            <span key={gIdx} className={grp.top ? 'relative z-20' : 'relative z-10'}>
              {grp.chars.map((ch, cIdx) => (
                <span key={cIdx} style={ch.style} className={`wiggle-char ${grp.baseCls}`}>
                  {ch.char}
                </span>
              ))}
            </span>
          ))}
        </button>

        <button
          type="button"
          onClick={onOpenDrawer}
          aria-label="Open navigation menu"
          aria-expanded={drawerOpen}
          className="pointer-events-auto flex items-center justify-center w-11 h-11 rounded-full text-crimson dark:text-cream hover:bg-crimson/10 dark:hover:bg-cream/10 active:scale-95 transition focus:outline-none cursor-pointer"
        >
          <Menu className="w-6 h-6" />
        </button>
      </header>

      {/* 2. Mobile Bottom Navigation (5 Tabs: Home, About, Project, Skills, More) */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-roseborder/70 dark:border-cream/20 bg-cream/95 dark:bg-crimson/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
      >
        <ul className="grid grid-cols-5 items-center max-w-md mx-auto px-1">
          {BOTTOM_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeStep === tab.step;
            return (
              <li key={tab.label}>
                <button
                  type="button"
                  onClick={() => onSelectStep(tab.step)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex flex-col items-center justify-center w-full min-h-[54px] py-1.5 gap-0.5 transition-colors focus:outline-none cursor-pointer ${
                    active
                      ? 'text-crimson dark:text-cream font-semibold'
                      : 'text-crimson/55 dark:text-cream/60 hover:text-crimson dark:hover:text-cream'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${active ? 'scale-105' : ''}`} strokeWidth={active ? 2.3 : 1.8} />
                  <span className="font-sans text-[10px] leading-tight">{tab.label}</span>
                </button>
              </li>
            );
          })}

          {/* ปุ่มที่ 5: More (เปิด Drawer รวม Education, Contact, Resume และการตั้งค่า) */}
          <li>
            <button
              type="button"
              onClick={onOpenDrawer}
              aria-label="More menu"
              className={`flex flex-col items-center justify-center w-full min-h-[54px] py-1.5 gap-0.5 transition-colors focus:outline-none cursor-pointer ${
                isMoreActive || drawerOpen
                  ? 'text-crimson dark:text-cream font-semibold'
                  : 'text-crimson/55 dark:text-cream/60 hover:text-crimson dark:hover:text-cream'
              }`}
            >
              <MoreHorizontal className="w-5 h-5" strokeWidth={isMoreActive ? 2.3 : 1.8} />
              <span className="font-sans text-[10px] leading-tight">More</span>
            </button>
          </li>
        </ul>
      </nav>

      {/* 3. Mobile Slide-Over Navigation Drawer */}
      {drawerOpen && (
        <div
          onClick={(e) => e.target === e.currentTarget && onCloseDrawer()}
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Drawer"
        >
          <div className="w-[78%] max-w-[310px] h-full bg-cream dark:bg-crimson text-crimson dark:text-cream shadow-2xl border-l border-roseborder/70 dark:border-cream/20 flex flex-col justify-between px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-4 border-b border-roseborder/60 dark:border-cream/20">
                <span className="inline-flex items-baseline text-[1.5rem] leading-none">
                  {LOGO_GROUPS.map((grp, gIdx) => (
                    <span key={gIdx} className={grp.top ? 'relative z-20' : 'relative z-10'}>
                      {grp.chars.map((ch, cIdx) => (
                        <span key={cIdx} className={grp.baseCls}>
                          {ch.char}
                        </span>
                      ))}
                    </span>
                  ))}
                </span>
                <button
                  type="button"
                  onClick={onCloseDrawer}
                  aria-label="Close navigation menu"
                  className="flex items-center justify-center w-11 h-11 rounded-full hover:bg-crimson/10 dark:hover:bg-cream/10 transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Links */}
              <ul className="mt-4 space-y-1.5 font-sans">
                {DRAWER_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = activeStep === item.step;
                  return (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectStep(item.step);
                          onCloseDrawer();
                        }}
                        className={`w-full flex items-center gap-3.5 px-3.5 min-h-[46px] rounded-xl text-sm font-medium transition cursor-pointer ${
                          item.isResume
                            ? 'bg-crimson/10 dark:bg-cream/15 text-crimson dark:text-cream font-semibold border border-roseborder/60 dark:border-cream/25 mt-2'
                            : active
                              ? 'bg-crimson/10 dark:bg-cream/15 font-semibold'
                              : 'hover:bg-crimson/5 dark:hover:bg-cream/10'
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{item.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Quick Settings: Language, Sound, Theme */}
            <div className="pt-4 border-t border-roseborder/60 dark:border-cream/20 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={onToggleLang}
                className="flex-1 min-h-[44px] rounded-full border border-roseborder/80 dark:border-cream/30 bg-cream/80 dark:bg-cream/10 text-xs font-semibold cursor-pointer"
              >
                {lang === 'en' ? 'ภาษาไทย (TH)' : 'English (EN)'}
              </button>
              <button
                type="button"
                onClick={onToggleSound}
                aria-label={soundMuted ? 'Unmute sound' : 'Mute sound'}
                className="flex items-center justify-center w-11 h-11 rounded-full border border-roseborder/80 dark:border-cream/30 cursor-pointer"
              >
                {soundMuted ? <VolumeX className="w-4 h-4 opacity-60" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isDark ? 'Switch to Day Mode' : 'Switch to Night Mode'}
                className="flex items-center justify-center w-11 h-11 rounded-full border border-roseborder/80 dark:border-cream/30 cursor-pointer"
              >
                {isDark ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
