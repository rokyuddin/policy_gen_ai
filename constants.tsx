
import React from 'react';
import { Shield, Lock, Globe, FileText, Zap, CheckCircle } from 'lucide-react';

export const COUNTRIES = [
  { code: 'US', name: 'United States', regulation: 'CCPA / CPRA' },
  { code: 'GB', name: 'United Kingdom', regulation: 'UK GDPR' },
  { code: 'DE', name: 'Germany', regulation: 'EU GDPR' },
  { code: 'FR', name: 'France', regulation: 'EU GDPR' },
  { code: 'CA', name: 'Canada', regulation: 'PIPEDA' },
  { code: 'AU', name: 'Australia', regulation: 'Privacy Act' },
  { code: 'IN', name: 'India', regulation: 'DPDP Act' },
  { code: 'BR', name: 'Brazil', regulation: 'LGPD' },
];

export const DATA_TYPES = [
  'Email Address',
  'Full Name',
  'Phone Number',
  'Physical Address',
  'IP Address',
  'Cookies',
  'Device IDs',
  'Browsing History',
  'Purchase History',
  'Payment Card Details',
];

export const THIRD_PARTY_SERVICES = [
  'Google Analytics',
  'Stripe / PayPal',
  'Facebook Pixel',
  'Mailchimp',
  'Mixpanel',
  'Intercom',
  'AWS / Cloud Provider',
  'Hotjar',
];

export const FEATURES = [
  {
    title: 'AI-Powered Precision',
    description: 'Our advanced Gemini model analyzes your business type and location to generate accurate clauses.',
    icon: <Zap className="w-6 h-6 text-blue-500" />
  },
  {
    title: 'Multi-Region Support',
    description: 'Compliant with GDPR, CCPA, PIPEDA, and more. We cover major global privacy regulations.',
    icon: <Globe className="w-6 h-6 text-indigo-500" />
  },
  {
    title: 'Dynamic Customization',
    description: 'Tweak sections, add custom clauses, and update your policy as your business evolves.',
    icon: <Shield className="w-6 h-6 text-green-500" />
  },
  {
    title: 'Instant Exports',
    description: 'Download your policy in PDF or Markdown format, or copy-paste directly to your site.',
    icon: <FileText className="w-6 h-6 text-purple-500" />
  }
];

export const PRICING_PLANS = [
  {
    name: 'Free',
    price: '$0',
    description: 'Perfect for side projects and personal blogs.',
    features: ['1 Policy Generation', 'Basic Countries', 'Watermarked Export', 'Standard AI Speed'],
    cta: 'Start for Free',
    isPro: false
  },
  {
    name: 'Pro',
    price: '$12',
    description: 'Best for startups and growing SaaS businesses.',
    features: ['Unlimited Policies', 'All Countries & Laws', 'No Watermark', 'Priority Support', 'Lifetime Updates'],
    cta: 'Get Pro Access',
    isPro: true
  },
  {
    name: 'Agency',
    price: '$49',
    description: 'Manage policies for all your clients.',
    features: ['White Label Export', 'Client Dashboard', 'Bulk Generation', 'Legal Review Tools'],
    cta: 'Contact Sales',
    isPro: false
  }
];
