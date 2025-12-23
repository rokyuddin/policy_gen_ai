
import React, { useState } from 'react';
import { PolicyData, BusinessType } from '../types';
import { COUNTRIES, DATA_TYPES, THIRD_PARTY_SERVICES } from '../constants';
import { Check, ChevronRight, ChevronLeft, Building, Globe, Database, Info } from 'lucide-react';

interface GeneratorFormProps {
  onSubmit: (data: PolicyData) => void;
  isGenerating: boolean;
}

export const GeneratorForm: React.FC<GeneratorFormProps> = ({ onSubmit, isGenerating }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<PolicyData>({
    businessName: '',
    websiteUrl: '',
    businessType: 'SaaS',
    country: 'US',
    targetRegions: ['Global'],
    dataCollected: [],
    thirdPartyServices: [],
    contactEmail: '',
    dataRetentionPeriod: '30 days',
    hasCookies: true,
    hasPayments: false,
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const toggleItem = (list: string[], item: string) => {
    return list.includes(item) 
      ? list.filter(i => i !== item)
      : [...list, item];
  };

  const isStepValid = () => {
    if (step === 1) return formData.businessName && formData.websiteUrl;
    if (step === 2) return formData.country;
    if (step === 3) return formData.dataCollected.length > 0;
    if (step === 4) return formData.contactEmail;
    return true;
  };

  const renderStepIcon = (index: number, icon: React.ReactNode) => {
    const isActive = step === index;
    const isCompleted = step > index;
    return (
      <div className="flex flex-col items-center gap-2 relative z-10">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all ${
          isCompleted ? 'bg-blue-600 border-blue-600 text-white' : 
          isActive ? 'bg-white dark:bg-gray-800 border-blue-600 text-blue-600 shadow-lg' : 
          'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-gray-400'
        }`}>
          {isCompleted ? <Check className="w-6 h-6" /> : icon}
        </div>
        <span className={`text-[10px] uppercase font-bold tracking-wider ${isActive ? 'text-blue-600' : 'text-gray-400 dark:text-gray-600'}`}>
          {index === 1 ? 'Entity' : index === 2 ? 'Location' : index === 3 ? 'Data' : 'Finish'}
        </span>
      </div>
    );
  };

  const inputClasses = "w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/30 focus:border-blue-600 outline-none transition-all placeholder:text-gray-400 dark:placeholder:text-gray-600";

  return (
    <div className="max-w-3xl mx-auto bg-white dark:bg-gray-900 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-800 overflow-hidden transition-colors">
      {/* Progress Header */}
      <div className="bg-white dark:bg-gray-900 px-8 py-8 border-b border-gray-100 dark:border-gray-800">
        <div className="flex justify-between relative">
          <div className="absolute top-6 left-0 w-full h-0.5 bg-gray-100 dark:bg-gray-800 -z-0"></div>
          <div className="absolute top-6 left-0 h-0.5 bg-blue-600 transition-all duration-500 -z-0" style={{ width: `${(step - 1) * 33.33}%` }}></div>
          {renderStepIcon(1, <Building className="w-5 h-5" />)}
          {renderStepIcon(2, <Globe className="w-5 h-5" />)}
          {renderStepIcon(3, <Database className="w-5 h-5" />)}
          {renderStepIcon(4, <Info className="w-5 h-5" />)}
        </div>
      </div>

      <div className="p-8 min-h-[400px] bg-white dark:bg-gray-900">
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Entity Details</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Business or Website Name</label>
                <input 
                  type="text" 
                  className={inputClasses}
                  placeholder="Acme Inc."
                  value={formData.businessName}
                  onChange={e => setFormData({ ...formData, businessName: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Website / App URL</label>
                <input 
                  type="url" 
                  className={inputClasses}
                  placeholder="https://acme.com"
                  value={formData.websiteUrl}
                  onChange={e => setFormData({ ...formData, websiteUrl: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Business Type</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(['SaaS', 'Ecommerce', 'Blog', 'MobileApp'] as BusinessType[]).map(type => (
                    <button
                      key={type}
                      onClick={() => setFormData({ ...formData, businessType: type })}
                      className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                        formData.businessType === type ? 'bg-blue-600 border-blue-600 text-white shadow-md' : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-blue-200 dark:hover:border-blue-900'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Location & Regulations</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Primary Country</label>
                <select 
                  className={inputClasses}
                  value={formData.country}
                  onChange={e => setFormData({ ...formData, country: e.target.value })}
                >
                  {COUNTRIES.map(c => (
                    <option key={c.code} value={c.code} className="bg-white dark:bg-gray-900">{c.name} ({c.regulation})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Target Regions (Audience)</label>
                <div className="flex flex-wrap gap-2">
                  {['Global', 'EU', 'USA', 'UK', 'Canada', 'APAC'].map(region => (
                    <button
                      key={region}
                      onClick={() => setFormData({ ...formData, targetRegions: toggleItem(formData.targetRegions, region) })}
                      className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                        formData.targetRegions.includes(region) ? 'bg-indigo-600 border-indigo-600 text-white shadow-md' : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-indigo-200 dark:hover:border-indigo-900'
                      }`}
                    >
                      {region}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Data Collection</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">What data do you collect?</label>
                <div className="space-y-2 max-h-[250px] overflow-y-auto pr-2 custom-scrollbar">
                  {DATA_TYPES.map(dt => (
                    <label key={dt} className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 hover:bg-blue-50 dark:hover:bg-blue-900/20 cursor-pointer transition-colors shadow-sm">
                      <input 
                        type="checkbox" 
                        className="w-5 h-5 rounded text-blue-600 border-gray-300 dark:border-gray-700 focus:ring-blue-500 bg-white dark:bg-gray-800" 
                        checked={formData.dataCollected.includes(dt)}
                        onChange={() => setFormData({ ...formData, dataCollected: toggleItem(formData.dataCollected, dt) })}
                      />
                      <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">{dt}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Third-party services?</label>
                <div className="space-y-2 max-h-[250px] overflow-y-auto pr-2 custom-scrollbar">
                  {THIRD_PARTY_SERVICES.map(service => (
                    <label key={service} className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 cursor-pointer transition-colors shadow-sm">
                      <input 
                        type="checkbox" 
                        className="w-5 h-5 rounded text-indigo-600 border-gray-300 dark:border-gray-700 focus:ring-indigo-500 bg-white dark:bg-gray-800" 
                        checked={formData.thirdPartyServices.includes(service)}
                        onChange={() => setFormData({ ...formData, thirdPartyServices: toggleItem(formData.thirdPartyServices, service) })}
                      />
                      <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">{service}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Final Details</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Privacy Contact Email</label>
                <input 
                  type="email" 
                  className={inputClasses}
                  placeholder="privacy@acme.com"
                  value={formData.contactEmail}
                  onChange={e => setFormData({ ...formData, contactEmail: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">How long do you keep data?</label>
                <select 
                  className={inputClasses}
                  value={formData.dataRetentionPeriod}
                  onChange={e => setFormData({ ...formData, dataRetentionPeriod: e.target.value })}
                >
                  <option className="bg-white dark:bg-gray-900">30 days</option>
                  <option className="bg-white dark:bg-gray-900">90 days</option>
                  <option className="bg-white dark:bg-gray-900">1 year</option>
                  <option className="bg-white dark:bg-gray-900">Until account closure</option>
                  <option className="bg-white dark:bg-gray-900">Indefinitely</option>
                </select>
              </div>
              <div className="flex gap-4">
                <label className="flex-1 flex items-center justify-between p-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Use Cookies?</span>
                  <input 
                    type="checkbox" 
                    className="w-6 h-6 rounded text-blue-600 bg-white dark:bg-gray-800" 
                    checked={formData.hasCookies}
                    onChange={e => setFormData({ ...formData, hasCookies: e.target.checked })}
                  />
                </label>
                <label className="flex-1 flex items-center justify-between p-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Handle Payments?</span>
                  <input 
                    type="checkbox" 
                    className="w-6 h-6 rounded text-blue-600 bg-white dark:bg-gray-800" 
                    checked={formData.hasPayments}
                    onChange={e => setFormData({ ...formData, hasPayments: e.target.checked })}
                  />
                </label>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Action Bar */}
      <div className="px-8 py-6 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
        <button
          onClick={prevStep}
          disabled={step === 1 || isGenerating}
          className={`flex items-center gap-2 px-6 py-2 rounded-xl text-sm font-bold transition-all ${
            step === 1 ? 'text-gray-300 dark:text-gray-700 pointer-events-none' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>

        <div className="flex items-center gap-3">
          {step < 4 ? (
            <button
              onClick={nextStep}
              disabled={!isStepValid()}
              className={`flex items-center gap-2 px-8 py-3 rounded-xl text-sm font-bold shadow-lg transition-all ${
                isStepValid() ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-200 dark:shadow-none' : 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600 pointer-events-none shadow-none'
              }`}
            >
              Continue
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={() => onSubmit(formData)}
              disabled={isGenerating || !isStepValid()}
              className={`flex items-center gap-2 px-8 py-3 rounded-xl text-sm font-bold shadow-lg transition-all ${
                isGenerating ? 'bg-blue-400 text-white pointer-events-none shadow-none' : 'bg-green-600 text-white hover:bg-green-700 shadow-green-100 dark:shadow-none'
              }`}
            >
              {isGenerating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  AI Drafting...
                </>
              ) : (
                'Generate Policy'
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
