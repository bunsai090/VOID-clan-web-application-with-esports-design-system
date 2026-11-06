import React from 'react';
import { cn } from '../../utils/cn';

interface VoidLogoProps {
  size?: number;
  logoUrl?: string;
  className?: string;
}

export function VoidLogo({ size = 32, logoUrl, className }: VoidLogoProps) {
  if (logoUrl) {
    return (
      <img
        src={logoUrl}
        alt="VOID logo"
        width={size}
        height={size}
        className={cn('rounded-lg object-cover', className)}
        style={{ width: size, height: size }} />);


  }
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      aria-hidden="true"
      className={cn('shrink-0', className)}>
      
      <rect x="1" y="1" width="38" height="38" rx="9" className="fill-foreground" />
      <path d="M10 11h5.2L20 24.4 24.8 11H30l-7.6 19h-4.8L10 11z" className="fill-background" />
      <rect x="26" y="26" width="4" height="4" rx="1" className="fill-primary" />
    </svg>);

}