import React, { useState } from 'react';

interface YirtechLogoProps {
  className?: string;
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export const YirtechLogo: React.FC<YirtechLogoProps> = ({
  className = '',
  variant = 'light',
  size = 'md',
}) => {
  const [imgError, setImgError] = useState(false);
  const isLight = variant === 'light';

  const sizeClasses = {
    sm: 'h-8',
    md: 'h-9 sm:h-10',
    lg: 'h-11 sm:h-12',
  }[size];

  if (imgError) {
    return (
      <div className={`inline-flex items-baseline select-none tracking-tight ${className}`}>
        <span className={`text-2xl font-black ${isLight ? 'text-white' : 'text-[#0e2246]'}`}>
          YIRTECH
        </span>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <img
        src="/assets/aistudio/yirtech_logo_jun_2026_42cbb7d6.png"
        alt="YIRTECH"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`${sizeClasses} w-auto object-contain transition-opacity duration-200 ${
          isLight
            ? 'grayscale invert contrast-[1.8] brightness-110 mix-blend-screen'
            : 'mix-blend-multiply'
        }`}
      />
    </div>
  );
};

