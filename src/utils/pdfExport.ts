import { EDUCATION, PROFILE, RESUME_SKILLS, type Lang, type ProjectItem } from '@/data/portfolio';

declare global {
  interface Window {
    html2canvas?: (
      element: HTMLElement,
      options?: Record<string, unknown>
    ) => Promise<HTMLCanvasElement>;
  }
}

const A4_PAGE_WIDTH_PT = 595.28;
const A4_PAGE_HEIGHT_PT = 841.89;
const SARABUN_FONT = 'font-family:"TH Sarabun New","Sarabun","Noto Sans Thai",sans-serif;';

function renderSectionHeader(title: string): string {
  return `
    <div style="margin-bottom:5px;">
      <div style="font-size:13.2px;font-weight:700;color:#940501;line-height:1.35;letter-spacing:0.01em;">${title}</div>
      <div style="margin-top:3px;height:1.8px;width:100%;background:#e2e8f0;display:flex;">
        <div style="width:38px;height:1.8px;background:#940501;"></div>
        <div style="width:16px;height:1.8px;background:#6389f2;"></div>
      </div>
    </div>
  `;
}

function buildResumeHtml(projects: ProjectItem[], isTh: boolean): string {
  const educationHtml = EDUCATION.map(
    (edu) => `
      <div>
        <div style="display:flex;align-items:baseline;justify-content:space-between;gap:12px;">
          <span style="font-size:12.5px;font-weight:700;color:#1e3a8a;line-height:1.32;">${isTh ? edu.programShortTh : edu.programEn}</span>
          <span style="font-size:11.2px;color:#2563eb;font-weight:600;line-height:1.32;">${isTh ? edu.resumePeriodTh : edu.resumePeriodEn}</span>
        </div>
        <div style="${SARABUN_FONT}font-size:12.6px;line-height:1.34;color:#475569;">${isTh ? edu.institutionTh : edu.institutionEn}</div>
      </div>
    `
  ).join('');

  const skillsHtml = RESUME_SKILLS.map(
    (skill) => `
      <div style="font-weight:700;color:#1e3a8a;">${skill.label}</div>
      <div style="${SARABUN_FONT}font-size:12.4px;">${skill.value}</div>
    `
  ).join('');

  const projectsHtml = projects
    .slice(0, 5)
    .map(
      (proj) => `
        <div style="padding:0;">
          <div style="display:flex;align-items:baseline;justify-content:space-between;gap:10px;">
            <span style="font-weight:700;color:#1e3a8a;font-size:12.6px;line-height:1.35;">${proj.title}</span>
            <span style="display:inline-flex;align-items:center;gap:6px;flex-shrink:0;font-weight:600;font-size:11px;line-height:1.35;white-space:nowrap;">
              <a href="${proj.githubUrl}" style="color:#2563eb;text-decoration:none;">GitHub↗</a>
              <span style="color:#cbd5e1;">|</span>
              <a href="${proj.liveUrl}" style="color:#940501;text-decoration:none;">Demo↗</a>
            </span>
          </div>
          <div style="${SARABUN_FONT}font-size:12.4px;line-height:1.34;color:#475569;margin-top:1px;">
            ${isTh ? proj.descTh : proj.desc}
          </div>
          <div style="${SARABUN_FONT}font-size:11.6px;line-height:1.3;color:#2563eb;margin-top:1px;font-weight:500;">
            ${isTh ? 'เทคโนโลยี:' : 'Tech:'} ${proj.tags.slice(0, 4).join(', ')}
          </div>
        </div>
      `
    )
    .join('');

  return `
    <div style="width:100%;height:6px;display:flex;flex-shrink:0;">
      <div style="width:68%;height:100%;background:#940501;"></div>
      <div style="width:32%;height:100%;background:#6389f2;"></div>
    </div>
    <div style="width:100%;background:#fdfaf2;border-bottom:1.5px solid #e2e8f0;padding:16px 40px;display:flex;align-items:center;justify-content:space-between;gap:18px;box-sizing:border-box;flex-shrink:0;">
      <div style="min-width:0;">
        <div style="font-size:24px;font-weight:700;color:#940501;line-height:1.22;letter-spacing:-0.01em;">${isTh ? PROFILE.nameTh : PROFILE.nameEn}</div>
        <div style="font-size:13.5px;font-weight:600;color:#2563eb;line-height:1.35;margin-top:2px;">${PROFILE.role}</div>
        <div style="font-size:11.4px;color:#475569;line-height:1.5;margin-top:4px;">
          <div>
            <a href="mailto:${PROFILE.email}" style="color:#334155;text-decoration:none;">${PROFILE.email}</a>
            <span style="color:#940501;margin:0 7px;">•</span>${PROFILE.phoneDisplay}<span style="color:#940501;margin:0 7px;">•</span>${PROFILE.locationEn}
          </div>
          <div>
            <a href="${PROFILE.githubUrl}" style="color:#2563eb;font-weight:500;text-decoration:none;">${PROFILE.githubDisplay}</a>
          </div>
        </div>
      </div>
      <img id="pdf-profile-img" alt="${PROFILE.nameEn}" style="width:66px;height:84px;border-radius:8px;border:2px solid #ffffff;box-shadow:0 2px 8px rgba(30,58,138,0.14);object-fit:cover;object-position:top;background:#a7cdf6;flex-shrink:0;" />
    </div>
    <div id="pdf-body-wrap" style="flex:1;padding:14px 40px 18px 40px;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box;background:#ffffff;overflow:hidden;">
      <div>
        ${renderSectionHeader(isTh ? 'ประวัติโดยย่อ' : 'Profile Summary')}
        <div style="${SARABUN_FONT}font-size:12.8px;line-height:1.38;color:#334155;">${isTh ? PROFILE.resumeSummaryTh : PROFILE.resumeSummaryEn}</div>
      </div>
      <div>
        ${renderSectionHeader(isTh ? 'การศึกษา' : 'Education')}
        <div style="display:flex;flex-direction:column;gap:4px;">${educationHtml}</div>
      </div>
      <div>
        ${renderSectionHeader(isTh ? 'ทักษะ' : 'Skills')}
        <div style="display:grid;grid-template-columns:168px 1fr;gap:3px 12px;font-size:11.4px;line-height:1.36;color:#334155;">${skillsHtml}</div>
      </div>
      <div>
        ${renderSectionHeader(isTh ? 'ผลงานและโครงการ (5 อันดับแรก)' : 'Featured Projects (Top 5)')}
        <div style="display:flex;flex-direction:column;gap:5px;">${projectsHtml}</div>
      </div>
      <div>
        ${renderSectionHeader(isTh ? 'ภาษา' : 'Languages')}
        <div style="${SARABUN_FONT}font-size:12.6px;line-height:1.36;color:#334155;">
          <strong style="font-family:'Prompt','Noto Sans Thai',sans-serif;font-size:11.6px;color:#1e3a8a;">${isTh ? 'ไทย' : 'Thai'}</strong> (Native) &nbsp;&nbsp;&nbsp;&nbsp;
          <strong style="font-family:'Prompt','Noto Sans Thai',sans-serif;font-size:11.6px;color:#1e3a8a;">${isTh ? 'อังกฤษ' : 'English'}</strong> (Intermediate)
        </div>
      </div>
      <div>
        ${renderSectionHeader(isTh ? 'ระยะเวลาฝึกงาน' : 'Internship Period')}
        <div style="${SARABUN_FONT}font-size:12.6px;line-height:1.38;color:#334155;">
          <div><strong style="font-family:'Prompt','Noto Sans Thai',sans-serif;font-size:11.6px;color:#1e3a8a;">${isTh ? 'ฝึกงาน :' : 'Internship :'}</strong> ${isTh ? PROFILE.internship.internTh : PROFILE.internship.internEn}</div>
          <div><strong style="font-family:'Prompt','Noto Sans Thai',sans-serif;font-size:11.6px;color:#1e3a8a;">${isTh ? 'สหกิจศึกษา :' : 'Cooperative Education :'}</strong> ${isTh ? PROFILE.internship.coopTh : PROFILE.internship.coopEn}</div>
        </div>
      </div>
    </div>
  `;
}

