
export type BusinessType = 'SaaS' | 'Ecommerce' | 'Blog' | 'MobileApp' | 'Agency';

export interface User {
  id: string;
  email: string;
  name: string;
  tier: 'free' | 'pro';
  policyCount: number;
}

export interface PolicyData {
  businessName: string;
  websiteUrl: string;
  businessType: BusinessType;
  country: string;
  targetRegions: string[];
  dataCollected: string[];
  thirdPartyServices: string[];
  contactEmail: string;
  dataRetentionPeriod: string;
  hasCookies: boolean;
  hasPayments: boolean;
}

export interface GeneratedPolicy {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  data: PolicyData;
}

export enum AppRoute {
  LANDING = 'landing',
  GENERATOR = 'generator',
  DASHBOARD = 'dashboard',
  POLICY_VIEW = 'policy-view',
  DOCUMENTATION = 'documentation',
  COMPLIANCE = 'compliance',
  TERMS = 'terms',
  PRIVACY = 'privacy',
  AUTH = 'auth'
}
