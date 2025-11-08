// lib/config.ts

// Feature flags for different environments
export const features = {
  // Enable/disable specific sections for testing
  ENHANCED_ACADEMY: process.env.NEXT_PUBLIC_FEATURE_ENHANCED_ACADEMY !== 'false',
  TESTIMONIALS: process.env.NEXT_PUBLIC_FEATURE_TESTIMONIALS !== 'false',
  CASE_STUDIES: process.env.NEXT_PUBLIC_FEATURE_CASE_STUDIES !== 'false',
  CONTACT_FORM: process.env.NEXT_PUBLIC_FEATURE_CONTACT_FORM !== 'false',
  CAREER_FORM: process.env.NEXT_PUBLIC_FEATURE_CAREER_FORM !== 'false',
  HERO_SECTION: process.env.NEXT_PUBLIC_FEATURE_HERO_SECTION !== 'false',
  SERVICES: process.env.NEXT_PUBLIC_FEATURE_SERVICES !== 'false',
  STATS: process.env.NEXT_PUBLIC_FEATURE_STATS !== 'false',
};

export const config = {
  // Environment
  NODE_ENV: process.env.NODE_ENV,
  
  // API Base URL 
  API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || '',
  
  // Environment checks
  isProduction: () => process.env.NODE_ENV === 'production',
  isDevelopment: () => process.env.NODE_ENV === 'development', 
  isTest: () => process.env.NODE_ENV === 'test',
  
  // Features
  features,
};
