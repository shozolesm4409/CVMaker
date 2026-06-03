
import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { db, auth } from '../firebase';
import { doc, getDoc, setDoc, updateDoc } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';
import { CVData, UserProfile } from '../types';
import CVRenderer from '../templates/CVRenderer';
import Swal from 'sweetalert2';
import PageSetupModal from '../components/PageSetupModal';
import { Settings2 } from 'lucide-react';

const INITIAL_DATA: (userId: string) => CVData = (userId) => ({
  userId,
  title: "My CV",
  templateId: "template01",
  updatedAt: Date.now(),
  photoUrl: "",
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    address: "",
    summary: "",
    title: "",
  },
  detailedPersonal: {
    fatherName: "",
    motherName: "",
    dob: "",
    gender: "",
    bloodGroup: "",
    nid: "",
    birthRegistration: "",
    nationality: "Bangladeshi",
    religion: "Islam",
    disability: "None",
    height: "",
    weight: "",
    maritalStatus: "Unmarried",
    permanentAddress: "",
    presentAddress: "",
  },
  socialLinks: { linkedin: "", github: "", portfolio: "" },
  experience: [],
  education: [],
  training: [],
  skills: [],
  computerSkills: [],
  languages: ["Bengali (Native)", "English (Conversational)"],
  interests: [],
  extraCurricular: [],
  declaration: "I hereby certify that all information of this resume is true. I ensure you that I will give my best efforts and my own experience to your organization if you give me an opportunity to join your organization.",
  projects: [],
  pageSetup: {
    margins: { top: 0.5, bottom: 0.5, left: 0.5, right: 0.5 },
    orientation: 'portrait',
    paperSize: 'A4',
    customSize: { width: 8.27, height: 11.69 }
  }
});

