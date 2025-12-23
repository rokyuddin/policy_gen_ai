
import React from 'react';
import { AppRoute } from '../types';
import { BookOpen, Scale, FileText, Shield, ArrowLeft } from 'lucide-react';

interface ContentPageProps {
  route: AppRoute;
  onBack: () => void;
}

export const ContentPage: React.FC<ContentPageProps> = ({ route, onBack }) => {
  const getPageData = () => {
    switch (route) {
      case AppRoute.DOCUMENTATION:
        return {
          title: 'Documentation',
          icon: <BookOpen className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
          content: (
            <div className="space-y-8">
              <section>
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Getting Started</h3>
                <p className="text-gray-700 dark:text-gray-300">Welcome to PolicyGen AI. Our tool helps you generate legally-sound privacy policies in minutes. To get started, click the "Generate Policy" button and follow the multi-step form.</p>
              </section>
              <section>
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">How it works</h3>
                <ul className="list-disc ml-6 space-y-2 text-gray-700 dark:text-gray-300">
                  <li><strong>Data Collection:</strong> We ask specific questions about your business model and data handling practices.</li>
                  <li><strong>AI Processing:</strong> Our Gemini-powered engine maps your answers to specific legal requirements like GDPR or CCPA.</li>
                  <li><strong>Review & Edit:</strong> Once generated, use our built-in rich text editor to refine the document.</li>
                  <li><strong>Export:</strong> Download your policy as HTML or copy the text directly to your website.</li>
                </ul>
              </section>
              <section>
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Best Practices</h3>
                <p className="text-gray-700 dark:text-gray-300">Always ensure your contact email is valid and that you accurately disclose all third-party services like Google Analytics or Stripe. Transparency is the core of privacy compliance.</p>
              </section>
            </div>
          )
        };
      case AppRoute.COMPLIANCE:
        return {
          title: 'Compliance Guide',
          icon: <Scale className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />,
          content: (
            <div className="space-y-8">
              <section>
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">GDPR (Europe)</h3>
                <p className="text-gray-700 dark:text-gray-300">The General Data Protection Regulation is one of the strictest privacy laws globally. It requires explicit consent, data portability, and the "right to be forgotten."</p>
              </section>
              <section>
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">CCPA/CPRA (California)</h3>
                <p className="text-gray-700 dark:text-gray-300">Specifically for California residents, these laws grant consumers the right to know what personal data is being collected and the right to opt-out of the sale of that information.</p>
              </section>
              <section>
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Regional Compliance Map</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                  <div className="p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700">
                    <h4 className="font-bold text-gray-900 dark:text-white">PIPEDA (Canada)</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Focuses on commercial organizations and their collection of personal data.</p>
                  </div>
                  <div className="p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700">
                    <h4 className="font-bold text-gray-900 dark:text-white">Privacy Act (Australia)</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Governs how Australian government agencies and organizations handle personal info.</p>
                  </div>
                </div>
              </section>
            </div>
          )
        };
      case AppRoute.TERMS:
        return {
          title: 'Terms of Service',
          icon: <FileText className="w-8 h-8 text-purple-600 dark:text-purple-400" />,
          content: (
            <div className="space-y-8">
              <section>
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">1. Acceptance of Terms</h3>
                <p className="text-gray-700 dark:text-gray-300">By accessing PolicyGen AI, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.</p>
              </section>
              <section>
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">2. Service Usage</h3>
                <p className="text-gray-700 dark:text-gray-300">PolicyGen AI provides AI-generated documents for informational purposes. We are not a law firm and do not provide legal advice. Using our tool does not create an attorney-client relationship.</p>
              </section>
              <section>
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">3. Disclaimer</h3>
                <div className="p-4 bg-yellow-50 dark:bg-yellow-950/20 text-yellow-800 dark:text-yellow-200 rounded-xl border border-yellow-100 dark:border-yellow-900/50 italic">
                  "THE SERVICE IS PROVIDED 'AS IS'. USERS ARE STRONGLY ADVISED TO HAVE ALL AI-GENERATED POLICIES REVIEWED BY QUALIFIED LEGAL COUNSEL BEFORE USE."
                </div>
              </section>
              <section>
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">4. Intellectual Property</h3>
                <p className="text-gray-700 dark:text-gray-300">Users retain ownership of the specific policies they generate. PolicyGen AI retains ownership of its underlying platform, AI prompts, and software code.</p>
              </section>
            </div>
          )
        };
      case AppRoute.PRIVACY:
        return {
          title: 'Privacy Policy',
          icon: <Shield className="w-8 h-8 text-green-600 dark:text-green-400" />,
          content: (
            <div className="space-y-8">
              <section>
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Our Privacy Philosophy</h3>
                <p className="text-gray-700 dark:text-gray-300">We believe in data minimization. We only collect the information necessary to generate your documents and provide our service.</p>
              </section>
              <section>
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Data We Collect</h3>
                <ul className="list-disc ml-6 space-y-2 text-gray-700 dark:text-gray-300">
                  <li><strong>Account Info:</strong> Basic details provided during sign-up.</li>
                  <li><strong>Policy Input:</strong> The data you enter into our generator forms.</li>
                  <li><strong>Usage Data:</strong> Technical logs to ensure service stability.</li>
                </ul>
              </section>
              <section>
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Local Storage</h3>
                <p className="text-gray-700 dark:text-gray-300">To enhance privacy, we use your browser's local storage to save policy drafts where possible, minimizing the data sent to our persistent servers.</p>
              </section>
              <section>
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">AI Processing</h3>
                <p className="text-gray-700 dark:text-gray-300">Information provided in forms is sent to Google's Gemini API for policy generation. No data is used to train third-party models without your consent.</p>
              </section>
            </div>
          )
        };
      default:
        return { title: 'Not Found', icon: null, content: null };
    }
  };

  const { title, icon, content } = getPageData();

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 bg-white dark:bg-gray-950 min-h-screen transition-colors">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors mb-8 font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </button>

      <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-800 p-8 md:p-12">
        <div className="flex items-center gap-4 mb-10 pb-10 border-b border-gray-50 dark:border-gray-800">
          <div className="p-4 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl shadow-sm">
            {icon}
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">{title}</h1>
            <p className="text-gray-500 dark:text-gray-400">Last updated: May 2024</p>
          </div>
        </div>

        <div className="prose prose-blue dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 leading-relaxed">
          {content}
        </div>
      </div>
    </div>
  );
};
