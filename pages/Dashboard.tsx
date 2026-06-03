
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { db, auth } from '../firebase';
import { collection, query, where, getDocs, deleteDoc, doc, getDoc, addDoc, updateDoc } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';
import { CVData, UserProfile, PaymentRequest } from '../types';
import Swal from 'sweetalert2';
import { 
  FileText, 
  CreditCard, 
  History, 
  LayoutGrid, 
  Plus, 
  Wallet, 
  User, 
  LogOut, 
  Bell,
  ChevronRight,
  Target
} from 'lucide-react';
import { cn } from '../lib/utils';

import DashCVs from './DashCVs';
import DashRequest from './DashRequest';
import DashHistory from './DashHistory';
import DashSubscriptions from './DashSubscriptions';

type DashboardMenu = 'cvs' | 'request' | 'history' | 'subscriptions';

const Dashboard: React.FC = () => {
  const [activeMenu, setActiveMenu] = useState<DashboardMenu>('cvs');
  const [cvs, setCvs] = useState<CVData[]>([]);
  const [userData, setUserData] = useState<UserProfile | null>(null);
  const [payments, setPayments] = useState<PaymentRequest[]>([]);
  const [pricing, setPricing] = useState<any[]>([]);
  const [siteSettings, setSiteSettings] = useState<any>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  
  const [payMethod, setPayMethod] = useState<'Bkash' | 'Nagad' | 'Rocket'>('Bkash');
  const [payAmount, setPayAmount] = useState('500');
  const [payTrxId, setPayTrxId] = useState('');
  
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (!user) {
        navigate('/login');
      } else {
        fetchDashboardData(user.uid);
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const fetchDashboardData = async (uid: string) => {
    try {
      setLoading(true);
      const [uSnap, nSnap, pSnap, sSnap] = await Promise.all([
        getDoc(doc(db, "users", uid)),
        getDoc(doc(db, "settings", "notice")),
        getDoc(doc(db, "settings", "templatePricing")),
        getDoc(doc(db, "settings", "siteConfig"))
      ]);

      if (uSnap.exists()) setUserData(uSnap.data() as UserProfile);
      if (nSnap.exists()) setNotice(nSnap.data().text);
      if (pSnap.exists()) setPricing(pSnap.data().prices || []);
      if (sSnap.exists()) setSiteSettings(sSnap.data());

      const qCvs = query(collection(db, "cvs"), where("userId", "==", uid));
      const cvSnap = await getDocs(qCvs);
      const cvsData = cvSnap.docs.map(d => ({ id: d.id, ...d.data() } as CVData));
      setCvs(cvsData.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)));

      const qPay = query(collection(db, "payment_requests"), where("userId", "==", uid));
      const paySnap = await getDocs(qPay);
      const paymentsData = paySnap.docs.map(d => ({ id: d.id, ...d.data() } as PaymentRequest));
      setPayments(paymentsData.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)));

    } catch (err: any) {
      console.error("Dashboard fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await auth.signOut();
    navigate('/login');
  };

  const handleUnlockTemplate = async (templateId: string, templateName: string, costStr: string) => {
    if (!userData) return;
    const cost = parseInt(costStr);
    if (userData.balance < cost) {
      Swal.fire({
        title: 'Insufficient Balance',
        text: `You need ৳${cost} to unlock ${templateName}.`,
        icon: 'warning',
        confirmButtonText: 'Top up now',
        confirmButtonColor: '#4f46e5'
      }).then((res) => { if(res.isConfirmed) setActiveMenu('request'); });
      return;
    }

    const result = await Swal.fire({
      title: `Unlock ${templateName}?`,
      text: `৳${cost} will be deducted from your wallet.`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#4f46e5',
      confirmButtonText: 'Unlock Design'
    });

    if (result.isConfirmed) {
      try {
        setLoading(true);
        const userRef = doc(db, "users", userData.uid);
        const newBalance = userData.balance - cost;
        const newUnlocked = [...(userData.unlockedTemplates || []), templateId];
        await updateDoc(userRef, { balance: newBalance, unlockedTemplates: newUnlocked });
        setUserData({ ...userData, balance: newBalance, unlockedTemplates: newUnlocked });
        Swal.fire('Unlocked!', `${templateName} is now yours forever.`, 'success');
      } catch (e) {
        Swal.fire('Error', 'Transaction failed.', 'error');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleDeleteCV = async (id: string) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Yes, delete it!'
    });
    if (result.isConfirmed) {
      try {
        await deleteDoc(doc(db, "cvs", id));
        setCvs(prev => prev.filter(cv => cv.id !== id));
        Swal.fire('Deleted!', 'Your CV has been removed.', 'success');
      } catch (e) {
        Swal.fire('Error', 'Could not delete CV.', 'error');
      }
    }
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!payTrxId || !payAmount) return;
    try {
      setLoading(true);
      await addDoc(collection(db, "payment_requests"), {
        userId: auth.currentUser?.uid,
        userEmail: auth.currentUser?.email,
        amount: parseInt(payAmount),
        method: payMethod,
        transactionId: payTrxId,
        status: 'pending',
        createdAt: Date.now()
      });
      Swal.fire('Success!', 'Payment request submitted.', 'success');
      setPayTrxId('');
      setActiveMenu('history');
      if (auth.currentUser) fetchDashboardData(auth.currentUser.uid);
    } catch (e) {
      Swal.fire('Error', 'Submission failed.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const renderContent = () => {
    switch (activeMenu) {
      case 'cvs': return <DashCVs cvs={cvs} handleDeleteCV={handleDeleteCV} />;
      case 'request': return <DashRequest payMethod={payMethod} setPayMethod={setPayMethod} payAmount={payAmount} setPayAmount={setPayAmount} payTrxId={payTrxId} setPayTrxId={setPayTrxId} siteSettings={siteSettings} loading={loading} handlePaymentSubmit={handlePaymentSubmit} />;
      case 'history': return <DashHistory payments={payments} />;
      case 'subscriptions': return <DashSubscriptions pricing={pricing} userData={userData} handleUnlockTemplate={handleUnlockTemplate} />;
      default: return null;
    }
  };

  if (loading && !userData) return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50">
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-slate-400 font-medium text-sm animate-pulse tracking-wide">Initializing workspace...</p>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shrink-0 z-30 shadow-sm">
        <div className="px-6 py-8 flex flex-col h-full">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2.5 mb-8 group no-underline">
            <div className="w-9 h-9 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-indigo-100 group-hover:rotate-3 transition-transform">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 tracking-tight leading-none">ElevateCV</h1>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Control Panel</span>
            </div>
          </Link>

          {/* Wallet Card */}
          <div className="bg-slate-900 rounded-xl p-4 text-white mb-8 relative overflow-hidden ring-4 ring-slate-900/5">
            <div className="absolute top-0 right-0 p-3 opacity-10">
              <Wallet className="w-10 h-10" />
            </div>
            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-0.5">Available Funds</p>
            <div className="flex items-baseline space-x-1 mb-3">
              <span className="text-xl font-bold tracking-tight">৳ {userData?.balance || 0}</span>
            </div>
            <button 
              onClick={() => setActiveMenu('request')} 
              className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all shadow-lg shadow-indigo-900/20 active:scale-95"
            >
              Add Money
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 overflow-y-auto no-scrollbar">
            {[
              { id: 'cvs', label: 'My Documents', icon: FileText },
              { id: 'subscriptions', label: 'Templates', icon: LayoutGrid },
              { id: 'request', label: 'Top Up', icon: Wallet },
              { id: 'history', label: 'History', icon: History },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveMenu(item.id as DashboardMenu)}
                className={cn(
                  "w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold transition-all group",
                  activeMenu === item.id 
                    ? "bg-indigo-50 text-indigo-700 shadow-sm shadow-indigo-100" 
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                <div className="flex items-center space-x-3">
                  <item.icon className={cn("w-4.5 h-4.5", activeMenu === item.id ? "text-indigo-600" : "text-slate-400 group-hover:text-slate-600")} />
                  <span className="tracking-tight text-xs">{item.label}</span>
                </div>
                {activeMenu === item.id && <ChevronRight className="w-3.5 h-3.5 opacity-50" />}
              </button>
            ))}
          </nav>

          {/* User Section */}
          <div className="mt-auto border-t border-slate-100 pt-5">
            <div className="flex items-center space-x-3 mb-3 px-1">
              <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 border border-slate-200">
                <User className="w-4 h-4" />
              </div>
              <div className="overflow-hidden">
                <p className="text-[11px] font-bold text-slate-900 truncate">
                  {userData?.displayName || 'Active User'}
                </p>
                <p className="text-[9px] font-medium text-slate-400 truncate uppercase">
                  {userData?.email?.split('@')[0]}
                </p>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="w-full flex items-center space-x-2 px-3 py-2.5 rounded-lg text-[11px] font-bold text-rose-600 hover:bg-rose-50 transition-all border border-transparent hover:border-rose-100 uppercase tracking-wider"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0 z-20">
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              {activeMenu === 'cvs' && 'Documents'}
              {activeMenu === 'request' && 'Top Up'}
              {activeMenu === 'history' && 'History'}
              {activeMenu === 'subscriptions' && 'Templates'}
            </h2>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden lg:flex items-center space-x-2 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-[9px] font-bold text-emerald-700 uppercase tracking-wider">Secure Node</span>
            </div>
            
            <button className="relative p-1.5 text-slate-400 hover:text-slate-600 transition-colors">
              <Bell className="w-4.5 h-4.5" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>

            <Link 
              to="/editor/new" 
              className="flex items-center space-x-2 bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-bold text-xs hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all active:scale-95"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Create New</span>
            </Link>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 bg-slate-50/50">
          {notice && activeMenu === 'cvs' && (
            <div className="mb-6 bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start space-x-3">
              <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center shadow-sm text-amber-600 border border-amber-100 shrink-0">
                <Bell className="w-4.5 h-4.5" />
              </div>
              <div>
                <h4 className="font-bold text-amber-900 text-xs mb-0.5">Announcement</h4>
                <p className="text-amber-700/80 text-[11px] font-medium leading-relaxed">{notice}</p>
              </div>
            </div>
          )}
          
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
