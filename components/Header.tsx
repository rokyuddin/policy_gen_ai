
import React, { useState } from 'react';
import { Shield, Sparkles, LogOut, ChevronDown, User as UserIcon, Crown, Sun, Moon } from 'lucide-react';
import { AppRoute, User } from '../types';

interface HeaderProps {
  currentRoute: AppRoute;
  setRoute: (route: AppRoute) => void;
  user: User | null;
  onLogout: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentRoute, setRoute, user, onLogout, isDarkMode, toggleDarkMode }) => {
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-900 px-6 py-4 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => setRoute(AppRoute.LANDING)}
        >
          <div className="bg-blue-600 p-2 rounded-lg group-hover:bg-blue-700 transition-colors shadow-sm">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">PolicyGen<span className="text-blue-600">AI</span></span>
        </div>

        <div className="hidden lg:flex items-center gap-8">
          <button 
            onClick={() => setRoute(AppRoute.LANDING)}
            className={`text-sm font-semibold transition-colors ${currentRoute === AppRoute.LANDING ? 'text-blue-600' : 'text-gray-500 dark:text-gray-400 hover:text-blue-600'}`}
          >
            Home
          </button>
          <button 
            onClick={() => setRoute(AppRoute.DASHBOARD)}
            className={`text-sm font-semibold transition-colors ${currentRoute === AppRoute.DASHBOARD ? 'text-blue-600' : 'text-gray-500 dark:text-gray-400 hover:text-blue-600'}`}
          >
            Dashboard
          </button>
          <button 
            onClick={() => setRoute(AppRoute.DOCUMENTATION)}
            className={`text-sm font-semibold transition-colors ${currentRoute === AppRoute.DOCUMENTATION ? 'text-blue-600' : 'text-gray-500 dark:text-gray-400 hover:text-blue-600'}`}
          >
            Docs
          </button>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-900 transition-all"
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <button 
            onClick={() => setRoute(AppRoute.GENERATOR)}
            className="hidden sm:flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 dark:shadow-none"
          >
            <Sparkles className="w-4 h-4" />
            Generate Policy
          </button>

          {user ? (
            <div className="relative">
              <button 
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 p-1.5 pr-3 rounded-full border border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900 transition-all"
              >
                <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-xs">
                  {user.name.charAt(0)}
                </div>
                <span className="text-xs font-bold text-gray-700 dark:text-gray-300 hidden sm:inline">{user.name.split(' ')[0]}</span>
                <ChevronDown className={`w-3 h-3 text-gray-400 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-3 w-56 bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800 py-2 animate-in fade-in slide-in-from-top-2">
                  <div className="px-4 py-3 border-b border-gray-50 dark:border-gray-800 mb-1">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Account Tier</p>
                    <p className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2 mt-1">
                      {user.tier === 'pro' ? (
                        <>
                          <Crown className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                          Pro Member
                        </>
                      ) : 'Free Plan'}
                    </p>
                  </div>
                  <button 
                    onClick={() => { setRoute(AppRoute.DASHBOARD); setShowUserMenu(false); }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-600 dark:text-gray-400 hover:bg-blue-50 dark:hover:bg-blue-900/50 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors flex items-center gap-3"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    Dashboard
                  </button>
                  <button 
                    onClick={() => { onLogout(); setShowUserMenu(false); }}
                    className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-950/50 font-medium transition-colors flex items-center gap-3"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button 
              onClick={() => setRoute(AppRoute.AUTH)}
              className="px-6 py-2.5 text-sm font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900 rounded-full transition-all border border-transparent hover:border-gray-200 dark:hover:border-gray-800"
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

const LayoutDashboard = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>
);
