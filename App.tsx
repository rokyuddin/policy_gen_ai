
import React, { useState, useEffect } from 'react';
import { AppRoute, PolicyData, GeneratedPolicy, User } from './types';
import { Header } from './components/Header';
import { LandingPage } from './components/LandingPage';
import { GeneratorForm } from './components/GeneratorForm';
import { PolicyEditor } from './components/PolicyEditor';
import { ContentPage } from './components/ContentPage';
import { AuthPage } from './components/AuthPage';
import { GeminiService } from './services/geminiService';
import { FileText, Plus, Trash2, Calendar, Shield, Crown, AlertTriangle } from 'lucide-react';

const App: React.FC = () => {
  const [route, setRoute] = useState<AppRoute>(AppRoute.LANDING);
  const [isGenerating, setIsGenerating] = useState(false);
  const [savedPolicies, setSavedPolicies] = useState<GeneratedPolicy[]>([]);
  const [activePolicy, setActivePolicy] = useState<GeneratedPolicy | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('policygen_theme') === 'dark';
  });

  // Simulation of IP tracking for guest usage
  const [guestLimitReached, setGuestLimitReached] = useState(false);

  useEffect(() => {
    const hasGeneratedGuest = localStorage.getItem('policygen_guest_used');
    if (hasGeneratedGuest && !user) {
      setGuestLimitReached(true);
    }
  }, [user]);

  // Dark Mode Side Effect
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('policygen_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('policygen_theme', 'light');
    }
  }, [isDarkMode]);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route]);

  // Load state from local storage
  useEffect(() => {
    const storedPolicies = localStorage.getItem('policygen_data');
    if (storedPolicies) {
      setSavedPolicies(JSON.parse(storedPolicies));
    }
    const storedUser = localStorage.getItem('policygen_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Save state to local storage
  useEffect(() => {
    localStorage.setItem('policygen_data', JSON.stringify(savedPolicies));
  }, [savedPolicies]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('policygen_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('policygen_user');
    }
  }, [user]);

  const handleLogin = (newUser: User) => {
    setUser(newUser);
    setRoute(AppRoute.DASHBOARD);
  };

  const handleLogout = () => {
    setUser(null);
    setRoute(AppRoute.LANDING);
  };

  const upgradeToPro = () => {
    if (user) {
      setUser({ ...user, tier: 'pro' });
    } else {
      setRoute(AppRoute.AUTH);
    }
  };

  const canGenerate = () => {
    if (!user) {
      return !guestLimitReached;
    }
    if (user.tier === 'pro') return true;
    return savedPolicies.length < 1;
  };

  const handleGenerate = async (data: PolicyData) => {
    if (!canGenerate()) {
      alert("You've reached your free policy limit. Upgrade to Pro for unlimited policies!");
      return;
    }

    setIsGenerating(true);
    const service = new GeminiService();
    
    try {
      const content = await service.generatePrivacyPolicy(data);
      const newPolicy: GeneratedPolicy = {
        id: Math.random().toString(36).substr(2, 9),
        title: `${data.businessName} Privacy Policy`,
        content,
        createdAt: new Date().toLocaleDateString(),
        data
      };
      
      setSavedPolicies(prev => [newPolicy, ...prev]);
      setActivePolicy(newPolicy);
      
      if (!user) {
        localStorage.setItem('policygen_guest_used', 'true');
        setGuestLimitReached(true);
      }
      
      setRoute(AppRoute.POLICY_VIEW);
    } catch (error) {
      alert("Something went wrong generating your policy. Please check your connection.");
    } finally {
      setIsGenerating(false);
    }
  };

  const deletePolicy = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this policy?')) {
      setSavedPolicies(prev => prev.filter(p => p.id !== id));
    }
  };

  const updatePolicy = (newContent: string) => {
    if (!activePolicy) return;
    const updated = { ...activePolicy, content: newContent };
    setSavedPolicies(prev => prev.map(p => p.id === activePolicy.id ? updated : p));
    setActivePolicy(updated);
  };

  const renderRoute = () => {
    switch (route) {
      case AppRoute.LANDING:
        return <LandingPage onStart={() => setRoute(user ? AppRoute.GENERATOR : AppRoute.AUTH)} />;
      
      case AppRoute.AUTH:
        return <AuthPage onLogin={handleLogin} onBack={() => setRoute(AppRoute.LANDING)} />;

      case AppRoute.GENERATOR:
        if (!canGenerate()) {
          return (
            <div className="pt-24 px-6 text-center max-w-xl mx-auto">
              <div className="bg-yellow-50 dark:bg-yellow-950/20 p-8 rounded-3xl border border-yellow-100 dark:border-yellow-900/50 space-y-4">
                <AlertTriangle className="w-12 h-12 text-yellow-600 mx-auto" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Limit Reached</h2>
                <p className="text-gray-600 dark:text-gray-400">
                  You've already generated 1 policy on the free plan. Upgrade to Pro to create unlimited policies for all your projects.
                </p>
                <button 
                  onClick={upgradeToPro}
                  className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg"
                >
                  Upgrade to Pro Access
                </button>
                <button onClick={() => setRoute(AppRoute.DASHBOARD)} className="text-sm font-semibold text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                  View My Dashboard
                </button>
              </div>
            </div>
          );
        }
        return (
          <div className="pt-16 px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4">Policy Generator</h1>
              <p className="text-gray-500 dark:text-gray-400">Answer a few simple questions about your business and we'll handle the rest.</p>
            </div>
            <GeneratorForm onSubmit={handleGenerate} isGenerating={isGenerating} />
          </div>
        );

      case AppRoute.POLICY_VIEW:
        return activePolicy ? (
          <div className="pt-16 px-6">
            <PolicyEditor 
              title={activePolicy.title} 
              content={activePolicy.content} 
              onSave={updatePolicy}
            />
          </div>
        ) : <LandingPage onStart={() => setRoute(AppRoute.GENERATOR)} />;

      case AppRoute.DASHBOARD:
        return (
          <div className="pt-16 px-6 max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-10">
              <div>
                <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-3">
                  {user ? `${user.name.split(' ')[0]}'s Workspace` : 'Guest Workspace'}
                  {user?.tier === 'pro' && <Crown className="w-6 h-6 text-yellow-500 fill-yellow-500" />}
                </h1>
                <p className="text-gray-500 dark:text-gray-400">Manage and update your {user?.tier === 'pro' ? 'unlimited' : 'free'} policies.</p>
              </div>
              <div className="flex items-center gap-3">
                {user?.tier !== 'pro' && (
                  <button 
                    onClick={upgradeToPro}
                    className="flex items-center gap-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-6 py-3 rounded-xl font-bold hover:shadow-xl transition-all"
                  >
                    <Crown className="w-5 h-5" />
                    Upgrade to Pro
                  </button>
                )}
                <button 
                  onClick={() => setRoute(AppRoute.GENERATOR)}
                  className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 dark:shadow-blue-900/20"
                >
                  <Plus className="w-5 h-5" />
                  New Policy
                </button>
              </div>
            </div>

            {savedPolicies.length === 0 ? (
              <div className="text-center py-24 bg-white dark:bg-gray-900 rounded-3xl border-2 border-dashed border-gray-100 dark:border-gray-800">
                <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl w-fit mx-auto shadow-sm mb-6 border border-gray-100 dark:border-gray-700">
                  <FileText className="w-12 h-12 text-gray-300 dark:text-gray-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No policies yet</h3>
                <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-xs mx-auto">Generate your first compliant privacy policy in less than 2 minutes.</p>
                <button 
                  onClick={() => setRoute(AppRoute.GENERATOR)}
                  className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-100"
                >
                  Get Started
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {savedPolicies.map(policy => (
                  <div 
                    key={policy.id} 
                    onClick={() => { setActivePolicy(policy); setRoute(AppRoute.POLICY_VIEW); }}
                    className="group bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-blue-900 hover:shadow-2xl hover:shadow-blue-50 dark:hover:shadow-blue-900/10 transition-all cursor-pointer relative"
                  >
                    <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 p-3 rounded-xl w-fit mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors shadow-sm">
                      <FileText className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-1">{policy.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Generated on {policy.createdAt}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-8">
                      <span className="text-[10px] uppercase tracking-wider font-bold bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2 py-1 rounded-md">
                        {policy.data.country}
                      </span>
                      <span className="text-[10px] uppercase tracking-wider font-bold bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400 px-2 py-1 rounded-md">
                        {policy.data.businessType}
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-50 dark:border-gray-800">
                      <span className="text-xs font-bold text-blue-600 dark:text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">Edit Policy &rarr;</span>
                      <button 
                        onClick={(e) => deletePolicy(policy.id, e)}
                        className="p-2 text-gray-400 dark:text-gray-600 hover:text-red-500 dark:hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      case AppRoute.DOCUMENTATION:
      case AppRoute.COMPLIANCE:
      case AppRoute.TERMS:
      case AppRoute.PRIVACY:
        return <ContentPage route={route} onBack={() => setRoute(AppRoute.LANDING)} />;

      default:
        return <LandingPage onStart={() => setRoute(AppRoute.GENERATOR)} />;
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 transition-colors duration-300">
      <Header 
        currentRoute={route} 
        setRoute={setRoute} 
        user={user} 
        onLogout={handleLogout} 
        isDarkMode={isDarkMode}
        toggleDarkMode={() => setIsDarkMode(!isDarkMode)}
      />

      <main className="pb-20">
        {renderRoute()}
      </main>

      <footer className="bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-900 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-4">
             <div className="flex items-center gap-2 cursor-pointer" onClick={() => setRoute(AppRoute.LANDING)}>
              <Shield className="w-6 h-6 text-blue-600" />
              <span className="text-xl font-bold text-gray-900 dark:text-white">PolicyGenAI</span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 text-center md:text-left">
              The world's easiest way to handle digital compliance. <br />
              Generated with Gemini 3 for maximum accuracy.
            </p>
          </div>
          <div className="flex gap-8 text-sm font-medium text-gray-600 dark:text-gray-400">
            <button onClick={() => setRoute(AppRoute.DOCUMENTATION)} className="hover:text-blue-600 transition-colors">Documentation</button>
            <button onClick={() => setRoute(AppRoute.COMPLIANCE)} className="hover:text-blue-600 transition-colors">Compliance Guide</button>
            <button onClick={() => setRoute(AppRoute.TERMS)} className="hover:text-blue-600 transition-colors">Terms</button>
            <button onClick={() => setRoute(AppRoute.PRIVACY)} className="hover:text-blue-600 transition-colors">Privacy</button>
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-600">
            &copy; 2024 PolicyGen AI. Not legal advice.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
