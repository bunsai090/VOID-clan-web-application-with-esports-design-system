import React from 'react';
import { cn } from '../../utils/cn';
import { initials } from '../../utils/format';

interface MemberAvatarProps {
  ign: string;
  src?: string;
  className?: string;
  textClassName?: string;
}

export function MemberAvatar({ ign, src, className, textClassName }: MemberAvatarProps) {
  if (src) {
    return (
      <img
        src={src}
        alt={`${ign} profile picture`}
        className={cn('aspect-square object-cover bg-secondary', className)}
        loading="lazy" />);


  }
  return (
    <div
      role="img"
      aria-label={`${ign} monogram`}
      className={cn(
        'relative grid aspect-square place-items-center overflow-hidden bg-secondary bg-grid',
        className
      )}>
      
      <span className={cn('font-mono font-semibold tracking-wider text-primary', textClassName)}>
        {initials(ign)}
      </span>
    </div>);

}