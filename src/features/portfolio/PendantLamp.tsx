import type { PointerEvent } from 'react';

interface PendantLampProps {
  isDark: boolean;
  controlsVisible: boolean;
  lampPulling: boolean;
  isLampDragging: boolean;
  lampDragY: number;
  onLampClick: () => void;
  onPullSwitch: () => void;
  onStartCordDrag: (e: PointerEvent<SVGGElement>) => void;
}

/**
 * โคมไฟแขวนแบบวินเทจตรงกลางด้านบน พร้อมสายดึงสวิตช์ (Drag-to-Pull)
 * และลำแสงสปอตไลต์สีอุ่นเมื่อเปิด Night Mode
 */
export function PendantLamp({
  isDark,
  controlsVisible,
  lampPulling,
  isLampDragging,
  lampDragY,
  onLampClick,
  onPullSwitch,
  onStartCordDrag,
}: PendantLampProps) {
  return (
    <>
      <div
        className={`fixed top-0 left-1/2 -translate-x-1/2 z-40 transition-all duration-1000 ease-out select-none ${
          controlsVisible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div
          role="switch"
          tabIndex={0}
          aria-checked={isDark}
          onClick={onLampClick}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onPullSwitch();
            }
          }}
          title={isDark ? 'ดึงสายโคมไฟเพื่อปิดไฟ (Day Mode)' : 'ดึงสายโคมไฟเพื่อเปิดไฟ (Night Mode)'}
          aria-label={isDark ? 'Turn Lamp Off' : 'Turn Lamp On'}
          className="lamp-fixture-group group relative block w-[74px] h-[106px] md:w-[120px] md:h-[168px] focus:outline-none cursor-pointer touch-none"
        >
          <svg viewBox="0 0 120 168" className="relative z-10 w-full h-full overflow-visible" fill="none">
            <defs>
              <linearGradient id="lampDomeOuter" x1="20" y1="30" x2="100" y2="68" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#8b0904" />
                <stop offset="42%" stopColor="#690401" />
                <stop offset="100%" stopColor="#3c0200" />
              </linearGradient>
              <radialGradient id="lampInnerGlow" cx="60" cy="64" r="38" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor={isDark ? '#fff5cc' : '#8a2b1c'} />
                <stop offset="55%" stopColor={isDark ? '#f58232' : '#631910'} />
                <stop offset="100%" stopColor={isDark ? '#c43e14' : '#420c06'} />
              </radialGradient>
              <radialGradient id="bulbGlowGrad" cx="60" cy="67" r="14" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="65%" stopColor="#fff6d6" />
                <stop offset="100%" stopColor="#ffd573" />
              </radialGradient>
              <filter id="bulbHalo" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="4.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <line x1="60" y1="0" x2="60" y2="27" stroke={isDark ? '#2b1210' : '#3a1a16'} strokeWidth="2.6" />

            <g
              onPointerDown={(e) => {
                e.stopPropagation();
                onStartCordDrag(e);
              }}
              className={`lamp-cord-group ${lampPulling ? 'lamp-cord-pulling' : ''} ${
                isLampDragging ? 'lamp-cord-dragging cursor-grabbing' : 'cursor-grab'
              }`}
              style={isLampDragging ? { transform: `translateY(${lampDragY}px)` } : undefined}
            >
              <rect x="36" y="68" width="48" height="76" fill="transparent" />
              <line
                x1="60"
                y1={70 - lampDragY}
                x2="60"
                y2="117"
                stroke={isDark ? '#f29a4a' : '#b85335'}
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <circle
                cx="60"
                cy="120"
                r="4.4"
                fill={isDark ? '#ff9d4d' : '#b52b18'}
                stroke={isDark ? '#fff3cc' : '#fdfaf2'}
                strokeWidth="0.9"
              />
              <circle cx="58.7" cy="118.7" r="1.1" fill="#ffffff" fillOpacity="0.55" />
            </g>

            <g filter={isDark ? 'url(#bulbHalo)' : undefined}>
              <ellipse
                cx="60"
                cy="67.5"
                rx="10.2"
                ry="8.2"
                fill={isDark ? 'url(#bulbGlowGrad)' : '#e7dfd3'}
                stroke={isDark ? '#fff9e6' : '#c9bfb2'}
                strokeWidth="0.6"
              />
            </g>

            <ellipse cx="60" cy="64.5" rx="36.5" ry="5.2" fill="url(#lampInnerGlow)" />
            <path d="M54.5 27 C54.5 24.5, 65.5 24.5, 65.5 27 L68.5 37.5 C63 36.5, 57 36.5, 51.5 37.5 Z" fill="url(#lampDomeOuter)" />
            <path d="M51.5 37.5 C34 40.5, 24.5 52, 23.2 64.5 C46 58.8, 74 58.8, 96.8 64.5 C95.5 52, 86 40.5, 68.5 37.5 Z" fill="url(#lampDomeOuter)" />
            <path d="M36 53 C41 44.5, 49 41.2, 55 40.5" stroke="#ffffff" strokeOpacity="0.16" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      {/* ลำแสงสปอตไลต์สีอุ่นด้านหลัง */}
      <div
        className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-700 ease-out overflow-hidden ${
          isDark ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          style={{ filter: 'blur(36px)' }}
          className="absolute top-[24px] sm:top-[32px] left-1/2 -translate-x-1/2 w-[145vw] sm:w-[125vw] h-[108dvh]"
        >
          <defs>
            <linearGradient id="spotlightConeGrad" x1="720" y1="0" x2="720" y2="900" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fff4cc" stopOpacity="0" />
              <stop offset="4%" stopColor="#fff4cc" stopOpacity="0.36" />
              <stop offset="32%" stopColor="#ffdf9e" stopOpacity="0.23" />
              <stop offset="68%" stopColor="#ffcc82" stopOpacity="0.11" />
              <stop offset="100%" stopColor="#ffc378" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <polygon points="675,0 765,0 1380,900 60,900" fill="url(#spotlightConeGrad)" />
        </svg>
      </div>
    </>
  );
}
