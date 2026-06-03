
import React, { useLayoutEffect, useRef } from 'react';
import { CVData } from '../types';

const getPaperDimensions = (setup: any) => {
  if (setup.paperSize === 'A4') return { w: '210mm', h: '297mm' };
  if (setup.paperSize === 'Letter') return { w: '8.5in', h: '11in' };
  if (setup.paperSize === 'Legal') return { w: '8.5in', h: '14in' };
  if (setup.paperSize === 'Custom' && setup.customSize) return { w: `${setup.customSize.width}in`, h: `${setup.customSize.height}in` };
  return { w: '210mm', h: '297mm' };
};

interface TemplateProps {
  data: CVData;
}

const TraditionalTemplate: React.FC<TemplateProps> = ({ data }) => {
  const setup = data.pageSetup || { margins: { top: 0.5, bottom: 0.5, left: 0.5, right: 0.5 }, orientation: 'portrait', paperSize: 'A4' };
  
  const { w, h } = getPaperDimensions(setup);
  const width = setup.orientation === 'portrait' ? w : h;
  const height = setup.orientation === 'portrait' ? h : w;

  const paddingStyle = {
    paddingTop: `${setup.margins.top}in`,
    paddingBottom: `${setup.margins.bottom}in`,
    paddingLeft: `${setup.margins.left}in`,
    paddingRight: `${setup.margins.right}in`,
  };

  const SectionHeader = ({ title }: { title: string }) => (
    <div className="bg-gray-200 px-3 py-1 mb-4 print:bg-gray-200 break-after-avoid" style={{ WebkitPrintColorAdjust: 'exact' }}>
      <h2 className="text-lg font-bold text-black uppercase tracking-tight">{title}</h2>
    </div>
  );

  const InfoRow = ({ label, value, isBold = false }: { label: string; value?: string; isBold?: boolean }) => {
    if (!value) return null;
    return (
      <div className="grid grid-cols-[160px_20px_1fr] text-[13px] mb-1 items-start leading-tight">
        <span className="font-bold">{label}</span>
        <span className="text-center">:</span>
        <span className={`text-justify ${isBold ? 'font-bold' : ''}`}>{value}</span>
      </div>
    );
  };

  return (
    <div 
      className="bg-white mx-auto shadow-none text-black font-serif print:mx-auto relative transition-all duration-300"
      style={{ 
        width: width,
        minHeight: height,
        ...paddingStyle,
      }}
    >
      {/* Visual Page Gaps for Preview */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none no-print" 
        style={{ 
          background: `repeating-linear-gradient(to bottom, 
            transparent 0px, 
            transparent calc(${height} - 1px), 
            rgba(203, 213, 225, 0.4) calc(${height} - 1px), 
            rgba(203, 213, 225, 0.4) ${height}
          )`,
          backgroundSize: `100% ${height}`
        }}>
      </div>
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none no-print overflow-hidden shadow-[inset_0_0_0_1px_rgba(30,41,59,0.05)] border-x border-slate-200" 
        style={{ 
          background: `repeating-linear-gradient(to bottom, 
            transparent 0%, 
            transparent calc(${height} - 20px), 
            rgba(241, 245, 249, 1) calc(${height} - 20px), 
            rgba(241, 245, 249, 1) ${height}
          )`,
          backgroundSize: `100% ${height}`
        }}>
      </div>
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold underline mb-1">CURRICULUM VITAE</h1>
      </div>

      <div className="flex justify-between items-start mb-8">
        <div className="flex-grow">
          <h2 className="text-xl font-bold mb-2 uppercase">{data.personalInfo.fullName || "Your Full Name"}</h2>
          <div className="text-[13px] space-y-1">
            <p><span className="font-bold">Address:</span> {data.personalInfo.address}</p>
            <p><span className="font-bold">Mobile:</span> {data.personalInfo.phone}</p>
            <p><span className="font-bold">Email:</span> {data.personalInfo.email}</p>
          </div>
        </div>
        <div className="w-32 h-40 border-2 border-gray-300 bg-gray-50 flex items-center justify-center overflow-hidden shrink-0" style={{ WebkitPrintColorAdjust: 'exact' }}>
          {data.photoUrl ? (
            <img src={data.photoUrl} alt="Profile" className="w-full h-full object-cover" />
          ) : (
            <span className="text-xs text-gray-400 font-sans italic">Profile Photo</span>
          )}
        </div>
      </div>

      {/* Career Objective */}
      <div className="cv-prevent-split">
        <SectionHeader title="Career Objective:" />
        <p className="text-[13px] mb-6 text-justify leading-relaxed">{data.personalInfo.summary || "Looking for hard and challenging job..."}</p>
      </div>

      {/* Educational Qualification */}
      <div className={`cv-prevent-split ${data.breaks?.['education'] ? 'cv-section-break' : ''}`}>
        <SectionHeader title="Educational Qualification:" />
        <div className="space-y-5 mb-6">
          {data.education.map((edu, i) => (
            <div key={i} className="text-[13px]">
              <h3 className="font-bold mb-1 underline uppercase">{edu.degree}</h3>
              <div className="ml-4">
                <InfoRow label="Institute" value={edu.school} />
                <InfoRow label="University/Board" value={edu.university} />
                <InfoRow label="Subject" value={edu.subject} />
                <InfoRow label="Group" value={edu.group} />
                <InfoRow label="Result" value={edu.result} />
                <InfoRow label="Year" value={edu.year} />
                <InfoRow label="Duration" value={edu.duration} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Training Details */}
      {data.training && data.training.length > 0 && (
        <div className={`cv-prevent-split ${data.breaks?.['training'] ? 'cv-section-break' : ''}`}>
          <SectionHeader title="Training Details:" />
          <div className="space-y-5 mb-6">
            {data.training.map((tr, i) => (
              <div key={i} className="text-[13px] ml-4">
                <InfoRow label="Course Name" value={tr.courseName} isBold={true} />
                <div className="grid grid-cols-[160px_20px_1fr] mb-1 items-start">
                  <span className="font-bold">Institution Name</span>
                  <span className="text-center">:</span>
                  <span className="font-bold">{tr.institutionName}</span>
                </div>
                <InfoRow label="Grade" value={tr.grade} />
                <InfoRow label="Duration" value={tr.duration} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Computer Skills */}
      {data.computerSkills && data.computerSkills.length > 0 && (
        <div className={`cv-prevent-split ${data.breaks?.['skills'] ? 'cv-section-break' : ''}`}>
          <SectionHeader title="Computer Skill:" />
          <ul className="list-disc ml-8 text-[13px] mb-6 space-y-1">
            {data.computerSkills.filter(s => s.trim()).map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        </div>
      )}

      {/* Personal Details */}
      <div className={`cv-prevent-split ${data.breaks?.['personal-details'] ? 'cv-section-break' : ''}`}>
        <SectionHeader title="Personal Details:" />
        <div className="mb-6 ml-4">
          <InfoRow label="Name" value={data.personalInfo.fullName} />
          <InfoRow label="Father's name" value={data.detailedPersonal.fatherName} />
          <InfoRow label="Mother's name" value={data.detailedPersonal.motherName} />
          <InfoRow label="Date of birth" value={data.detailedPersonal.dob} />
          <InfoRow label="Gender" value={data.detailedPersonal.gender} />
          <InfoRow label="Blood Group" value={data.detailedPersonal.bloodGroup} />
          <InfoRow label="NID" value={data.detailedPersonal.nid} />
          <InfoRow label="Birth Registration" value={data.detailedPersonal.birthRegistration} />
          <InfoRow label="Nationality" value={data.detailedPersonal.nationality} />
          <InfoRow label="Religion" value={data.detailedPersonal.religion} />
          <InfoRow label="Marital Status" value={data.detailedPersonal.maritalStatus} />
          <InfoRow label="Present Address" value={data.detailedPersonal.presentAddress} />
          <InfoRow label="Permanent address" value={data.detailedPersonal.permanentAddress} />
        </div>
      </div>

      {/* Experience */}
      {data.experience && data.experience.length > 0 && (
        <div className={`cv-prevent-split ${data.breaks?.['experience'] ? 'cv-section-break' : ''}`}>
          <SectionHeader title="Experience:" />
          <div className="space-y-5 mb-6 ml-4">
            {data.experience.map((exp, i) => (
              <div key={i} className="text-[13px]">
                <h3 className="font-bold mb-1 underline">{exp.position}</h3>
                <p className="font-bold mb-1">{exp.company}</p>
                <InfoRow label="Duration" value={exp.duration} />
                <p className="mt-1 text-justify whitespace-pre-wrap leading-snug">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Languages */}
      {data.languages && data.languages.length > 0 && (
        <div className={`cv-prevent-split ${data.breaks?.['languages'] ? 'cv-section-break' : ''}`}>
          <SectionHeader title="Language Proficiency:" />
          <ul className="list-disc ml-8 text-[13px] mb-6 space-y-1">
            {data.languages.filter(l => l.trim()).map((l, i) => <li key={i}>{l}</li>)}
          </ul>
        </div>
      )}

      {/* Interests */}
      {data.interests && data.interests.length > 0 && (
        <div className={`cv-prevent-split ${data.breaks?.['interests'] ? 'cv-section-break' : ''}`}>
          <SectionHeader title="Interests & Hobbies:" />
          <p className="text-[13px] mb-6 ml-4 leading-relaxed">
            {data.interests.join(', ')}
          </p>
        </div>
      )}

      {/* Extra Curricular Activities */}
      {data.extraCurricular && data.extraCurricular.length > 0 && (
        <div className={`cv-prevent-split ${data.breaks?.['extraCurricular'] ? 'cv-section-break' : ''}`}>
          <SectionHeader title="Extra Curricular Activities:" />
          <ul className="list-disc ml-8 text-[13px] mb-6 space-y-1">
            {data.extraCurricular.filter(e => e.trim()).map((e, i) => <li key={i}>{e}</li>)}
          </ul>
        </div>
      )}

      {/* Projects */}
      {data.projects && data.projects.length > 0 && (
        <div className={`cv-prevent-split ${data.breaks?.['projects'] ? 'cv-section-break' : ''}`}>
          <SectionHeader title="Key Projects:" />
          <div className="space-y-4 mb-6 ml-4">
            {data.projects.map((p, i) => (
              <div key={i} className="text-[13px]">
                <h3 className="font-bold underline">{p.name}</h3>
                <p className="mt-1 text-justify italic">{p.description}</p>
                {p.link && <p className="text-blue-700 underline text-xs">Link: {p.link}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Declaration */}
      <div className="mt-10">
        <SectionHeader title="Declaration:" />
        <p className="text-[13px] mb-16 text-justify leading-relaxed italic">
          {data.declaration}
        </p>
      </div>

      {/* Signature */}
      <div className="mt-auto flex flex-col items-center w-48 text-center no-break">
        <div className="w-full border-t border-black mb-2"></div>
        <p className="text-sm font-bold uppercase">{data.personalInfo.fullName}</p>
        <p className="text-[10px] text-gray-500 font-medium">Signature</p>
      </div>
    </div>
  );
};

const ModernTemplate: React.FC<TemplateProps> = ({ data }) => {
  const setup = data.pageSetup || { margins: { top: 0.5, bottom: 0.5, left: 0.5, right: 0.5 }, orientation: 'portrait', paperSize: 'A4' };
  
  const { w, h } = getPaperDimensions(setup);
  const width = setup.orientation === 'portrait' ? w : h;
  const height = setup.orientation === 'portrait' ? h : w;

  const paddingStyle = {
    paddingTop: `${setup.margins.top}in`,
    paddingBottom: `${setup.margins.bottom}in`,
    paddingLeft: `${setup.margins.left}in`,
    paddingRight: `${setup.margins.right}in`,
  };

  return (
    <div 
      className="bg-white shadow-none text-gray-800 flex flex-col print:shadow-none print:mx-auto relative transition-all duration-300"
      style={{ 
        width: width,
        minHeight: height,
        ...paddingStyle,
      }}
    >
      {/* Visual Page Gaps for Preview */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none no-print" 
        style={{ 
          background: `repeating-linear-gradient(to bottom, 
            transparent 0px, 
            transparent calc(${height} - 1px), 
            rgba(203, 213, 225, 0.4) calc(${height} - 1px), 
            rgba(203, 213, 225, 0.4) ${height}
          )`,
          backgroundSize: `100% ${height}`
        }}>
      </div>
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none no-print overflow-hidden shadow-[inset_0_0_0_1px_rgba(30,41,59,0.05)]" 
        style={{ 
          background: `repeating-linear-gradient(to bottom, 
            transparent 0%, 
            transparent calc(${height} - 20px), 
            rgba(241, 245, 249, 1) calc(${height} - 20px), 
            rgba(241, 245, 249, 1) ${height}
          )`,
          backgroundSize: `100% ${height}`
        }}>
      </div>
      <div className="border-b-4 border-indigo-600 pb-6 mb-8" style={{ WebkitPrintColorAdjust: 'exact' }}>
      <h1 className="text-4xl font-bold text-gray-900 tracking-tight">{data.personalInfo.fullName || "Your Name"}</h1>
      <p className="text-xl text-indigo-600 font-medium mt-1">{data.personalInfo.title || "Professional Title"}</p>
      <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-500">
        <span>{data.personalInfo.email}</span>
        <span>{data.personalInfo.phone}</span>
        <span>{data.personalInfo.address}</span>
      </div>
    </div>

    <div className="grid grid-cols-3 gap-8 flex-grow">
      <div className="col-span-2 space-y-8">
        <section className="cv-prevent-split">
          <h2 className="text-lg font-bold text-indigo-600 uppercase tracking-wider mb-3">Professional Summary</h2>
          <p className="text-gray-700 leading-relaxed">{data.personalInfo.summary}</p>
        </section>

        <section className="cv-prevent-split">
          <h2 className="text-lg font-bold text-indigo-600 uppercase tracking-wider mb-3">Experience</h2>
          <div className="space-y-6">
            {data.experience.map((exp, i) => (
              <div key={i} className="cv-prevent-split">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-gray-900">{exp.position}</h3>
                  <span className="text-sm text-gray-500">{exp.duration}</span>
                </div>
                <p className="text-indigo-600 text-sm font-medium">{exp.company}</p>
                <p className="text-gray-700 text-sm mt-2 whitespace-pre-wrap">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="space-y-8">
        <section className="cv-prevent-split">
          <h2 className="text-lg font-bold text-indigo-600 uppercase tracking-wider mb-3">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((skill, i) => (
              <span key={i} className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-semibold" style={{ WebkitPrintColorAdjust: 'exact' }}>
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section className="cv-prevent-split">
          <h2 className="text-lg font-bold text-indigo-600 uppercase tracking-wider mb-3">Education</h2>
          <div className="space-y-4">
            {data.education.map((edu, i) => (
              <div key={i} className="cv-prevent-split">
                <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                <p className="text-sm text-indigo-600">{edu.school}</p>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>{edu.year}</span>
                  {edu.duration && <span>{edu.duration}</span>}
                </div>
              </div>
            ))}
          </div>
        </section>

        {data.interests && data.interests.length > 0 && (
          <section className={`cv-prevent-split ${data.breaks?.['interests'] ? 'cv-section-break' : ''}`}>
            <h2 className="text-lg font-bold text-indigo-600 uppercase tracking-wider mb-3">Interests</h2>
            <div className="flex flex-wrap gap-2">
              {data.interests.map((it, i) => (
                <span key={i} className="text-sm text-gray-600">{it}</span>
              ))}
            </div>
          </section>
        )}

        {data.extraCurricular && data.extraCurricular.length > 0 && (
          <section className={`cv-prevent-split ${data.breaks?.['extraCurricular'] ? 'cv-section-break' : ''}`}>
            <h2 className="text-lg font-bold text-indigo-600 uppercase tracking-wider mb-3">Activities</h2>
            <ul className="text-sm text-gray-600 list-disc ml-4 space-y-1">
              {data.extraCurricular.filter(e => e.trim()).map((e, i) => <li key={i}>{e}</li>)}
            </ul>
          </section>
        )}
      </div>
    </div>
  </div>
);
};

const MinimalTemplate: React.FC<TemplateProps> = ({ data }) => {
  const setup = data.pageSetup || { margins: { top: 0.5, bottom: 0.5, left: 0.5, right: 0.5 }, orientation: 'portrait', paperSize: 'A4' };
  
  const { w, h } = getPaperDimensions(setup);
  const width = setup.orientation === 'portrait' ? w : h;
  const height = setup.orientation === 'portrait' ? h : w;

  const paddingStyle = {
    paddingTop: `${setup.margins.top}in`,
    paddingBottom: `${setup.margins.bottom}in`,
    paddingLeft: `${setup.margins.left}in`,
    paddingRight: `${setup.margins.right}in`,
  };

  return (
    <div 
      className="bg-white text-slate-900 font-serif print:shadow-none print:mx-auto relative transition-all duration-300"
      style={{ 
        width: width,
        minHeight: height,
        ...paddingStyle,
      }}
    >
      {/* Visual Page Gaps for Preview */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none no-print" 
        style={{ 
          background: `repeating-linear-gradient(to bottom, 
            transparent 0px, 
            transparent calc(${height} - 1px), 
            rgba(203, 213, 225, 0.4) calc(${height} - 1px), 
            rgba(203, 213, 225, 0.4) ${height}
          )`,
          backgroundSize: `100% ${height}`
        }}>
      </div>
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none no-print overflow-hidden shadow-[inset_0_0_0_1px_rgba(30,41,59,0.05)]" 
        style={{ 
          background: `repeating-linear-gradient(to bottom, 
            transparent 0%, 
            transparent calc(${height} - 20px), 
            rgba(241, 245, 249, 1) calc(${height} - 20px), 
            rgba(241, 245, 249, 1) ${height}
          )`,
          backgroundSize: `100% ${height}`
        }}>
      </div>
      <header className="text-center mb-12">
      <h1 className="text-5xl font-bold mb-4">{data.personalInfo.fullName || "Name"}</h1>
      <div className="text-sm tracking-widest uppercase border-y border-slate-200 py-2 inline-flex gap-4">
        <span>{data.personalInfo.email}</span>
        <span>•</span>
        <span>{data.personalInfo.phone}</span>
        <span>•</span>
        <span>{data.personalInfo.address}</span>
      </div>
    </header>

    <div className="space-y-10">
      <section className="cv-prevent-split">
        <p className="italic text-center text-slate-600 max-w-2xl mx-auto">{data.personalInfo.summary}</p>
      </section>

      <section className="cv-prevent-split">
        <h2 className="text-xl font-bold border-b border-slate-900 mb-6 uppercase text-center tracking-widest">Experience</h2>
        <div className="space-y-8">
          {data.experience.map((exp, i) => (
            <div key={i} className="flex flex-col md:flex-row md:gap-8 cv-prevent-split">
              <div className="md:w-1/4 text-sm font-bold uppercase tracking-tighter text-slate-500">{exp.duration}</div>
              <div className="md:w-3/4">
                <h3 className="text-lg font-bold">{exp.position} | {exp.company}</h3>
                <p className="text-slate-700 mt-2 leading-relaxed">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="cv-prevent-split">
        <h2 className="text-xl font-bold border-b border-slate-900 mb-6 uppercase text-center tracking-widest">Education</h2>
        <div className="space-y-4">
          {data.education.map((edu, i) => (
            <div key={i} className="text-center cv-prevent-split">
              <span className="font-bold">{edu.degree}</span> — {edu.school} ({edu.year})
              {edu.duration && <p className="text-xs text-slate-500">Duration: {edu.duration}</p>}
            </div>
          ))}
        </div>
      </section>

      {(data.interests?.length > 0 || data.extraCurricular?.length > 0) && (
        <section className={`cv-prevent-split ${data.breaks?.['interests'] || data.breaks?.['extraCurricular'] ? 'cv-section-break' : ''}`}>
          <h2 className="text-xl font-bold border-b border-slate-900 mb-6 uppercase text-center tracking-widest">Additional</h2>
          <div className="max-w-2xl mx-auto space-y-4 text-center">
            {data.interests?.length > 0 && (
              <p className="text-sm italic text-slate-600">Interests: {data.interests.join(', ')}</p>
            )}
            {data.extraCurricular?.length > 0 && (
              <div className="text-sm text-slate-600">
                {data.extraCurricular.filter(e => e.trim()).map((e, i) => <p key={i}>{e}</p>)}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  </div>
);
};

const CVRenderer: React.FC<TemplateProps> = ({ data }) => {
  const setup = data.pageSetup || { orientation: 'portrait' };
  
  // Dimensions for paging
  const { h: baseH } = getPaperDimensions(setup);
  const pageH = setup.orientation === 'portrait' ? baseH : (setup.paperSize === 'A4' ? '210mm' : '8.5in');

  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!containerRef.current) return;

    // Helper to calculate pixel height of a page
    const temp = document.createElement('div');
    temp.style.height = pageH;
    temp.style.position = 'absolute';
    temp.style.visibility = 'hidden';
    document.body.appendChild(temp);
    const pagePxHeight = temp.offsetHeight;
    document.body.removeChild(temp);

    const runPagination = () => {
      if (!containerRef.current) return;
      const sections = containerRef.current.querySelectorAll('.cv-prevent-split');
      const containerTop = containerRef.current.getBoundingClientRect().top;

      // Reset all shifts first
      sections.forEach(s => {
        const el = s as HTMLElement;
        el.style.marginTop = '0px';
        const shadow = el.querySelector('.page-break-shadow');
        if (shadow) shadow.remove();
      });

      // We need multiple passes to handle cascading shifts
      // As one shift pushes everything below it
      for (let pass = 0; pass < 3; pass++) {
        sections.forEach(section => {
          const el = section as HTMLElement;
          const rect = el.getBoundingClientRect();
          const topRel = rect.top - containerTop;
          const bottomRel = rect.bottom - containerTop;

          const currentPage = Math.floor(topRel / pagePxHeight);
          const nextPageStart = (currentPage + 1) * pagePxHeight;

          // Check for manual bread active
          const isManualBreak = el.classList.contains('cv-section-break');

          // If it crosses a page OR it's a manual break
          if ((bottomRel > nextPageStart && topRel < nextPageStart) || isManualBreak) {
            // If it's a manual break, we only shift if we aren't already at page start
            // If it's an auto split prevention, we always shift if it crosses
            const threshold = isManualBreak ? 5 : 2; // Small tolerance
            
            if (topRel % pagePxHeight > threshold) {
              const offset = nextPageStart - topRel;
              el.style.marginTop = `${offset}px`;
              
              // Add a visual indicator in preview that this was pushed
              if (!el.querySelector('.page-break-shadow')) {
                const shadow = document.createElement('div');
                shadow.className = 'page-break-shadow absolute -top-4 left-0 w-full h-4 bg-slate-100/50 border-b border-dashed border-slate-300 no-print flex items-center justify-center';
                shadow.innerHTML = '<span class="text-[8px] font-black text-slate-400 uppercase tracking-widest">Section moved to start of next page</span>';
                el.appendChild(shadow);
              }
            }
          }
        });
      }
    };

    // Run after a short delay for font rendering and image loading
    const timer = setTimeout(runPagination, 800);
    
    // Also attach to window resize
    window.addEventListener('resize', runPagination);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', runPagination);
    };
  }, [data, pageH]);

  return (
    <div className={`cv-renderer-container p-8 bg-slate-100/50 min-h-full flex flex-col items-center space-y-12 no-scrollbar ${setup.orientation === 'landscape' ? 'landscape-mode' : ''}`}>

      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          .cv-renderer-container { 
            padding: 0 !important; 
            background: transparent !important;
            display: block !important;
          }
          .page-shadow {
            box-shadow: none !important;
            margin-bottom: 0 !important;
          }
          .no-print { display: none !important; }
          .cv-section-break { page-break-before: always; break-before: page; }
          .cv-prevent-split { page-break-inside: avoid; break-inside: avoid-page; }
          @page {
            size: ${data.pageSetup?.paperSize === 'Custom' ? `${data.pageSetup.customSize?.width}in ${data.pageSetup.customSize?.height}in` : (data.pageSetup?.paperSize || 'A4')} ${data.pageSetup?.orientation || 'portrait'};
            margin: 0;
          }
        }
        /* Preview modes for split prevention */
        .cv-prevent-split { 
          break-inside: avoid-page;
          page-break-inside: avoid;
          position: relative;
        }
      `}} />
      <div className="page-shadow shadow-[0_20px_60px_rgba(0,0,0,0.08)] relative group bg-white" ref={containerRef}>
        {/* Dynamic page markers */}

        <div className="absolute -left-16 top-0 h-full flex flex-col no-print pointer-events-none">
           {[1, 2, 3, 4].map(p => (
             <div key={p} className="flex flex-col justify-start pt-10" style={{ height: pageH }}>
                <span className="text-[9px] font-black text-slate-400 rotate-180 uppercase tracking-[0.3em] whitespace-nowrap" style={{ writingMode: 'vertical-rl' }}>Page {p.toString().padStart(2, '0')}</span>
             </div>
           ))}
        </div>
        {(() => {
          switch (data.templateId) {
            case 'template01': return <TraditionalTemplate data={data} />;
            case 'modern': return <ModernTemplate data={data} />;
            case 'minimal': return <MinimalTemplate data={data} />;
            default: return <TraditionalTemplate data={data} />;
          }
        })()}
      </div>
    </div>
  );
};

export default CVRenderer;
