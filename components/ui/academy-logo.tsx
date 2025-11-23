interface AcademyLogoProps {
  variant?: 'icon' | 'horizontal' | 'stacked';
  theme?: 'light' | 'dark' | 'auto';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
  className?: string;
}

const sizeClasses = {
  xs: 'w-20 h-8',
  sm: 'w-25 h-20',
  md: 'w-30 h-12',
  lg: 'w-40 h-40',
  xl: 'w-50 h-20',
  xxl: 'w-90 h-36'
};

const iconSizeClasses = {
  xs: 'w-5 h-5',
  sm: 'w-8 h-8',
  md: 'w-10 h-10',
  lg: 'w-16 h-16',
  xl: 'w-20 h-20',
  xxl: 'w-36 h-36'
};

export default function AcademyLogo({ 
  variant = 'icon',
  theme = 'auto',
  size = 'md',
  className = "" 
}: AcademyLogoProps) {
  const sizeClass = variant === 'icon' ? iconSizeClasses[size] : sizeClasses[size];
  
  return (
    <div className={`${sizeClass} flex items-center justify-center ${className}`}>
      <svg height="420" viewBox="0 0 400 420" className="w-full h-auto">
        <title>Clearshot Academy — Icon (Gradient)</title>
        <defs>
          <linearGradient id="gradPurple" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6A00FF"/>
            <stop offset="100%" stopColor="#B85CFF"/>
          </linearGradient>
        </defs>
        <circle cx="200" cy="210" r="200" fill="url(#gradPurple)"/>
        <g stroke="#FFFFFF" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <polygon points="200,134 280.5,210 200,286 119.5,210" strokeWidth="18"/>
          <polyline points="170,216 200,178 230,216" strokeWidth="14"/>
          <circle cx="280.5" cy="210" r="4" fill="#FFFFFF" stroke="none"/>
          <line x1="280.5" y1="210" x2="290.5" y2="260" strokeWidth="10"/>
          <circle cx="290.5" cy="260" r="5" fill="#FFFFFF" stroke="none"/>
          <g stroke="#FFFFFF" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <polygon points="190,134 270.5,210 190,286 109.5,210" strokeWidth="18"/>
            <polyline points="160,216 190,178 220,216" strokeWidth="14"/>
            <circle cx="270.5" cy="210" r="4" fill="#FFFFFF" stroke="none"/>
            <line x1="270.5" y1="210" x2="280.5" y2="260" strokeWidth="10"/>
            <circle cx="280.5" cy="260" r="5" fill="#FFFFFF" stroke="none"/>
          </g>
          <text x="400" y="240" fontFamily="Space Grotesk, Inter, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
                fontSize="180" fontWeight="700" fill="url(#textGradient)" letterSpacing="0.5">Clearshot</text>
          <text x="406" y="360" fontFamily="Space Grotesk, Inter, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
                fontSize="120" fontWeight="600" fill="url(#textGradient)" letterSpacing="1.2">Academy</text>
        </g>
      </svg>
    </div>
  );
}