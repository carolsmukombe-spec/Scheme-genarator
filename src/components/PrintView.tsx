import React from 'react';
import { Printer, ArrowLeft, Download } from 'lucide-react';
import { SchemeMetadata, SchemeLessonRow } from '../types';

interface PrintViewProps {
  metadata: SchemeMetadata;
  rows: SchemeLessonRow[];
  onBack: () => void;
  onExportDocx: () => void;
}

export const PrintView: React.FC<PrintViewProps> = ({
  metadata,
  rows,
  onBack,
  onExportDocx,
}) => {
  return (
    <div className="min-h-screen bg-slate-100 p-4 sm:p-8 print:p-0 print:bg-white text-slate-900">
      {/* Control bar hidden during print */}
      <div className="max-w-6xl mx-auto mb-6 bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between print:hidden">
        <button
          onClick={onBack}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Editor</span>
        </button>

        <div className="flex items-center space-x-3">
          <button
            onClick={onExportDocx}
            className="flex items-center space-x-1.5 px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export to Word (.docx)</span>
          </button>

          <button
            onClick={() => window.print()}
            className="flex items-center space-x-1.5 px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save as PDF</span>
          </button>
        </div>
      </div>

      {/* Official Printable Sheet Container */}
      <div className="max-w-6xl mx-auto bg-white p-8 sm:p-12 rounded-xl shadow-lg border border-slate-200 print:shadow-none print:border-none print:p-0 print:m-0">
        {/* Document Header */}
        <div className="text-center pb-6 border-b-2 border-slate-900 mb-6">
          <h1 className="text-xl sm:text-2xl font-black tracking-wide uppercase text-slate-900">
            {metadata.schoolName || 'OFFICIAL EDUCATIONAL SCHEME OF WORK'}
          </h1>
          <p className="text-sm font-bold uppercase tracking-wider text-slate-700 mt-1">
            Department of {metadata.subjectName} — Teaching & Learning Plan
          </p>
        </div>

        {/* Metadata Summary Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-slate-50 p-4 rounded-lg border border-slate-300 mb-6">
          <div>
            <span className="font-bold text-slate-500 block uppercase text-[10px]">Subject:</span>
            <span className="font-semibold text-slate-900">{metadata.subjectName || 'N/A'}</span>
          </div>
          <div>
            <span className="font-bold text-slate-500 block uppercase text-[10px]">Grade / Form:</span>
            <span className="font-semibold text-slate-900">{metadata.gradeLevel || 'N/A'}</span>
          </div>
          <div>
            <span className="font-bold text-slate-500 block uppercase text-[10px]">Term / Semester:</span>
            <span className="font-semibold text-slate-900">{metadata.termSemester || 'Term 1'}</span>
          </div>
          <div>
            <span className="font-bold text-slate-500 block uppercase text-[10px]">Academic Year:</span>
            <span className="font-semibold text-slate-900">{metadata.academicYear || '2026/2027'}</span>
          </div>
          <div>
            <span className="font-bold text-slate-500 block uppercase text-[10px]">Total Weeks:</span>
            <span className="font-semibold text-slate-900">{metadata.numberOfWeeks} Weeks</span>
          </div>
          <div>
            <span className="font-bold text-slate-500 block uppercase text-[10px]">Lessons / Week:</span>
            <span className="font-semibold text-slate-900">{metadata.lessonsPerWeek} Lessons ({rows.length} Total)</span>
          </div>
          <div>
            <span className="font-bold text-slate-500 block uppercase text-[10px]">Educator:</span>
            <span className="font-semibold text-slate-900">{metadata.teacherName || 'Subject Educator'}</span>
          </div>
          <div>
            <span className="font-bold text-slate-500 block uppercase text-[10px]">Document Status:</span>
            <span className="font-bold text-emerald-700">Official Master Approved</span>
          </div>
        </div>

        {/* Matrix Table */}
        <table className="w-full text-left border-collapse border border-slate-400 text-xs mb-8">
          <thead>
            <tr className="bg-slate-800 text-white font-bold">
              <th className="border border-slate-400 p-2 text-center w-16">W & L</th>
              <th className="border border-slate-400 p-2 w-36">Topic / Subtopic</th>
              <th className="border border-slate-400 p-2 min-w-[200px]">Specific Learning Objectives</th>
              <th className="border border-slate-400 p-2 w-44">Textbook & Resources</th>
              <th className="border border-slate-400 p-2 min-w-[180px]">Learning Activities</th>
              <th className="border border-slate-400 p-2 w-36">Assessment Method</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr
                key={row.id}
                className={idx % 2 === 1 ? 'bg-slate-50' : 'bg-white'}
                style={{ pageBreakInside: 'avoid' }}
              >
                <td className="border border-slate-300 p-2 text-center font-bold font-mono align-top text-[11px]">
                  {row.weekLessonLabel}
                </td>
                <td className="border border-slate-300 p-2 font-semibold text-slate-900 align-top">
                  {row.topic}
                </td>
                <td className="border border-slate-300 p-2 text-slate-700 align-top leading-relaxed">
                  {row.specificLearningObjectives}
                </td>
                <td className="border border-slate-300 p-2 text-slate-600 align-top text-[11px] leading-relaxed">
                  {row.referencesAndResources}
                </td>
                <td className="border border-slate-300 p-2 text-slate-700 align-top leading-relaxed">
                  {row.learningActivities}
                </td>
                <td className="border border-slate-300 p-2 text-slate-800 align-top text-[11px]">
                  {row.assessmentMethod}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Administrative Endorsements */}
        <div className="mt-8 pt-6 border-t-2 border-slate-300" style={{ pageBreakInside: 'avoid' }}>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-4">
            Administrative Endorsement & Signatures
          </h3>
          <div className="grid grid-cols-3 gap-6 text-xs text-slate-700">
            <div className="border border-slate-300 p-3 rounded bg-slate-50">
              <span className="font-bold block mb-2">Subject Teacher:</span>
              <p className="text-[11px] mb-1">Name: {metadata.teacherName || '...........................................'}</p>
              <p className="text-[11px]">Signature: ................... Date: .............</p>
            </div>
            <div className="border border-slate-300 p-3 rounded bg-slate-50">
              <span className="font-bold block mb-2">Head of Department (HOD):</span>
              <p className="text-[11px] mb-1">Name: ...........................................</p>
              <p className="text-[11px]">Signature: ................... Date: .............</p>
            </div>
            <div className="border border-slate-300 p-3 rounded bg-slate-50">
              <span className="font-bold block mb-2">Principal / Academic Dean:</span>
              <p className="text-[11px] mb-1">Name: ...........................................</p>
              <p className="text-[11px]">Sign / Stamp: .............. Date: .............</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
