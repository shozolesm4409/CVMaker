
import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, getDocs, doc, setDoc, getDoc, updateDoc, deleteDoc, query, orderBy } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';
import Swal from 'sweetalert2';
import { 
  LayoutDashboard, 
  Users, 
  CreditCard, 
  Unlock, 
  Settings, 
  Database, 
  Tag, 
  Megaphone, 
  Wrench,
  RefreshCw,
  User as UserIcon,
  ShieldCheck,
  Search
} from 'lucide-react';
import { cn } from '../lib/utils';

import AdminStats from './AdminStats';
import AdminUsers from './AdminUsers';
import AdminPayments from './AdminPayments';
import AdminUnlocks from './AdminUnlocks';
import AdminConfig from './AdminConfig';
import AdminNotice from './AdminNotice';
import AdminRecords from './AdminRecords';
import AdminPricing from './AdminPricing';
import AdminMaintenance from './AdminMaintenance';

type AdminTab = 'dashboard' | 'users' | 'payments' | 'unlocks' | 'config' | 'records' | 'pricing' | 'notice' | 'maintenance';

const Admin: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [users, setUsers] = useState<any[]>([]);
  const [cvs, setCvs] = useState<any[]>([]);
  const [payments, setPayments] = useState<any[]>([]);
  const [notice, setNotice] = useState("");
  const [paymentNumber, setPaymentNumber] = useState("");
  const [templatePrices, setTemplatePrices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [uSnap, cSnap, pSnap, nSnap, prSnap, sSnap] = await Promise.all([
        getDocs(collection(db, "users")),
        getDocs(collection(db, "cvs")),
        getDocs(query(collection(db, "payment_requests"), orderBy("createdAt", "desc"))),
        getDoc(doc(db, "settings", "notice")),
        getDoc(doc(db, "settings", "templatePricing")),
        getDoc(doc(db, "settings", "siteConfig"))
      ]);

      setUsers(uSnap.docs.map(d => ({ id: d.id, ...d.data() })));
      setCvs(cSnap.docs.map(d => ({ id: d.id, ...d.data() })));
      setPayments(pSnap.docs.map(d => ({ id: d.id, ...d.data() })));
      if (nSnap.exists()) setNotice(nSnap.data().text);
      if (prSnap.exists()) setTemplatePrices(prSnap.data().prices || []);
      if (sSnap.exists()) setPaymentNumber(sSnap.data().paymentNumber || "");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateBalance = async (userId: string, userName: string, currentBalance: number) => {
    const { value: amount } = await Swal.fire({
      title: `Top up Wallet: ${userName}`,
      input: 'number',
      inputValue: 500,
      showCancelButton: true,
      confirmButtonColor: '#4f46e5'
    });
    if (amount) {
      try {
        const userRef = doc(db, "users", userId);
        const newBalance = (currentBalance || 0) + parseInt(amount);
        await updateDoc(userRef, { balance: newBalance });
        fetchData();
        Swal.fire('Success', `Account updated to ৳${newBalance}`, 'success');
      } catch (e) { Swal.fire('Error', 'Update failed.', 'error'); }
    }
  };

  const handleApprovePayment = async (pReq: any) => {
    const result = await Swal.fire({ 
      title: 'Approve Payment?', 
      text: `Adding ৳${pReq.amount} to ${pReq.userEmail}`, 
      icon: 'question', 
      showCancelButton: true,
      confirmButtonColor: '#10b981'
    });
    if (result.isConfirmed) {
      try {
        const userRef = doc(db, "users", pReq.userId);
        const uSnap = await getDoc(userRef);
        const currentBal = uSnap.exists() ? uSnap.data().balance : 0;
        await Promise.all([
          updateDoc(userRef, { balance: currentBal + pReq.amount }),
          updateDoc(doc(db, "payment_requests", pReq.id), { status: 'approved' })
        ]);
        fetchData();
        Swal.fire('Approved!', 'User balance updated.', 'success');
      } catch (e) { Swal.fire('Error', 'Approval failed.', 'error'); }
    }
  };

  const handleRejectPayment = async (id: string) => {
     const result = await Swal.fire({ 
       title: 'Reject Request?', 
       text: 'User will not receive any balance.',
       icon: 'warning', 
       showCancelButton: true,
       confirmButtonColor: '#ef4444'
     });
     if (result.isConfirmed) {
        await updateDoc(doc(db, "payment_requests", id), { status: 'rejected' });
        fetchData();
     }
  };

  const handleSaveConfig = async () => {
    try {
      await setDoc(doc(db, "settings", "siteConfig"), { paymentNumber, updatedAt: Date.now() });
      Swal.fire('Success', 'Site configuration saved.', 'success');
    } catch (err) { Swal.fire('Error', 'Save failed.', 'error'); }
  };

  const handleSaveNotice = async () => {
    try {
      await setDoc(doc(db, "settings", "notice"), { text: notice, updatedAt: Date.now() });
      Swal.fire('Success', 'Global notice updated.', 'success');
    } catch (err) { Swal.fire('Error', 'Failed to update.', 'error'); }
  };

  const handleSavePricing = async (newPricing: any[]) => {
    try {
      setLoading(true);
      await setDoc(doc(db, "settings", "templatePricing"), { prices: newPricing, updatedAt: Date.now() });
      setTemplatePrices(newPricing);
      Swal.fire('Success', 'Global pricing engine updated.', 'success');
    } catch (err) {
      Swal.fire('Error', 'Pricing update failed.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const getTemplateName = (id: string) => templatePrices.find(t => t.id === id)?.name || id;

  const handleDeleteUser = async (userId: string, userName: string) => {
    const result = await Swal.fire({
      title: 'Remove User Data?',
      text: `Are you sure you want to delete ${userName}? This will remove all their data from the database.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#334155',
      confirmButtonText: 'Yes, remove them'
    });

    if (result.isConfirmed) {
      try {
        await deleteDoc(doc(db, "users", userId));
        fetchData();
        Swal.fire('Removed!', 'User registry has been cleared.', 'success');
      } catch (e) {
        Swal.fire('Error', 'Deletion failed.', 'error');
      }
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <AdminStats users={users} cvs={cvs} payments={payments} />;
      case 'users': return <AdminUsers users={users} handleUpdateBalance={handleUpdateBalance} onDeleteUser={handleDeleteUser} />;
      case 'payments': return <AdminPayments payments={payments} handleApprovePayment={handleApprovePayment} handleRejectPayment={handleRejectPayment} />;
      case 'unlocks': return <AdminUnlocks users={users} templatePrices={templatePrices} onDeleteUser={handleDeleteUser} />;
      case 'config': return <AdminConfig paymentNumber={paymentNumber} setPaymentNumber={setPaymentNumber} handleSaveConfig={handleSaveConfig} />;
      case 'records': return <AdminRecords cvs={cvs} />;
      case 'pricing': return <AdminPricing pricing={templatePrices} onSave={handleSavePricing} />;
      case 'notice': return <AdminNotice notice={notice} setNotice={setNotice} handleSaveNotice={handleSaveNotice} />;
      case 'maintenance': return <AdminMaintenance />;
      default: return null;
    }
  };

  if (loading && users.length === 0) return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#020617]">
      <div className="w-12 h-12 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
      <p className="mt-6 text-slate-500 font-medium text-xs uppercase tracking-widest">Initializing Admin Secure Engine...</p>
    </div>
  );

  return (
    <div className="flex h-screen bg-[#020617] text-slate-200 overflow-hidden font-sans selection:bg-indigo-500/30">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0F172A] border-r border-slate-800/50 flex flex-col shrink-0 z-30">
        <div className="px-6 py-8">
          <div className="flex items-center space-x-3 mb-8 overflow-hidden">
             <div className="w-9 h-9 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-indigo-600/20 shrink-0">
                <ShieldCheck className="w-5 h-5" />
             </div>
             <div>
                <h2 className="text-base font-bold text-white tracking-tight leading-none">Admin Pro</h2>
                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">Platform Core</p>
             </div>
          </div>

          <nav className="space-y-1 overflow-y-auto no-scrollbar max-h-[calc(100vh-220px)] text-xs">
            {[
              { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
              { id: 'users', label: 'Users', icon: Users },
              { id: 'payments', label: 'Payments', icon: CreditCard },
              { id: 'unlocks', label: 'Logs', icon: Unlock },
              { id: 'records', label: 'Docs', icon: Database },
              { id: 'pricing', label: 'Pricing', icon: Tag },
              { id: 'config', label: 'Config', icon: Settings },
              { id: 'notice', label: 'Notice', icon: Megaphone },
              { id: 'maintenance', label: 'System', icon: Wrench },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as AdminTab)}
                className={cn(
                  "w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg font-semibold transition-all duration-200 group",
                  activeTab === item.id 
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/10" 
                    : "text-slate-500 hover:bg-slate-800/50 hover:text-white"
                )}
              >
                <item.icon className={cn("w-4 h-4", activeTab === item.id ? "text-white" : "text-slate-500 group-hover:text-slate-300")} />
                <span className="tracking-tight">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-slate-800/50">
           <div className="flex items-center space-x-2.5 px-1">
              <div className="w-7 h-7 rounded-md bg-slate-800 flex items-center justify-center text-slate-400 border border-slate-700">
                <UserIcon className="w-3.5 h-3.5" />
              </div>
              <div className="overflow-hidden">
                <p className="text-[10px] font-bold text-slate-300 truncate tracking-tight">Root User</p>
                <p className="text-[8px] font-medium text-slate-500 uppercase tracking-widest">Admin</p>
              </div>
           </div>
        </div>
      </aside>

      {/* Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b border-slate-800/50 flex items-center justify-between px-8 shrink-0 z-20 bg-[#020617]/50 backdrop-blur-md">
           <div className="flex items-center space-x-4">
              <h2 className="text-base font-bold text-white tracking-tight capitalize">
                 {activeTab.replace(/([A-Z])/g, ' $1').trim()} Control
              </h2>
           </div>
           
           <div className="flex items-center space-x-3">
              <div className="relative hidden lg:block">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
                <input 
                  type="text" 
                  placeholder="Registry search..." 
                  className="bg-slate-900 border border-slate-800 rounded-md pl-8 pr-3 py-1 text-[10px] focus:ring-1 focus:ring-indigo-500 outline-none w-40 transition-all focus:w-56 text-slate-300 placeholder:text-slate-700"
                />
              </div>

              <div className="w-px h-5 bg-slate-800"></div>

              <button 
                onClick={fetchData} 
                className="p-1.5 rounded-md bg-slate-900 text-indigo-400 hover:bg-slate-800 hover:text-indigo-300 transition-all border border-slate-800"
                title="Refresh"
              >
                 <RefreshCw className={cn("w-4 h-4", loading && "animate-spin")} />
              </button>
           </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar scroll-smooth">
           <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 max-w-7xl mx-auto">
             {renderContent()}
           </div>
        </div>
      </main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 5px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #334155; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default Admin;
