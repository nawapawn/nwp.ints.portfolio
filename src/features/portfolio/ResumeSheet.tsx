import type { SyntheticEvent } from 'react';
import { Maximize2 } from 'lucide-react';
import { EDUCATION, PROFILE, RESUME_SKILLS, type Lang, type ProjectItem } from '@/data/portfolio';

interface ResumeSheetProps {
  variant: 'preview' | 'modal';
  lang: Lang;
  profileImg: string;
  projects: ProjectItem[];
  onProfileImgError: (e: SyntheticEvent<HTMLImageElement>) => void;
}

/**
 * หัวข้อหมวดหมู่พร้อมเส้นคั่นสองสี (Crimson + Skysoft) สำหรับเอกสาร Resume A4
 */
function SectionHeading({ title, compact }: { title: string; compact: boolean }) {
  return (
    <div className={compact ? 'mb-0.5' : 'mb-1'}>
      <div
        className={`font-bold text-crimson tracking-wide leading-snug ${
          compact ? 'text-[7px] sm:text-[7.8px]' : 'text-[9.5px] sm:text-[10.5px]'
        }`}
      >
        {title}
      </div>
      <div className="mt-0.5 h-[1.5px] w-full bg-slate-200 flex">
        <div className={compact ? 'w-6 bg-crimson' : 'w-9 bg-crimson'} />
        <div className={compact ? 'w-3 bg-skysoft' : 'w-4 bg-skysoft'} />
      </div>
    </div>
  );
}

/**
 * แผ่นกระดาษ Resume ขนาด A4 แนวตั้งแบบ Editorial
 * ใช้ร่วมกันทั้งในการ์ดพรีวิว (`variant="preview"`) และหน้าต่างขยายเต็มจอ (`variant="modal"`)
 */
