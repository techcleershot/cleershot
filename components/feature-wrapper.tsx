"use client"
import { features } from '@/lib/config';

interface FeatureWrapperProps {
  feature: keyof typeof features;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function FeatureWrapper({ feature, children, fallback = null }: FeatureWrapperProps) {
  if (!features[feature]) {
    return <>{fallback}</>;
  }
  
  return <>{children}</>;
}

// Convenience components for common sections
export const WithEnhancedAcademy = ({ children, fallback }: Omit<FeatureWrapperProps, 'feature'>) => (
  <FeatureWrapper feature="ENHANCED_ACADEMY" fallback={fallback}>
    {children}
  </FeatureWrapper>
);

export const WithTestimonials = ({ children, fallback }: Omit<FeatureWrapperProps, 'feature'>) => (
  <FeatureWrapper feature="TESTIMONIALS" fallback={fallback}>
    {children}
  </FeatureWrapper>
);

export const WithCaseStudies = ({ children, fallback }: Omit<FeatureWrapperProps, 'feature'>) => (
  <FeatureWrapper feature="CASE_STUDIES" fallback={fallback}>
    {children}
  </FeatureWrapper>
);

export const WithContactForm = ({ children, fallback }: Omit<FeatureWrapperProps, 'feature'>) => (
  <FeatureWrapper feature="CONTACT_FORM" fallback={fallback}>
    {children}
  </FeatureWrapper>
);

export const WithCareerForm = ({ children, fallback }: Omit<FeatureWrapperProps, 'feature'>) => (
  <FeatureWrapper feature="CAREER_FORM" fallback={fallback}>
    {children}
  </FeatureWrapper>
);