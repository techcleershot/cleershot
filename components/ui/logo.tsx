"use client"

import { CSSProperties } from 'react';

interface LogoProps {
  variant?: 'horizontal' | 'stacked' | 'icon' | 'wordmark';
  theme?: 'light' | 'dark' | 'auto';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
  className?: string;
  style?: CSSProperties;
}

const sizeClasses = {
  xs: 'w-16 h-6',
  sm: 'w-20 h-8',
  md: 'w-24 h-10',
  lg: 'w-32 h-12',
  xl: 'w-40 h-16',
  xxl: 'w-48 h-20'
};

const iconSizeClasses = {
  xs: 'w-4 h-4',
  sm: 'w-6 h-6',
  md: 'w-8 h-8',
  lg: 'w-12 h-12',
  xl: 'w-16 h-16',
  xxl: 'w-20 h-20'
};

export default function Logo({ 
  variant = 'horizontal', 
  theme = 'light', 
  size = 'md', 
  className = '',
  style
}: LogoProps) {
  
  // For now, let's inline the logo as SVG to avoid server issues
  if (variant === 'horizontal') {
    const sizeClass = sizeClasses[size];
    return (
      <div className={`${sizeClass} flex items-center justify-center ${className}`} style={style}>
        <svg viewBox="0 0 1400 300" className="w-full h-full" role="img">
          <defs>
            <linearGradient id="gradPurple" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6A00FF"/>
              <stop offset="100%" stopColor="#B85CFF"/>
            </linearGradient>
            <linearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7A2AEF"/>
              <stop offset="100%" stopColor="#C57BFF"/>
            </linearGradient>
          </defs>
          <circle cx="150" cy="150" r="120" fill="url(#gradPurple)"/>
          <polyline points="100,190 150,140 200,190" fill="none" stroke="#FFFFFF" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round"/>
          <polyline points="100,145 150,95 200,145" fill="none" stroke="#FFFFFF" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round"/>
          <text x="320" y="205" fontFamily="Space Grotesk, Inter, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
                fontSize="160" fontWeight="700" fill="url(#textGradient)" letterSpacing="0.5">Clearshot</text>
        </svg>
      </div>
    );
  }

  if (variant === 'icon') {
    const sizeClass = iconSizeClasses[size];
    return (
      <div className={`${sizeClass} flex items-center justify-center ${className}`} style={style}>
        <svg viewBox="0 0 300 300" className="w-full h-full" role="img">
          <defs>
            <linearGradient id="iconGradPurple" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6A00FF"/>
              <stop offset="100%" stopColor="#B85CFF"/>
            </linearGradient>
          </defs>
          <circle cx="150" cy="150" r="120" fill="url(#iconGradPurple)"/>
          <polyline points="100,190 150,140 200,190" fill="none" stroke="#FFFFFF" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round"/>
          <polyline points="100,145 150,95 200,145" fill="none" stroke="#FFFFFF" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    );
  }

  // Fallback for other variants
  const sizeClass = sizeClasses[size];
  return (
    <div className={`${sizeClass} flex items-center justify-center ${className}`} style={style}>
      <div className="text-purple-600 font-bold text-lg">Clearshot</div>
    </div>
  );
}
