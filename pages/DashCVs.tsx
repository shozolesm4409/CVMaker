
import React from 'react';
import { Link } from 'react-router-dom';
import { CVData } from '../types';
import CVRenderer from '../templates/CVRenderer';
import { FileText, Edit, Trash2, Plus, Clock, Layout as LayoutIcon } from 'lucide-react';
import { cn } from '../lib/utils';

interface DashCVsProps {
  cvs: CVData[];
  handleDeleteCV: (id: string) => void;
}

const DashCVs: React.FC<DashCVsProps> = ({ cvs, handleDeleteCV }) => {
  if (cvs.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-8 text-center shadow-sm flex flex-col items-center justify-center">
        <div className="w-16 h-16 bg-slate-50 rounded-lg flex items-center justify-center mb-6 border border-slate-100">
          <FileText className="w-8 h-8 text-slate-300" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 mb-2">Your portfolio is empty</h2>
        <p className="text-slate-500 mb-6 max-w-sm mx-auto text-xs leading-relaxed">
          Create a professional, high-impact CV in minutes with our AI-powered architect. 
          Your career deserves the best presentation.
        </p>
        <Link 
          to="/editor/new" 
          className="inline-flex items-center space-x-2 bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold text-sm hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Create My First CV</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
      {cvs.map(cv => (
        <div 
          key={cv.id} 
          className="group bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-lg hover:border-indigo-100 transition-all duration-300 flex flex-col overflow-hidden"
        >
          {/* Card Preview Header */}
          <div className="h-56 bg-slate-50/50 flex items-center justify-center p-4 relative overflow-hidden border-b border-slate-50">
            <div className="transform scale-[0.5] origin-top group-hover:scale-[0.52] transition-transform duration-500 pointer-events-none w-[400px]">
               <CVRenderer data={cv} />
            </div>
            
            <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/5 transition-colors duration-300"></div>
            
            <div className="absolute top-3 right-3 flex space-x-2">
               <div className="bg-white/90 backdrop-blur-md px-2 py-1 rounded-md shadow-sm border border-slate-200 flex items-center space-x-1.5">
                  <LayoutIcon className="w-2.5 h-2.5 text-indigo-500" />
                  <span className="text-[9px] font-bold text-slate-700 uppercase tracking-wider">{cv.templateId}</span>
               </div>
            </div>
          </div>

          {/* Card Meta Content */}
          <div className="p-4 flex-1 flex flex-col">
            <div className="mb-4">
              <h3 className="font-bold text-slate-800 group-hover:text-indigo-600 transition-colors truncate text-base leading-tight mb-1">
                {cv.title || "Untitled Document"}
              </h3>
              <div className="flex items-center text-slate-400 text-[10px] font-medium space-x-4">
                <div className="flex items-center">
                  <Clock className="w-3 h-3 mr-1" />
                  <span>Modified {new Date(cv.updatedAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-auto flex items-center space-x-2">
              <Link 
                to={`/editor/${cv.id}`} 
                className="flex-1 inline-flex items-center justify-center space-x-2 bg-slate-900 text-white py-2.5 rounded-lg font-bold text-[11px] hover:bg-indigo-600 transition-all shadow-sm"
              >
                <Edit className="w-3 h-3" />
                <span>Edit CV</span>
              </Link>
              <button 
                onClick={() => handleDeleteCV(cv.id!)} 
                className="w-9 h-9 border border-slate-100 bg-white text-slate-300 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-100 flex items-center justify-center rounded-lg transition-all shadow-sm"
                title="Delete CV"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashCVs;
