import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { auth } from '../firebase';
import { signOut } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';

interface LayoutProps {
  children: React.ReactNode;
  hideHeaderFooter?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, hideHeaderFooter = false }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = auth.currentUser;
  const isAdmin = user?.email === 'shozolesm4409@gmail.com';

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/login');
  };

  if (hideHeaderFooter) return <>{children}</>;

  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-white border-b sticky top-0 z-50 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">E</div>
              <span className="text-xl font-bold text-gray-900">ElevateCV</span>
            </Link>
            
            <nav className="hidden md:flex space-x-8">
              <Link to="/templates" className={`transition ${location.pathname === '/templates' ? 'text-indigo-600 font-bold' : 'text-gray-600 hover:text-indigo-600'}`}>Templates</Link>
              {user && <Link to="/dashboard" className={`transition ${location.pathname === '/dashboard' ? 'text-indigo-600 font-bold' : 'text-gray-600 hover:text-indigo-600'}`}>My CVs</Link>}
              {isAdmin && <Link to="/admin" className="text-red-600 font-bold hover:text-red-700 transition">Admin Panel</Link>}
            </nav>

            <div className="flex items-center space-x-4">
              {user ? (
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-500 hidden sm:inline">{user.email}</span>
                  <button 
                    onClick={handleLogout}
                    className="text-sm font-medium text-gray-700 hover:text-indigo-600"
                  >
                    Sign Out
                  </button>
                  <Link to="/dashboard" className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition">
                    Dashboard
                  </Link>
                </div>
              ) : (
                <>
                  <Link to="/login" className="text-sm font-medium text-gray-700 hover:text-indigo-600">Login</Link>
                  <Link to="/signup" className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition">
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-white border-t py-12 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">E</div>
                <span className="text-xl font-bold text-gray-900">ElevateCV</span>
              </div>
              <p className="text-gray-500 max-w-xs">
                Build a professional CV in minutes with our AI-powered editor and premium templates.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Resources</h3>
              <ul className="space-y-2">
                <li><Link to="/templates" className="text-gray-600 hover:text-indigo-600">Templates</Link></li>
                <li><a href="#" className="text-gray-600 hover:text-indigo-600 transition">Career Tips</a></li>
                <li><a href="#" className="text-gray-600 hover:text-indigo-600 transition">Resume Guide</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Support</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-600 hover:text-indigo-600 transition">Help Center</a></li>
                <li><a href="#" className="text-gray-600 hover:text-indigo-600 transition">Contact Us</a></li>
                <li><a href="#" className="text-gray-600 hover:text-indigo-600 transition">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t pt-8 text-center text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} ElevateCV. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;