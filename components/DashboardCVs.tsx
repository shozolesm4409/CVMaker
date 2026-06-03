
import React from 'react';
import { Link } from 'react-router-dom';
import { CVData } from '../types';
import CVRenderer from '../templates/CVRenderer';

interface DashboardCVsProps {
  cvs: CVData[];
  handleDeleteCV: (id: string) => void;
}

const DashboardCVs: React.FC<DashboardCVsProps> = ({ cvs, handleDeleteCV }) => {
  if (cvs.length === 0) {
    return (
      <div className="bg-white border-4 border-dashed border-gray-100 rounded-[60px] p-32 text-center shadow-sm">
        <div className="w-32 h-32 bg-gray-50 rounded-[48px] flex items-center justify-center mx-auto mb-10 shadow-inner">
          <span className="text-6xl grayscale opacity-30">📂</span>
        </div>
        <h2 className="text-3xl font-black text-gray-900 mb-4">No CV Projects Found</h2>
        <p className="text-gray-400 mb-12 max-w-sm mx-auto font-medium">Kickstart your career by creating your first professional document using our AI editor.</p>
        <Link to="/editor/new" className="bg-indigo-50 text-indigo-600 px-10 py-5 rounded-[24px] font-black text-lg hover:bg-indigo-600 hover:text-white transition-all">Get Started Today &rarr;</Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-12">
      {cvs.map(cv => (
        <div key={cv.id} className="bg-white rounded-[48px] shadow-sm border border-gray-100 overflow-hidden hover:shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] hover:-translate-y-3 transition-all duration-700 group">
          <div className="h-80 bg-gray-50 flex items-center justify-center p-8 relative overflow-hidden shadow-inner">
            <div className="scale-[0.85] origin-top shadow-2xl pointer-events-none w-[400px] group-hover:scale-[0.92] transition-transform duration-1000">
               <CVRenderer data={cv} />
            </div>
            <div className="absolute inset-0 bg-indigo-900/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>
          <div className="p-10">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h3 className="font-black text-xl text-gray-900 truncate max-w-[180px]">{cv.title}</h3>
                <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-2">Saved {new Date(cv.updatedAt).toLocaleDateString()}</p>
              </div>
              <span className="bg-indigo-50 text-indigo-600 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-[2px]">{cv.templateId}</span>
            </div>
            <div className="flex space-x-4">
              <Link to={`/editor/${cv.id}`} className="flex-1 bg-indigo-600 text-white text-center py-5 rounded-3xl font-black text-sm hover:bg-indigo-700 transition shadow-2xl shadow-indigo-100">Modify Design</Link>
              <button onClick={() => handleDeleteCV(cv.id!)} className="w-16 h-16 bg-red-50 text-red-500 flex items-center justify-center rounded-3xl hover:bg-red-500 hover:text-white transition-all duration-300">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardCVs;
