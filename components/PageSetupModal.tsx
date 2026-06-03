import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, FileText, LayoutIcon, Settings2 } from 'lucide-react';
import { PageSetup } from '../types';

interface PageSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (settings: PageSetup) => void;
  initialSettings?: PageSetup;
}

const PageSetupModal: React.FC<PageSetupModalProps> = ({ isOpen, onClose, onSave, initialSettings }) => {
  const defaultSettings: PageSetup = {
    margins: { top: 0.5, bottom: 0.5, left: 0.5, right: 0.5 },
    orientation: 'portrait',
    paperSize: 'A4',
    customSize: { width: 8.5, height: 11 }
  };

  const [settings, setSettings] = useState<PageSetup>(initialSettings || defaultSettings);

  useEffect(() => {
    if (initialSettings) {
      setSettings(initialSettings);
    }
  }, [initialSettings]);

  const handleMarginChange = (key: keyof PageSetup['margins'], value: string) => {
    const numValue = parseFloat(value) || 0;
    setSettings({
      ...settings,
      margins: { ...settings.margins, [key]: numValue }
    });
  };

  const handlePaperSizeChange = (size: string) => {
    let customSize = settings.customSize;
    if (size === 'A4') customSize = { width: 8.27, height: 11.69 };
    if (size === 'Letter') customSize = { width: 8.5, height: 11 };
    if (size === 'Legal') customSize = { width: 8.5, height: 14 };

    setSettings({
      ...settings,
      paperSize: size as any,
      customSize
    });
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-[#F0F0F0] w-full max-w-md rounded-lg shadow-2xl overflow-hidden border border-white/20"
        >
          {/* Header */}
          <div className="flex justify-between items-center px-5 py-3 bg-white border-b border-gray-200">
            <div className="flex items-center space-x-2">
              <Settings2 size={16} className="text-gray-400" />
              <h3 className="text-sm font-bold text-gray-700 tracking-tight">Page Setup</h3>
            </div>
            <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-600">
              <X size={16} />
            </button>
          </div>

          <div className="p-5 space-y-6">
            {/* Margins Section */}
            <section>
              <div className="flex items-center space-x-3 mb-3">
                <span className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em]">Margins</span>
                <div className="h-[1px] flex-grow bg-gradient-to-r from-gray-200 to-transparent"></div>
              </div>
              
              <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                <div className="flex items-center space-x-3">
                  <label className="text-[11px] font-bold text-gray-400 uppercase tracking-tighter w-14">Top</label>
                  <div className="flex items-center bg-white border border-gray-200 hover:border-indigo-200 rounded-lg shadow-sm transition-colors overflow-hidden focus-within:ring-2 ring-indigo-50">
                    <input 
                      type="number" 
                      step="0.1"
                      className="w-16 px-2 py-1.5 text-xs outline-none font-semibold text-gray-700"
                      value={settings.margins.top}
                      onChange={(e) => handleMarginChange('top', e.target.value)}
                    />
                    <span className="text-[10px] pr-2 font-bold text-gray-300">"</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <label className="text-[11px] font-bold text-gray-400 uppercase tracking-tighter w-14">Bottom</label>
                  <div className="flex items-center bg-white border border-gray-200 hover:border-indigo-200 rounded-lg shadow-sm transition-colors overflow-hidden focus-within:ring-2 ring-indigo-50">
                    <input 
                      type="number" 
                      step="0.1"
                      className="w-16 px-2 py-1.5 text-xs outline-none font-semibold text-gray-700"
                      value={settings.margins.bottom}
                      onChange={(e) => handleMarginChange('bottom', e.target.value)}
                    />
                    <span className="text-[10px] pr-2 font-bold text-gray-300">"</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <label className="text-[11px] font-bold text-gray-400 uppercase tracking-tighter w-14">Left</label>
                  <div className="flex items-center bg-white border border-gray-200 hover:border-indigo-200 rounded-lg shadow-sm transition-colors overflow-hidden focus-within:ring-2 ring-indigo-50">
                    <input 
                      type="number" 
                      step="0.1"
                      className="w-16 px-2 py-1.5 text-xs outline-none font-semibold text-gray-700"
                      value={settings.margins.left}
                      onChange={(e) => handleMarginChange('left', e.target.value)}
                    />
                    <span className="text-[10px] pr-2 font-bold text-gray-300">"</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <label className="text-[11px] font-bold text-gray-400 uppercase tracking-tighter w-14">Right</label>
                  <div className="flex items-center bg-white border border-gray-200 hover:border-indigo-200 rounded-lg shadow-sm transition-colors overflow-hidden focus-within:ring-2 ring-indigo-50">
                    <input 
                      type="number" 
                      step="0.1"
                      className="w-16 px-2 py-1.5 text-xs outline-none font-semibold text-gray-700"
                      value={settings.margins.right}
                      onChange={(e) => handleMarginChange('right', e.target.value)}
                    />
                    <span className="text-[10px] pr-2 font-bold text-gray-300">"</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Orientation & Paper Section */}
            <div className="grid grid-cols-2 gap-6">
              <section>
                <div className="flex items-center space-x-3 mb-3">
                  <span className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em]">Orientation</span>
                </div>
                <div className="flex space-x-3">
                  <button 
                    onClick={() => setSettings({...settings, orientation: 'portrait'})}
                    className={`flex-1 flex flex-col items-center p-3 rounded-xl border-2 transition-all ${settings.orientation === 'portrait' ? 'border-indigo-500 bg-indigo-50/50 shadow-sm' : 'border-gray-100 bg-white hover:border-gray-200'}`}
                  >
                    <LayoutIcon size={20} className={`mb-2 ${settings.orientation === 'portrait' ? 'text-indigo-600' : 'text-gray-400'}`} />
                    <span className={`text-[10px] font-bold uppercase tracking-tight ${settings.orientation === 'portrait' ? 'text-indigo-700' : 'text-gray-400'}`}>Portrait</span>
                  </button>
                  <button 
                    onClick={() => setSettings({...settings, orientation: 'landscape'})}
                    className={`flex-1 flex flex-col items-center p-3 rounded-xl border-2 transition-all ${settings.orientation === 'landscape' ? 'border-indigo-500 bg-indigo-50/50 shadow-sm' : 'border-gray-100 bg-white hover:border-gray-200'}`}
                  >
                    <LayoutIcon size={20} className={`mb-2 rotate-90 ${settings.orientation === 'landscape' ? 'text-indigo-600' : 'text-gray-400'}`} />
                    <span className={`text-[10px] font-bold uppercase tracking-tight ${settings.orientation === 'landscape' ? 'text-indigo-700' : 'text-gray-400'}`}>Landscape</span>
                  </button>
                </div>
              </section>

              <section>
                <div className="flex items-center space-x-3 mb-3">
                  <span className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em]">Paper Size</span>
                </div>
                <div className="space-y-3">
                  <select 
                    className="w-full bg-white border border-gray-200 px-3 py-2 text-xs font-bold text-gray-700 outline-none rounded-lg shadow-sm hover:border-gray-300 focus:ring-2 ring-indigo-50 transition-all appearance-none cursor-pointer"
                    value={settings.paperSize}
                    onChange={(e) => handlePaperSizeChange(e.target.value)}
                    style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%23a1a1aa\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\' /%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 0.75rem center', backgroundSize: '1rem' }}
                  >
                    <option value="A4">A4 (210 x 297 mm)</option>
                    <option value="Letter">Letter (8.5 x 11 in)</option>
                    <option value="Legal">Legal (8.5 x 14 in)</option>
                    <option value="Custom">Custom Size...</option>
                  </select>
                  
                  <div className="flex gap-4">
                    <div className="flex-1 bg-white border border-gray-200 rounded-lg flex items-center px-2 py-1.5 focus-within:ring-2 ring-indigo-50 shadow-sm">
                      <span className="text-[9px] font-black text-gray-300 uppercase mr-3 w-4">W</span>
                      <input 
                        type="number" 
                        step="0.1"
                        className="w-full text-[11px] font-bold text-gray-600 outline-none"
                        value={settings.customSize?.width}
                        onChange={(e) => setSettings({...settings, paperSize: 'Custom', customSize: {...(settings.customSize || {width: 0, height: 0}), width: parseFloat(e.target.value) || 0}})}
                      />
                      <span className="text-[10px] font-bold text-gray-200">"</span>
                    </div>
                    <div className="flex-1 bg-white border border-gray-200 rounded-lg flex items-center px-2 py-1.5 focus-within:ring-2 ring-indigo-50 shadow-sm">
                      <span className="text-[9px] font-black text-gray-300 uppercase mr-3 w-4">H</span>
                      <input 
                        type="number" 
                        step="0.1"
                        className="w-full text-[11px] font-bold text-gray-600 outline-none"
                        value={settings.customSize?.height}
                        onChange={(e) => setSettings({...settings, paperSize: 'Custom', customSize: {...(settings.customSize || {width: 0, height: 0}), height: parseFloat(e.target.value) || 0}})}
                      />
                      <span className="text-[10px] font-bold text-gray-200">"</span>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Live Preview Section */}
            <div className="relative pt-4 pb-0">
               <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
               <div className="flex flex-col items-center">
                  <div className="flex items-center space-x-2 mb-4">
                    <FileText size={12} className="text-gray-400" />
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Live Document Preview</span>
                  </div>
                  
                  {(() => {
                    // Logic for dynamic preview scaling
                    let paperW = 8.5;
                    let paperH = 11;
                    
                    if (settings.paperSize === 'A4') {
                      paperW = 8.27; paperH = 11.69;
                    } else if (settings.paperSize === 'Letter') {
                      paperW = 8.5; paperH = 11;
                    } else if (settings.paperSize === 'Legal') {
                      paperW = 8.5; paperH = 14;
                    } else if (settings.paperSize === 'Custom' && settings.customSize) {
                      paperW = settings.customSize.width || 1;
                      paperH = settings.customSize.height || 1;
                    }

                    if (settings.orientation === 'landscape') {
                      [paperW, paperH] = [paperH, paperW];
                    }

                    // Scale factor to fit within a 150x150 box
                    const maxDim = 150;
                    const scale = Math.min(maxDim / paperW, maxDim / paperH);
                    const previewW = paperW * scale;
                    const previewH = paperH * scale;

                    return (
                      <motion.div 
                        layout
                        initial={false}
                        animate={{ width: previewW, height: previewH }}
                        className="bg-white shadow-[0_15px_40px_rgba(0,0,0,0.12)] border border-gray-200 p-0 overflow-hidden relative"
                      >
                        {/* Content area placeholder with scaled margins */}
                        <motion.div 
                          layout
                          className="w-full h-full bg-gray-50/50 flex flex-col space-y-1.5 transition-all duration-300 border-2 border-dashed border-indigo-100/30"
                          animate={{
                            paddingTop: `${settings.margins.top * scale}px`,
                            paddingBottom: `${settings.margins.bottom * scale}px`,
                            paddingLeft: `${settings.margins.left * scale}px`,
                            paddingRight: `${settings.margins.right * scale}px`,
                          }}
                        >
                          <div className="h-1 bg-gray-200/60 rounded-full w-full"></div>
                          <div className="h-1 bg-gray-200/40 rounded-full w-[90%]"></div>
                          <div className="h-1 bg-gray-200/40 rounded-full w-full"></div>
                          <div className="h-1 bg-gray-200/40 rounded-full w-[70%]"></div>
                          <div className="h-1 bg-indigo-100/40 rounded-full w-full mt-2"></div>
                          <div className="h-1 bg-indigo-100/30 rounded-full w-[85%]"></div>
                        </motion.div>
                      </motion.div>
                    );
                  })()}
               </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end items-center space-x-3 px-6 py-4 bg-white border-t border-gray-100">
            <button 
              onClick={onClose}
              className="px-5 py-2 text-xs font-bold text-gray-400 hover:text-gray-600 transition-colors uppercase tracking-widest"
            >
              Discard
            </button>
            <button 
              onClick={() => {
                onSave(settings);
                onClose();
              }}
              className="px-10 py-2.5 text-xs font-black text-white bg-indigo-600 rounded-xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:shadow-indigo-200 focus:outline-none ring-4 ring-indigo-50 transition-all active:scale-95 uppercase tracking-widest"
            >
              Apply Setup
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default PageSetupModal;
