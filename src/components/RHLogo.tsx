import React from 'react';

interface RHLogoProps {
  className?: string;
  size?: number | string;
}

export const RHLogo: React.FC<RHLogoProps> = ({ className = "w-9 h-9", size }) => {
  return (
    <div 
      className={`relative inline-flex items-center justify-center bg-white rounded-lg p-1 border border-slate-200/80 shadow-sm select-none shrink-0 overflow-hidden ${className}`}
      style={size ? { width: size, height: size } : undefined}
    >
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Background White */}
        <rect width="120" height="120" rx="10" fill="#FFFFFF" />
        
        {/* RH Blue Serif Text */}
        <text
          x="60"
          y="70"
          textAnchor="middle"
          fill="#1A248C"
          fontSize="72"
          fontWeight="bold"
          fontFamily="Times New Roman, Georgia, 'DejaVu Serif', serif"
          letterSpacing="-3"
        >
          RH
        </text>

        {/* CONSEIL Green Text */}
        <text
          x="60"
          y="104"
          textAnchor="middle"
          fill="#067E2B"
          fontSize="22"
          fontWeight="900"
          fontFamily="'Arial Black', 'Trebuchet MS', system-ui, sans-serif"
          letterSpacing="1"
        >
          CONSEIL
        </text>
      </svg>
    </div>
  );
};

export default RHLogo;