export async function exportResumePdf({
  lang,
  profileImg,
  projects,
}: {
  lang: Lang;
  profileImg: string;
  projects: ProjectItem[];
}): Promise<void> {
  if (typeof window.html2canvas !== 'function') {
    throw new Error('html2canvas is not loaded yet.');
  }

  const clone = document.createElement('div');
  clone.style.cssText =
    'position:fixed;left:-10000px;top:0;width:794px;height:1123px;background:#ffffff;color:#1e293b;font-family:"Prompt","Noto Sans Thai","DM Sans",sans-serif;display:flex;flex-direction:column;box-sizing:border-box;overflow:hidden;';
  clone.innerHTML = buildResumeHtml(projects, lang === 'th');
  document.body.appendChild(clone);

  try {
    const clonedImg = clone.querySelector<HTMLImageElement>('#pdf-profile-img');
    if (clonedImg) {
      try {
        const res = await fetch(profileImg, { mode: 'cors' });
        const blob = await res.blob();
        const dataUrl = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(String(reader.result ?? ''));
          reader.readAsDataURL(blob);
        });
        clonedImg.src = dataUrl;
      } catch {
        const badge = document.createElement('div');
        badge.style.cssText =
          'width:66px;height:84px;border-radius:8px;background:#dbeafe;border:1.5px solid #93c5fd;display:flex;align-items:center;justify-content:center;font-family:"Cormorant Garamond",serif;font-weight:700;font-size:24px;color:#1e3a8a;flex-shrink:0;';
        badge.textContent = 'NI';
        clonedImg.replaceWith(badge);
      }
    }

    if (document.fonts?.ready) await document.fonts.ready;
    await new Promise((r) => setTimeout(r, 80));

    const bodyWrap = clone.querySelector<HTMLElement>('#pdf-body-wrap');
    if (bodyWrap && bodyWrap.scrollHeight > bodyWrap.clientHeight) {
      const fitRatio = (bodyWrap.clientHeight - 4) / bodyWrap.scrollHeight;
      bodyWrap.style.transformOrigin = 'top center';
      bodyWrap.style.transform = `scale(${Math.max(0.84, fitRatio)})`;
      bodyWrap.style.overflow = 'visible';
    }

    const sheetRect = clone.getBoundingClientRect();
    const linkAnnots: Array<{ rect: [number, number, number, number]; url: string }> = [];
    clone.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((anchor) => {
      const r = anchor.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        const x1 = ((r.left - sheetRect.left) / sheetRect.width) * A4_PAGE_WIDTH_PT;
        const x2 = ((r.right - sheetRect.left) / sheetRect.width) * A4_PAGE_WIDTH_PT;
        const y1 = A4_PAGE_HEIGHT_PT - ((r.bottom - sheetRect.top) / sheetRect.height) * A4_PAGE_HEIGHT_PT;
        const y2 = A4_PAGE_HEIGHT_PT - ((r.top - sheetRect.top) / sheetRect.height) * A4_PAGE_HEIGHT_PT;
        linkAnnots.push({ rect: [x1, y1, x2, y2], url: anchor.href });
      }
    });

    const canvas = await window.html2canvas(clone, {
      scale: 2.2,
      backgroundColor: '#ffffff',
      useCORS: true,
      logging: false,
    });

    const jpegDataUrl = canvas.toDataURL('image/jpeg', 0.96);
    const binaryStr = atob(jpegDataUrl.split(',')[1] ?? '');
    const imgBytes = new Uint8Array(binaryStr.length);
    for (let i = 0; i < binaryStr.length; i++) imgBytes[i] = binaryStr.charCodeAt(i);

    const esc = (str: string) =>
      String(str).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
    const contentStream = `q ${A4_PAGE_WIDTH_PT} 0 0 ${A4_PAGE_HEIGHT_PT} 0 0 cm /Im1 Do Q`;
    const encoder = new TextEncoder();
    const chunks: Uint8Array[] = [];
    const offsets = [0];
    let byteLength = 0;

    const pushStr = (s: string) => {
      const b = encoder.encode(s);
      chunks.push(b);
      byteLength += b.length;
    };
    const pushBytes = (b: Uint8Array) => {
      chunks.push(b);
      byteLength += b.length;
    };

    pushStr('%PDF-1.4\n');
    offsets.push(byteLength);
    pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
    offsets.push(byteLength);
    pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

    const annotRefs = linkAnnots.map((_, idx) => `${6 + idx} 0 R`).join(' ');
    offsets.push(byteLength);
    pushStr(
      `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${A4_PAGE_WIDTH_PT} ${A4_PAGE_HEIGHT_PT}] /Contents 4 0 R /Resources << /XObject << /Im1 5 0 R >> >> /Annots [${annotRefs}] >>\nendobj\n`
    );

    offsets.push(byteLength);
    pushStr(`4 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}\nendstream\nendobj\n`);

    offsets.push(byteLength);
    pushStr(
      `5 0 obj\n<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imgBytes.length} >>\nstream\n`
    );
    pushBytes(imgBytes);
    pushStr('\nendstream\nendobj\n');

    linkAnnots.forEach((annot, idx) => {
      offsets.push(byteLength);
      const [x1, y1, x2, y2] = annot.rect;
      pushStr(
        `${6 + idx} 0 obj\n<< /Type /Annot /Subtype /Link /Rect [${x1.toFixed(1)} ${y1.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}] /Border [0 0 0] /A << /Type /Action /S /URI /URI (${esc(annot.url)}) >> >>\nendobj\n`
      );
    });

    const xrefStart = byteLength;
    const totalObjs = 5 + linkAnnots.length;
    pushStr(`xref\n0 ${totalObjs + 1}\n0000000000 65535 f \n`);
    for (let i = 1; i <= totalObjs; i++) {
      pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
    }
    pushStr(`trailer\n<< /Size ${totalObjs + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`);

    const pdfBlob = new Blob(chunks as BlobPart[], { type: 'application/pdf' });
    const blobUrl = URL.createObjectURL(pdfBlob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = 'Nawapawn_Inthisang_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
  } finally {
    if (clone.parentNode) document.body.removeChild(clone);
  }
}