const Editor: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [data, setData] = useState<CVData | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [pricing, setPricing] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'info' | 'personal' | 'edu' | 'exp' | 'training' | 'skills' | 'final'>('info');
  const [isPageSetupOpen, setIsPageSetupOpen] = useState(false);

  useEffect(() => {
    const initEditor = async () => {
      const user = auth.currentUser;
      if (!user) {
        navigate('/login');
        return;
      }

      try {
        const [uSnap, pSnap] = await Promise.all([
          getDoc(doc(db, "users", user.uid)),
          getDoc(doc(db, "settings", "templatePricing"))
        ]);

        if (uSnap.exists()) setUserProfile(uSnap.data() as UserProfile);
        if (pSnap.exists()) setPricing(pSnap.data().prices || []);

        if (id === 'new') {
          setData(INITIAL_DATA(user.uid));
        } else {
          const docRef = doc(db, "cvs", id!);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            const fetchedData = docSnap.data() as CVData;
            const emptyData = INITIAL_DATA(user.uid);
            
            // Deep merge to ensure all fields exist (especially new ones)
            setData({
              ...emptyData,
              ...fetchedData,
              personalInfo: { ...emptyData.personalInfo, ...fetchedData.personalInfo },
              detailedPersonal: { ...emptyData.detailedPersonal, ...fetchedData.detailedPersonal },
              socialLinks: { ...emptyData.socialLinks, ...fetchedData.socialLinks },
              education: (fetchedData.education || []).map(edu => ({
                school: '', university: '', degree: '', result: '', year: '', duration: '',
                ...edu
              })),
              experience: (fetchedData.experience || []).map(exp => ({
                company: '', position: '', duration: '', description: '',
                ...exp
              })),
              training: fetchedData.training || [],
              skills: fetchedData.skills || [],
              computerSkills: fetchedData.computerSkills || [],
              languages: fetchedData.languages || [],
              interests: fetchedData.interests || [],
              extraCurricular: fetchedData.extraCurricular || [],
              projects: fetchedData.projects || [],
              pageSetup: fetchedData.pageSetup || emptyData.pageSetup
            });
          } else {
            setData(INITIAL_DATA(user.uid));
          }
        }
      } catch (e) {
        console.error("Editor Load Error:", e);
      } finally {
        setLoading(false);
      }
    };
    initEditor();
  }, [id, navigate]);

  const handleSave = async () => {
    if (!data || !auth.currentUser) return;
    const cvId = id === 'new' ? `cv_${Date.now()}` : id!;
    try {
      await setDoc(doc(db, "cvs", cvId), { ...data, id: cvId, updatedAt: Date.now() });
      Swal.fire({ title: 'Saved!', text: 'Your CV has been saved to cloud.', icon: 'success', confirmButtonColor: '#4f46e5' });
      if (id === 'new') navigate(`/editor/${cvId}`);
    } catch (e) {
      Swal.fire('Error', 'Save failed.', 'error');
    }
  };

  const handleUnlockTemplate = async (templateId: string) => {
    if (!userProfile) return;
    const templateInfo = pricing.find(p => p.id === templateId);
    if (!templateInfo) return;

    const cost = parseInt(templateInfo.price);
    if (userProfile.balance < cost) {
      Swal.fire({
        title: 'Insufficient Balance',
        text: `This template costs ৳${cost}. Your balance: ৳${userProfile.balance}`,
        icon: 'warning',
        confirmButtonText: 'Go to Wallet',
        confirmButtonColor: '#4f46e5'
      }).then(res => { if(res.isConfirmed) navigate('/dashboard'); });
      return;
    }

    const result = await Swal.fire({
      title: 'Unlock Template?',
      text: `Unlock ${templateInfo.name} for ৳${cost}?`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#4f46e5'
    });

    if (result.isConfirmed) {
      try {
        const userRef = doc(db, "users", userProfile.uid);
        const newBalance = userProfile.balance - cost;
        const newUnlocked = [...(userProfile.unlockedTemplates || []), templateId];
        
        await updateDoc(userRef, {
          balance: newBalance,
          unlockedTemplates: newUnlocked
        });
        
        setUserProfile({ ...userProfile, balance: newBalance, unlockedTemplates: newUnlocked });
        setData({ ...data!, templateId });
        Swal.fire('Unlocked!', 'Design access granted.', 'success');
      } catch (e) {
        Swal.fire('Transaction Error', 'Check your connection.', 'error');
      }
    }
  };

  const isTemplateUnlocked = (templateId: string) => {
    const templateInfo = pricing.find(p => p.id === templateId);
    if (templateInfo?.isFree || templateId === 'template01') return true;
    return userProfile?.unlockedTemplates?.includes(templateId);
  };

  const handleTemplateSwitch = (tId: string) => {
    if (isTemplateUnlocked(tId)) {
      setData({ ...data!, templateId: tId });
    } else {
      handleUnlockTemplate(tId);
    }
  };

  const handlePersonalChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setData(prev => prev ? ({ ...prev, personalInfo: { ...prev.personalInfo, [name]: value } }) : null);
  };

  const toggleSectionBreak = (sectionKey: string) => {
    if (!data) return;
    setData({
      ...data,
      breaks: {
        ...(data.breaks || {}),
        [sectionKey]: !(data.breaks?.[sectionKey])
      }
    });
  };

  const PageBreakToggle = ({ sectionKey }: { sectionKey: string }) => {
    if (!data) return null;
    return (
      <div className="flex justify-end mb-4">
        <button 
          onClick={() => toggleSectionBreak(sectionKey)}
          className={`flex items-center space-x-2 px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all border shadow-sm ${
            data.breaks?.[sectionKey] 
              ? 'bg-indigo-600 text-white border-indigo-500 hover:bg-indigo-700' 
              : 'bg-white text-gray-500 border-gray-200 hover:border-indigo-300 hover:text-indigo-600'
          }`}
        >
          <i className={`fas ${data.breaks?.[sectionKey] ? 'fa-file-export' : 'fa-cut'} text-[10px]`}></i>
          <span>{data.breaks?.[sectionKey] ? 'Break Active (Starts on New Page)' : 'Force New Page'}</span>
        </button>
      </div>
    );
  };

  const handleDownloadPDF = () => {
    if (!isTemplateUnlocked(data?.templateId || "")) {
      Swal.fire('Locked', 'Please unlock this template to download PDF.', 'info');
      return;
    }
    window.print();
  };

  if (loading || !data) return (
    <div className="flex flex-col h-screen items-center justify-center bg-gray-50">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mb-4"></div>
      <p className="text-gray-400 font-bold">Mounting Creative Tools...</p>
    </div>
  );

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-64px)] overflow-hidden bg-gray-100 print:bg-white print:h-auto print:overflow-visible">
      {/* Sidebar Editor Panel */}
      <div className="w-full lg:w-2/5 bg-white border-r overflow-y-auto p-5 no-print shadow-xl">
        <div className="flex justify-between items-center mb-6">
           <h2 className="text-2xl font-black text-gray-900">CV Builder</h2>
           <div className="flex items-center space-x-4">
              <button 
                onClick={() => setIsPageSetupOpen(true)} 
                className="bg-white border border-gray-200 text-gray-700 px-4 py-2.5 rounded-2xl text-xs font-bold shadow-sm hover:bg-gray-50 transition flex items-center space-x-2"
              >
                <Settings2 size={14} className="text-gray-400" />
                <span>Page Setup</span>
              </button>
              <div className="text-[10px] font-black bg-indigo-50 text-indigo-600 px-4 py-2 rounded-xl uppercase tracking-widest border border-indigo-100">৳ {userProfile?.balance || 0}</div>
              <button onClick={handleSave} className="bg-indigo-600 text-white px-6 py-2.5 rounded-2xl text-xs font-bold shadow-2xl shadow-indigo-100 hover:bg-indigo-700 transition">Save Project</button>
           </div>
        </div>

         <div className="flex overflow-x-auto space-x-1 bg-gray-50 p-1 rounded-xl mb-6 no-scrollbar">
            {['info', 'personal', 'edu', 'exp', 'training', 'skills', 'final'].map(tab => (
               <button 
                 key={tab} 
                 onClick={() => setActiveTab(tab as any)}
                 className={`px-3.5 py-2 text-[9px] font-black uppercase tracking-widest rounded-lg transition-all shrink-0 ${activeTab === tab ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-gray-400 hover:text-indigo-600 hover:bg-white'}`}
               >
                {tab}
              </button>
           ))}
        </div>

        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
          {activeTab === 'info' && (
             <div className="space-y-8">
                <div>
                   <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Choose Template Style</label>
                   <div className="grid grid-cols-2 gap-4">
                      {[
                        { id: 'template01', name: 'Traditional' },
                        { id: 'modern', name: 'Modern Pro' },
                        { id: 'minimal', name: 'Minimalist' }
                      ].map(t => {
                        const unlocked = isTemplateUnlocked(t.id);
                        const active = data.templateId === t.id;
                        const priceInfo = pricing.find(p => p.id === t.id);
                        const isFree = priceInfo?.isFree || t.id === 'template01';
                        const cost = isFree ? 'FREE' : `৳${priceInfo?.price || '???'}`;

                        return (
                          <button 
                            key={t.id} 
                            onClick={() => handleTemplateSwitch(t.id)}
                            className={`relative p-5 border-2 rounded-3xl text-left transition-all group ${active ? 'border-indigo-600 bg-indigo-50' : 'border-gray-50 hover:border-indigo-200 bg-gray-50/30'}`}
                          >
                            <div className={`font-bold text-sm ${active ? 'text-indigo-900' : 'text-gray-700'}`}>{t.name}</div>
                            <div className="text-[9px] font-black text-indigo-400 mt-2 uppercase tracking-widest">{cost}</div>
                            {!unlocked && <div className="absolute top-4 right-4 text-xs grayscale group-hover:grayscale-0 transition">🔒</div>}
                            {active && <div className="absolute top-4 right-4 text-indigo-600 scale-125">✓</div>}
                          </button>
                        );
                      })}
                   </div>
                </div>

                <div>
                   <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Profile Photo</label>
                   <div className="flex items-center space-x-6 bg-gray-50 p-6 rounded-3xl border border-gray-100">
                      <div className="w-24 h-24 rounded-2xl bg-white border-2 border-dashed border-gray-200 flex items-center justify-center overflow-hidden shrink-0">
                         {data.photoUrl ? (
                            <img src={data.photoUrl} alt="Preview" className="w-full h-full object-cover" />
                         ) : (
                            <span className="text-[10px] font-bold text-gray-300">NO PHOTO</span>
                         )}
                      </div>
                      <div className="flex-grow space-y-3">
                         <input 
                            type="file" 
                            accept="image/*" 
                            onChange={(e) => {
                               const file = e.target.files?.[0];
                               if (file) {
                                  const reader = new FileReader();
                                  reader.onloadend = () => {
                                     setData({ ...data, photoUrl: reader.result as string });
                                  };
                                  reader.readAsDataURL(file);
                               }
                            }}
                            className="hidden" 
                            id="photo-upload" 
                         />
                         <label htmlFor="photo-upload" className="inline-block bg-white border border-gray-200 px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition cursor-pointer">
                            Upload File
                         </label>
                         <p className="text-[9px] text-gray-400 font-medium">Recommended: Professional headshot, square format.</p>
                      </div>
                   </div>
                </div>

                <div>
                   <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Project Title</label>
                   <input value={data.title || ''} onChange={e => setData({...data, title: e.target.value})} className="w-full bg-gray-50 border-none px-4 py-3 rounded-xl font-bold text-gray-800 outline-none focus:ring-4 ring-indigo-50 transition" placeholder="e.g. Professional CV 2024" />
                </div>
                <div>
                   <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Your Full Name</label>
                   <input name="fullName" value={data.personalInfo.fullName || ''} onChange={handlePersonalChange} className="w-full bg-gray-50 border-none px-4 py-3 rounded-xl font-bold text-gray-800 outline-none focus:ring-4 ring-indigo-50 transition" />
                </div>
                <div>
                   <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Phone Number</label>
                   <input name="phone" value={data.personalInfo.phone || ''} onChange={handlePersonalChange} className="w-full bg-gray-50 border-none px-4 py-3 rounded-xl font-bold text-gray-800 outline-none focus:ring-4 ring-indigo-50 transition" />
                </div>
                <div>
                   <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Email Address</label>
                   <input name="email" value={data.personalInfo.email || ''} onChange={handlePersonalChange} className="w-full bg-gray-50 border-none px-4 py-3 rounded-xl font-bold text-gray-800 outline-none focus:ring-4 ring-indigo-50 transition" />
                </div>
                <div>
                   <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Address</label>
                   <input name="address" value={data.personalInfo.address || ''} onChange={handlePersonalChange} className="w-full bg-gray-50 border-none px-4 py-3 rounded-xl font-bold text-gray-800 outline-none focus:ring-4 ring-indigo-50 transition" />
                </div>
                <div>
                   <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Professional Objective</label>
                   <textarea name="summary" value={data.personalInfo.summary || ''} onChange={handlePersonalChange} className="w-full h-48 bg-gray-50 border-none px-5 py-4 rounded-3xl font-medium text-gray-600 leading-relaxed outline-none focus:ring-4 ring-indigo-50 transition resize-none" />
                </div>
             </div>
          )}

          {activeTab === 'personal' && (
             <div className="space-y-6">
                <PageBreakToggle sectionKey="personal-details" />
                <div className="grid grid-cols-2 gap-6">
                   <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Father's Name</label>
                      <input 
                        value={data.detailedPersonal.fatherName || ''} 
                        onChange={e => setData({...data, detailedPersonal: {...data.detailedPersonal, fatherName: e.target.value}})}
                        className="w-full bg-gray-50 border-none px-4 py-3 rounded-xl font-bold text-gray-800 outline-none focus:ring-2 ring-indigo-100 transition" 
                      />
                   </div>
                   <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Mother's Name</label>
                      <input 
                        value={data.detailedPersonal.motherName || ''} 
                        onChange={e => setData({...data, detailedPersonal: {...data.detailedPersonal, motherName: e.target.value}})}
                        className="w-full bg-gray-50 border-none px-4 py-3 rounded-xl font-bold text-gray-800 outline-none focus:ring-2 ring-indigo-100 transition" 
                      />
                   </div>
                   <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Date of Birth</label>
                      <input 
                        type="date"
                        value={data.detailedPersonal.dob || ''} 
                        onChange={e => setData({...data, detailedPersonal: {...data.detailedPersonal, dob: e.target.value}})}
                        className="w-full bg-gray-50 border-none px-4 py-3 rounded-xl font-bold text-gray-800 outline-none focus:ring-2 ring-indigo-100 transition" 
                      />
                   </div>
                   <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Gender</label>
                      <select 
                        value={data.detailedPersonal.gender || ''} 
                        onChange={e => setData({...data, detailedPersonal: {...data.detailedPersonal, gender: e.target.value}})}
                        className="w-full bg-gray-50 border-none px-4 py-3 rounded-xl font-bold text-gray-800 outline-none focus:ring-2 ring-indigo-100 transition"
                      >
                         <option value="">Select Gender</option>
                         <option value="Male">Male</option>
                         <option value="Female">Female</option>
                         <option value="Other">Other</option>
                      </select>
                   </div>
                   <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Blood Group</label>
                      <select 
                        value={data.detailedPersonal.bloodGroup || ''} 
                        onChange={e => setData({...data, detailedPersonal: {...data.detailedPersonal, bloodGroup: e.target.value}})}
                        className="w-full bg-gray-50 border-none px-4 py-3 rounded-xl font-bold text-gray-800 outline-none focus:ring-2 ring-indigo-100 transition"
                      >
                         <option value="">Select</option>
                         {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(g => (
                            <option key={g} value={g}>{g}</option>
                         ))}
                      </select>
                   </div>
                   <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Nationality</label>
                      <input 
                        value={data.detailedPersonal.nationality || ''} 
                        onChange={e => setData({...data, detailedPersonal: {...data.detailedPersonal, nationality: e.target.value}})}
                        className="w-full bg-gray-50 border-none px-4 py-3 rounded-xl font-bold text-gray-800 outline-none focus:ring-2 ring-indigo-100 transition" 
                      />
                   </div>
                   <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">NID Number</label>
                      <input 
                        value={data.detailedPersonal.nid || ''} 
                        onChange={e => setData({...data, detailedPersonal: {...data.detailedPersonal, nid: e.target.value}})}
                        className="w-full bg-gray-50 border-none px-4 py-3 rounded-xl font-bold text-gray-800 outline-none focus:ring-2 ring-indigo-100 transition" 
                      />
                   </div>
                   <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Birth Registration</label>
                      <input 
                        value={data.detailedPersonal.birthRegistration || ''} 
                        onChange={e => setData({...data, detailedPersonal: {...data.detailedPersonal, birthRegistration: e.target.value}})}
                        className="w-full bg-gray-50 border-none px-4 py-3 rounded-xl font-bold text-gray-800 outline-none focus:ring-2 ring-indigo-100 transition" 
                      />
                   </div>
                   <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Religion</label>
                      <select 
                        value={data.detailedPersonal.religion || ''} 
                        onChange={e => setData({...data, detailedPersonal: {...data.detailedPersonal, religion: e.target.value}})}
                        className="w-full bg-gray-50 border-none px-4 py-3 rounded-xl font-bold text-gray-800 outline-none focus:ring-2 ring-indigo-100 transition"
                      >
                         {["Islam", "Hinduism", "Buddhism", "Christianity", "Others"].map(r => (
                            <option key={r} value={r}>{r}</option>
                         ))}
                      </select>
                   </div>
                   <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Marital Status</label>
                      <select 
                        value={data.detailedPersonal.maritalStatus || ''} 
                        onChange={e => setData({...data, detailedPersonal: {...data.detailedPersonal, maritalStatus: e.target.value}})}
                        className="w-full bg-gray-50 border-none px-4 py-3 rounded-xl font-bold text-gray-800 outline-none focus:ring-2 ring-indigo-100 transition"
                      >
                         <option value="Unmarried">Unmarried</option>
                         <option value="Married">Married</option>
                      </select>
                   </div>
                </div>
                <div>
                   <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Present Address</label>
                   <textarea 
                     value={data.detailedPersonal.presentAddress || ''} 
                     onChange={e => setData({...data, detailedPersonal: {...data.detailedPersonal, presentAddress: e.target.value}})}
                     className="w-full h-24 bg-gray-50 border-none px-4 py-3 rounded-2xl font-medium text-gray-600 outline-none focus:ring-2 ring-indigo-100 transition resize-none" 
                   />
                </div>
                <div>
                   <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Permanent Address</label>
                   <textarea 
                     value={data.detailedPersonal.permanentAddress || ''} 
                     onChange={e => setData({...data, detailedPersonal: {...data.detailedPersonal, permanentAddress: e.target.value}})}
                     className="w-full h-24 bg-gray-50 border-none px-4 py-3 rounded-2xl font-medium text-gray-600 outline-none focus:ring-2 ring-indigo-100 transition resize-none" 
                   />
                </div>
             </div>
          )}

          {activeTab === 'edu' && (
             <div className="space-y-8">
                <div className="flex items-center justify-between">
                   <button 
                     onClick={() => setData({...data, education: [...data.education, { school: '', schoolPlace: '', degree: '', result: '', year: '', duration: '' }] as any})}
                     className="flex-grow mr-4 bg-indigo-50 text-indigo-600 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest border border-indigo-100 hover:bg-indigo-600 hover:text-white transition"
                   >
                     + Add Education Level
                   </button>
                   <div className="shrink-0">
                      <PageBreakToggle sectionKey="education" />
                   </div>
                </div>
                <div className="space-y-6">
                   {data.education.map((edu, i) => (
                      <div key={i} className="bg-gray-50 p-5 rounded-2xl border border-gray-100 space-y-4">
                         <div className="flex justify-between items-center">
                            <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Education #{i+1}</span>
                            <button onClick={() => setData({...data, education: data.education.filter((_, idx) => idx !== i)})} className="text-rose-500 font-bold text-xs">Remove</button>
                         </div>
                         <input placeholder="Degree (e.g. B.Sc in CSE)" value={edu.degree || ''} onChange={e => {
                            const newEdu = [...data.education];
                            newEdu[i].degree = e.target.value;
                            setData({...data, education: newEdu});
                         }} className="w-full bg-white border-none px-4 py-3 rounded-xl font-bold text-gray-800 shadow-sm outline-none" />
                         <div className="grid grid-cols-2 gap-4">
                            <input placeholder="Institute" value={edu.school || ''} onChange={e => {
                               const newEdu = [...data.education];
                               newEdu[i].school = e.target.value;
                               setData({...data, education: newEdu});
                            }} className="w-full bg-white border-none px-4 py-3 rounded-xl font-bold text-gray-800 shadow-sm outline-none" />
                            <input placeholder="University/Board" value={edu.university || ''} onChange={e => {
                               const newEdu = [...data.education];
                               (newEdu[i] as any).university = e.target.value;
                               setData({...data, education: newEdu});
                            }} className="w-full bg-white border-none px-4 py-3 rounded-xl font-bold text-gray-800 shadow-sm outline-none" />
                         </div>
                         <div className="grid grid-cols-3 gap-4">
                            <input placeholder="Result" value={edu.result || ''} onChange={e => {
                               const newEdu = [...data.education];
                               newEdu[i].result = e.target.value;
                               setData({...data, education: newEdu});
                            }} className="w-full bg-white border-none px-4 py-3 rounded-xl font-bold text-gray-800 shadow-sm outline-none" />
                            <input placeholder="Year" value={edu.year || ''} onChange={e => {
                               const newEdu = [...data.education];
                               newEdu[i].year = e.target.value;
                               setData({...data, education: newEdu});
                            }} className="w-full bg-white border-none px-4 py-3 rounded-xl font-bold text-gray-800 shadow-sm outline-none" />
                            <div className="relative">
                               <label className="absolute -top-3 left-2 text-[8px] font-black text-indigo-400 capitalize bg-gray-50/90 px-1 rounded-sm z-10">Duration</label>
                               <input placeholder="Duration" value={edu.duration || ''} onChange={e => {
                                  const newEdu = [...data.education];
                                  newEdu[i].duration = e.target.value;
                                  setData({...data, education: newEdu});
                               }} className="w-full bg-white border-none px-4 py-3 rounded-xl font-bold text-gray-800 shadow-sm outline-none" />
                            </div>
                         </div>
                         <div className="grid grid-cols-2 gap-4">
                            <input placeholder="Subject" value={edu.subject || ''} onChange={e => {
                               const newEdu = [...data.education];
                               (newEdu[i] as any).subject = e.target.value;
                               setData({...data, education: newEdu});
                            }} className="w-full bg-white border-none px-4 py-3 rounded-xl font-bold text-gray-800 shadow-sm outline-none" />
                            <input placeholder="Group" value={edu.group || ''} onChange={e => {
                               const newEdu = [...data.education];
                               (newEdu[i] as any).group = e.target.value;
                               setData({...data, education: newEdu});
                            }} className="w-full bg-white border-none px-4 py-3 rounded-xl font-bold text-gray-800 shadow-sm outline-none" />
                         </div>
                      </div>
                   ))}
                </div>
             </div>
          )}

          {activeTab === 'exp' && (
             <div className="space-y-8">
                <div className="flex items-center justify-between">
                   <button 
                     onClick={() => setData({...data, experience: [...data.experience, { company: '', position: '', duration: '', description: '' }]})}
                     className="flex-grow mr-4 bg-indigo-50 text-indigo-600 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest border border-indigo-100 hover:bg-indigo-600 hover:text-white transition"
                   >
                     + Add Work Experience
                   </button>
                   <div className="shrink-0">
                      <PageBreakToggle sectionKey="experience" />
                   </div>
                </div>
                <div className="space-y-6">
                   {data.experience.map((exp, i) => (
                      <div key={i} className="bg-gray-50 p-5 rounded-2xl border border-gray-100 space-y-4">
                         <div className="flex justify-between items-center">
                            <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Experience #{i+1}</span>
                            <button onClick={() => setData({...data, experience: data.experience.filter((_, idx) => idx !== i)})} className="text-rose-500 font-bold text-xs">Remove</button>
                         </div>
                         <input placeholder="Position" value={exp.position || ''} onChange={e => {
                            const newExp = [...data.experience];
                            newExp[i].position = e.target.value;
                            setData({...data, experience: newExp});
                         }} className="w-full bg-white border-none px-4 py-3 rounded-xl font-bold text-gray-800 shadow-sm outline-none" />
                         <div className="grid grid-cols-2 gap-4">
                            <input placeholder="Company" value={exp.company || ''} onChange={e => {
                               const newExp = [...data.experience];
                               newExp[i].company = e.target.value;
                               setData({...data, experience: newExp});
                            }} className="w-full bg-white border-none px-4 py-3 rounded-xl font-bold text-gray-800 shadow-sm outline-none" />
                            <input placeholder="Duration (e.g. Jan 2020 - Present)" value={exp.duration || ''} onChange={e => {
                               const newExp = [...data.experience];
                               newExp[i].duration = e.target.value;
                               setData({...data, experience: newExp});
                            }} className="w-full bg-white border-none px-4 py-3 rounded-xl font-bold text-gray-800 shadow-sm outline-none" />
                         </div>
                         <textarea placeholder="Description of your roles and responsibilities..." value={exp.description || ''} onChange={e => {
                            const newExp = [...data.experience];
                            newExp[i].description = e.target.value;
                            setData({...data, experience: newExp});
                         }} className="w-full h-32 bg-white border-none px-4 py-3 rounded-2xl font-medium text-gray-600 shadow-sm outline-none resize-none" />
                      </div>
                   ))}
                </div>
             </div>
          )}

          {activeTab === 'training' && (
             <div className="space-y-8">
                <div className="flex items-center justify-between">
                   <button 
                     onClick={() => setData({...data, training: [...(data.training || []), { courseName: '', institutionName: '', grade: '', duration: '' }]})}
                     className="flex-grow mr-4 bg-indigo-50 text-indigo-600 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest border border-indigo-100 hover:bg-indigo-600 hover:text-white transition"
                   >
                     + Add Professional Training
                   </button>
                   <div className="shrink-0">
                      <PageBreakToggle sectionKey="training" />
                   </div>
                </div>
                <div className="space-y-6">
                   {(data.training || []).map((tr, i) => (
                      <div key={i} className="bg-gray-50 p-5 rounded-2xl border border-gray-100 space-y-4">
                         <div className="flex justify-between items-center">
                            <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Training #{i+1}</span>
                            <button onClick={() => setData({...data, training: data.training.filter((_, idx) => idx !== i)})} className="text-rose-500 font-bold text-xs">Remove</button>
                         </div>
                         <input placeholder="Course Name" value={tr.courseName || ''} onChange={e => {
                            const newTr = [...data.training];
                            newTr[i].courseName = e.target.value;
                            setData({...data, training: newTr});
                         }} className="w-full bg-white border-none px-4 py-3 rounded-xl font-bold text-gray-800 shadow-sm outline-none" />
                         <input placeholder="Institution Name" value={tr.institutionName || ''} onChange={e => {
                            const newTr = [...data.training];
                            newTr[i].institutionName = e.target.value;
                            setData({...data, training: newTr});
                         }} className="w-full bg-white border-none px-4 py-3 rounded-xl font-bold text-gray-800 shadow-sm outline-none" />
                         <div className="grid grid-cols-2 gap-4">
                            <input placeholder="Grade" value={tr.grade || ''} onChange={e => {
                               const newTr = [...data.training];
                               newTr[i].grade = e.target.value;
                               setData({...data, training: newTr});
                            }} className="w-full bg-white border-none px-4 py-3 rounded-xl font-bold text-gray-800 shadow-sm outline-none" />
                            <div className="relative">
                               <label className="absolute -top-3 left-2 text-[8px] font-black text-indigo-400 capitalize bg-gray-50/90 px-1 rounded-sm z-10">Duration</label>
                               <input placeholder="Duration" value={tr.duration || ''} onChange={e => {
                                  const newTr = [...data.training];
                                  newTr[i].duration = e.target.value;
                                  setData({...data, training: newTr});
                               }} className="w-full bg-white border-none px-4 py-3 rounded-xl font-bold text-gray-800 shadow-sm outline-none" />
                            </div>
                         </div>
                      </div>
                   ))}
                </div>
             </div>
          )}

          {activeTab === 'skills' && (
             <div className="space-y-10">
                <PageBreakToggle sectionKey="skills" />
                <div>
                   <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Computer Skills (One per line)</label>
                   <textarea 
                     value={(data.computerSkills || []).join('\n')} 
                     onChange={e => setData({...data, computerSkills: e.target.value.split('\n')})}
                     className="w-full h-48 bg-gray-50 border-none px-5 py-4 rounded-3xl font-bold text-gray-700 outline-none focus:ring-4 ring-indigo-50 transition" 
                     placeholder="MS Word&#10;MS Excel&#10;Internet Browsing"
                   />
                </div>
                <div>
                   <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">General Skills (Comma separated)</label>
                   <textarea 
                     value={(data.skills || []).join(', ')} 
                     onChange={e => setData({...data, skills: e.target.value.split(',').map(s => s.trim())})}
                     className="w-full h-32 bg-gray-50 border-none px-5 py-4 rounded-3xl font-bold text-gray-700 outline-none focus:ring-4 ring-indigo-50 transition" 
                     placeholder="Leadership, Communication, Management"
                   />
                </div>
                <div>
                   <PageBreakToggle sectionKey="languages" />
                   <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Languages (One per line)</label>
                   <textarea 
                     value={(data.languages || []).join('\n')} 
                     onChange={e => setData({...data, languages: e.target.value.split('\n')})}
                     className="w-full h-32 bg-gray-50 border-none px-5 py-4 rounded-3xl font-bold text-gray-700 outline-none focus:ring-4 ring-indigo-50 transition" 
                   />
                </div>
                <div>
                   <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Interests & Hobbies (Comma separated)</label>
                   <textarea 
                     value={(data.interests || []).join(', ')} 
                     onChange={e => setData({...data, interests: e.target.value.split(',').map(s => s.trim())})}
                     className="w-full h-32 bg-gray-50 border-none px-5 py-4 rounded-3xl font-bold text-gray-700 outline-none focus:ring-4 ring-indigo-50 transition" 
                     placeholder="Reading, Traveling, Gaming"
                   />
                </div>
                <div>
                   <PageBreakToggle sectionKey="extraCurricular" />
                   <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Extra Curricular Activities (One per line)</label>
                   <textarea 
                     value={(data.extraCurricular || []).join('\n')} 
                     onChange={e => setData({...data, extraCurricular: e.target.value.split('\n')})}
                     className="w-full h-32 bg-gray-50 border-none px-5 py-4 rounded-3xl font-bold text-gray-700 outline-none focus:ring-4 ring-indigo-50 transition" 
                     placeholder="Volunteering at Hospital&#10;School Debating Club Member"
                   />
                </div>
                <div>
                   <PageBreakToggle sectionKey="projects" />
                   <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Key Projects</label>
                   <button 
                     onClick={() => setData({...data, projects: [...(data.projects || []), { name: '', link: '', description: '' }]})}
                     className="w-full bg-indigo-50 text-indigo-600 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest border border-indigo-100 hover:bg-indigo-600 hover:text-white transition mb-4"
                   >
                     + Add Project
                   </button>
                   <div className="space-y-4">
                      {(data.projects || []).map((p, i) => (
                         <div key={i} className="bg-gray-50 p-5 rounded-2xl border border-gray-100 space-y-3">
                            <div className="flex justify-between">
                               <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Project #{i+1}</span>
                               <button onClick={() => setData({...data, projects: data.projects.filter((_, idx) => idx !== i)})} className="text-rose-500 font-bold text-xs">Remove</button>
                            </div>
                            <input placeholder="Project Name" value={p.name || ''} onChange={e => {
                               const newProjects = [...data.projects];
                               newProjects[i].name = e.target.value;
                               setData({...data, projects: newProjects});
                            }} className="w-full bg-white border-none px-4 py-2 rounded-xl font-bold text-gray-800 shadow-sm outline-none" />
                            <input placeholder="Project Link" value={p.link || ''} onChange={e => {
                               const newProjects = [...data.projects];
                               newProjects[i].link = e.target.value;
                               setData({...data, projects: newProjects});
                            }} className="w-full bg-white border-none px-4 py-2 rounded-xl font-bold text-gray-800 shadow-sm outline-none text-xs" />
                            <textarea placeholder="Brief description..." value={p.description || ''} onChange={e => {
                               const newProjects = [...data.projects];
                               newProjects[i].description = e.target.value;
                               setData({...data, projects: newProjects});
                            }} className="w-full h-24 bg-white border-none px-4 py-2 rounded-2xl font-medium text-gray-600 shadow-sm outline-none resize-none text-sm" />
                         </div>
                      ))}
                   </div>
                </div>
             </div>
          )}

          {activeTab === 'final' && (
             <div className="space-y-8">
                <div>
                   <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Declaration Text</label>
                   <textarea 
                     value={data.declaration || ''} 
                     onChange={e => setData({...data, declaration: e.target.value})}
                     className="w-full h-48 bg-gray-50 border-none px-5 py-4 rounded-3xl font-medium text-gray-600 leading-relaxed outline-none focus:ring-4 ring-indigo-50 transition resize-none" 
                   />
                </div>
                <div className="p-8 bg-indigo-600 rounded-[40px] text-white flex flex-col items-center justify-center text-center shadow-2xl shadow-indigo-100">
                   <button onClick={handleDownloadPDF} className="w-full bg-white text-indigo-600 py-5 rounded-3xl font-black text-sm hover:bg-indigo-50 transition shadow-xl flex items-center justify-center space-x-3 mb-4">
                      <span>Export as PDF / Print</span>
                   </button>
                   <p className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-200/80">Layout automatically optimized for page setup</p>
                </div>
             </div>
          )}
        </div>

        <div className="mt-12 pt-8 border-t flex space-x-4">
           <button onClick={handleDownloadPDF} className="flex-1 bg-emerald-600 text-white py-5 rounded-3xl font-black text-lg shadow-2xl shadow-emerald-100 hover:bg-emerald-700 hover:-translate-y-1 active:translate-y-0 transition-all">
              Export high-res PDF
           </button>
        </div>
      </div>

      {/* Real-time Preview Engine */}
      <div id="cv-print-area" className="flex-1 bg-gray-200 overflow-y-auto flex justify-center p-12 print:p-0 print:bg-white print:overflow-visible no-scrollbar">
        <div className="shadow-2xl print:shadow-none bg-white relative rounded-sm self-start">
          {!isTemplateUnlocked(data.templateId) && (
            <div className="absolute inset-0 z-50 bg-white/90 backdrop-blur-md flex flex-col items-center justify-center p-12 text-center no-print animate-in fade-in duration-700">
               <div className="w-24 h-24 bg-amber-50 rounded-[40px] flex items-center justify-center text-5xl mb-8 shadow-xl shadow-amber-50">🔒</div>
               <h3 className="text-3xl font-black text-gray-900 mb-4">Premium Template Locked</h3>
               <p className="text-gray-500 mb-10 max-w-sm font-medium leading-relaxed text-lg">You need to subscribe to this professional design to see the full document and export it.</p>
               <button onClick={() => handleUnlockTemplate(data.templateId)} className="bg-indigo-600 text-white px-12 py-5 rounded-3xl font-black text-xl shadow-2xl shadow-indigo-200 hover:bg-indigo-700 transform hover:scale-105 transition-all">
                  Unlock for ৳{pricing.find(p => p.id === data.templateId)?.price || '500'}
               </button>
            </div>
          )}
          <CVRenderer data={data} />
        </div>
      </div>

      <style>{`
        @media print {
          @page { size: A4; margin: 0; }
          .no-print { display: none !important; }
          #root, main, .flex-col, .lg\\:flex-row { display: block !important; overflow: visible !important; width: 100% !important; height: auto !important; }
          #cv-print-area { padding: 0 !important; width: 210mm !important; margin: 0 auto !important; }
        }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
       <PageSetupModal 
          isOpen={isPageSetupOpen} 
          onClose={() => setIsPageSetupOpen(false)} 
          onSave={(settings) => setData({...data, pageSetup: settings})}
          initialSettings={data.pageSetup}
       />
    </div>
  );
};

export default Editor;
