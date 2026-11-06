import React from 'react';
import type { Squad } from '../../types/clan';
import { cn } from '../../utils/cn';

export function SquadEmblem({ squad, className }: {squad: Squad;className?: string;}) {
  if (squad.imageUrl) {
    return <img src={squad.imageUrl} alt={`${squad.name} emblem`} className={cn('aspect-square rounded-xl object-cover', className)} />;
  }
  const letter = squad.name.replace(/^squad\s+/i, '').charAt(0).toUpperCase() || 'S';
  return (
    <div
      role="img"
      aria-label={`${squad.name} emblem`}
      className={cn('relative grid aspect-square place-items-center rounded-xl border border-primary/30 bg-primary/10', className)}>
      
      <svg viewBox="0 0 40 46" className="absolute inset-[18%] h-[64%] w-[64%] text-primary/40" aria-hidden="true">
        <path d="M20 1 39 8v14c0 11-8 19-19 23C9 41 1 33 1 22V8L20 1z" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <span className="relative font-heading text-xl font-bold text-primary">{letter}</span>
    </div>);

}