export function ResumeSheet({
  variant,
  lang,
  profileImg,
  projects,
  onProfileImgError,
}: ResumeSheetProps) {
  const isCompact = variant === 'preview';
  const isTh = lang === 'th';

  return (
    <div className="w-full h-full bg-white text-[#1e293b] overflow-hidden flex flex-col font-resume">
      {/* แถบสีคู่ด้านบน */}
      <div className="w-full h-1.5 flex shrink-0">
        <div className="w-[68%] bg-crimson" />
        <div className="w-[32%] bg-skysoft" />
      </div>

      {/* ส่วนหัว Resume (พื้นครีมอ่อน + ข้อมูลติดต่อ + รูปโปรไฟล์) */}
      <div
        className={`w-full bg-[#fdfaf2] border-b border-slate-200 flex items-center justify-between shrink-0 ${
          isCompact ? 'px-3.5 py-2 sm:px-4 sm:py-2.5 gap-2' : 'px-5 py-2.5 sm:px-7 sm:py-3 gap-4'
        }`}
      >
        <div className="min-w-0 text-left space-y-0.5">
          <h3
            className={`font-bold leading-tight tracking-tight truncate text-crimson ${
              isCompact ? 'text-xs sm:text-sm' : 'text-base sm:text-lg md:text-xl'
            }`}
          >
            {isTh ? PROFILE.nameTh : PROFILE.nameEn}
          </h3>
          <p
            className={`font-semibold text-[#2563eb] truncate ${
              isCompact ? 'text-[7.5px] sm:text-[8.5px]' : 'text-[10px] sm:text-[11px]'
            }`}
          >
            {PROFILE.role}
          </p>
          <div
            className={`pt-0.5 text-slate-600 leading-snug ${
              isCompact ? 'text-[5.5px] sm:text-[6.4px]' : 'text-[8px] sm:text-[9px] space-y-0.5'
            }`}
          >
            <div className="truncate">
              {isCompact ? (
                `${PROFILE.email} • ${PROFILE.phoneDisplay} • ${PROFILE.locationShortEn}`
              ) : (
                <>
                  <a href={`mailto:${PROFILE.email}`} className="hover:underline">
                    {PROFILE.email}
                  </a>
                  <span className="text-crimson/40 mx-1.5">•</span>
                  <span>{PROFILE.phoneDisplay}</span>
                  <span className="text-crimson/40 mx-1.5">•</span>
                  <span>{PROFILE.locationEn}</span>
                </>
              )}
            </div>
            <div>
              {isCompact ? (
                <span className="text-[#2563eb] font-medium">{PROFILE.githubDisplay}</span>
              ) : (
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2563eb] font-medium hover:underline"
                >
                  {PROFILE.githubDisplay}
                </a>
              )}
            </div>
          </div>
        </div>

        <img
          src={profileImg}
          alt={PROFILE.nameEn}
          crossOrigin="anonymous"
          onError={onProfileImgError}
          className={`border-2 border-white ring-1 ring-slate-200 object-cover object-top bg-[#a7cdf6] shrink-0 ${
            isCompact ? 'w-9 h-11 sm:w-10 sm:h-12 rounded-md' : 'w-12 h-[60px] sm:w-14 sm:h-[70px] rounded-lg'
          }`}
        />
      </div>

      {/* เนื้อหาหลักครบ 6 หมวด */}
      <div
        className={`flex-1 flex flex-col justify-between text-left overflow-hidden bg-white ${
          isCompact ? 'px-3 py-2 sm:px-4 sm:py-3' : 'px-5 py-2.5 sm:px-7 sm:py-3'
        }`}
      >
        {/* 1. Profile Summary */}
        <div>
          <SectionHeading title={isTh ? 'ประวัติโดยย่อ' : 'Profile Summary'} compact={isCompact} />
          <p
            className={`font-sarabun text-slate-700 ${
              isCompact ? 'text-[6.6px] sm:text-[7.4px] leading-[1.38] line-clamp-2' : 'text-[9.2px] sm:text-[10px] leading-[1.36]'
            }`}
          >
            {isTh ? PROFILE.resumeSummaryTh : PROFILE.resumeSummaryEn}
          </p>
        </div>

        {/* 2. Education */}
        <div>
          <SectionHeading title={isTh ? 'การศึกษา' : 'Education'} compact={isCompact} />
          <div className={isCompact ? 'space-y-0.5 text-[6px] sm:text-[6.8px] leading-tight' : 'space-y-1 text-[8.6px] sm:text-[9.4px] leading-tight'}>
            {EDUCATION.map((edu) => (
              <div key={edu.institutionEn}>
                <div className="flex items-baseline justify-between gap-1.5">
                  <span className="font-bold text-[#1e3a8a] truncate">
                    {isTh ? edu.programShortTh : edu.programEn}
                  </span>
                  <span
                    className={`text-[#2563eb] font-medium shrink-0 ${
                      isCompact ? 'text-[5.4px] sm:text-[6px]' : 'text-[7.8px] sm:text-[8.6px]'
                    }`}
                  >
                    {isTh ? edu.resumePeriodTh : edu.resumePeriodEn}
                  </span>
                </div>
                <div className={`font-sarabun text-slate-600 ${isCompact ? 'text-[6.3px] sm:text-[7px]' : 'text-[9px] sm:text-[9.8px]'}`}>
                  {isTh ? edu.institutionTh : edu.institutionEn}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Skills */}
        <div>
          <SectionHeading title={isTh ? 'ทักษะ' : 'Skills'} compact={isCompact} />
          <div
            className={`grid gap-y-0.5 text-slate-700 ${
              isCompact
                ? 'grid-cols-[72px_1fr] sm:grid-cols-[84px_1fr] gap-x-1.5 text-[5.5px] sm:text-[6.2px] leading-[1.3]'
                : 'grid-cols-[112px_1fr] sm:grid-cols-[132px_1fr] gap-x-2 text-[8px] sm:text-[8.8px] leading-[1.32]'
            }`}
          >
            {RESUME_SKILLS.map((sk) => (
              <div key={sk.label} className="contents">
                <span className="font-bold text-[#1e3a8a]">{sk.label}</span>
                <span className={`font-sarabun ${isCompact ? 'text-[6px] sm:text-[6.8px]' : 'text-[8.8px] sm:text-[9.6px]'}`}>
                  {sk.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Featured Projects (Top 5) */}
        <div>
          <SectionHeading
            title={isTh ? 'ผลงานและโครงการ (5 อันดับแรก)' : 'Featured Projects (Top 5)'}
            compact={isCompact}
          />
          <div className={isCompact ? 'space-y-0.5 text-[5.5px] sm:text-[6.2px] leading-[1.28]' : 'space-y-1 text-[8px] sm:text-[8.8px] leading-[1.3]'}>
            {projects.slice(0, 5).map((proj) => (
              <div key={proj.num} className="min-w-0">
                <div className="flex items-center justify-between gap-1 min-w-0">
                  <span className={`truncate font-bold text-[#1e3a8a] ${isCompact ? '' : 'text-[8.6px] sm:text-[9.4px]'}`}>
                    {proj.title}
                  </span>
                  <span className="inline-flex items-center gap-0.5 sm:gap-1 shrink-0 font-semibold whitespace-nowrap">
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => isCompact && e.stopPropagation()}
                      className="text-[#2563eb] hover:underline"
                    >
                      GitHub↗
                    </a>
                    <span className="text-slate-300">|</span>
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => isCompact && e.stopPropagation()}
                      className="text-crimson hover:underline"
                    >
                      Demo↗
                    </a>
                  </span>
                </div>
                <p
                  className={`font-sarabun text-slate-600 ${
                    isCompact ? 'text-[6px] sm:text-[6.8px] truncate' : 'text-[8.8px] sm:text-[9.6px] line-clamp-1'
                  }`}
                >
                  {isTh ? proj.descTh : proj.desc}
                </p>
                <div
                  className={`font-sarabun truncate text-[#2563eb] ${
                    isCompact ? 'text-[5.5px] sm:text-[6.2px]' : 'text-[8.2px] sm:text-[8.8px]'
                  }`}
                >
                  {(isTh ? 'เทคโนโลยี: ' : 'Tech: ') + proj.tags.slice(0, 4).join(', ')}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Languages & 6. Internship Period */}
        <div className={isCompact ? 'space-y-0.5' : 'space-y-1.5'}>
          <div>
            <SectionHeading title={isTh ? 'ภาษา' : 'Languages'} compact={isCompact} />
            <div className={`font-sarabun text-slate-700 ${isCompact ? 'text-[6.2px] sm:text-[7px]' : 'text-[9px] sm:text-[9.8px]'}`}>
              <strong className="font-resume text-[#1e3a8a]">{isTh ? 'ไทย' : 'Thai'}</strong> (Native) &nbsp;&nbsp;
              <strong className="font-resume text-[#1e3a8a]">{isTh ? 'อังกฤษ' : 'English'}</strong> (Intermediate)
            </div>
          </div>

          <div>
            <SectionHeading title={isTh ? 'ระยะเวลาฝึกงาน' : 'Internship Period'} compact={isCompact} />
            <div
              className={`font-sarabun text-slate-700 leading-[1.32] ${
                isCompact ? 'text-[6px] sm:text-[6.8px]' : 'text-[8.8px] sm:text-[9.6px]'
              }`}
            >
              <div>
                <strong className="font-resume text-[#1e3a8a]">{isTh ? 'ฝึกงาน :' : 'Internship :'}</strong>{' '}
                {isTh ? PROFILE.internship.internTh : PROFILE.internship.internEn}
              </div>
              <div>
                <strong className="font-resume text-[#1e3a8a]">{isTh ? 'สหกิจศึกษา :' : 'Cooperative Education :'}</strong>{' '}
                {isTh ? PROFILE.internship.coopTh : PROFILE.internship.coopEn}
              </div>
            </div>
          </div>
        </div>

        {/* ข้อความคลิกขยายเต็มจอ (เฉพาะการ์ดพรีวิว) */}
        {isCompact && (
          <div className="pt-0.5 flex items-center justify-end text-[6px] sm:text-[6.8px] text-[#2563eb] font-medium">
            <span className="inline-flex items-center gap-1 group-hover:underline">
              <Maximize2 className="w-2.5 h-2.5" />
              <span>{isTh ? 'คลิกเพื่อขยายเต็มจอ' : 'Click to Fit Screen'}</span>
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
