import React from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { cn } from '../../utils/cn';

type Variant = 'default' | 'outline' | 'ghost';
type Size = 'default' | 'lg' | 'xl';

interface LinkButtonProps extends LinkProps {
  variant?: Variant;
  size?: Size;
}

const variants: Record<Variant, string> = {
  default: 'bg-primary text-primary-foreground hover:bg-primary/90',
  outline: 'border border-border bg-background/40 text-foreground backdrop-blur hover:border-primary/50 hover:bg-secondary',
  ghost: 'text-foreground hover:bg-secondary'
};

const sizes: Record<Size, string> = {
  default: 'h-8 px-3 text-sm',
  lg: 'h-9 px-4 text-sm',
  xl: 'h-12 px-6 text-sm'
};

/** Router link styled like the design-system Button. */
export function LinkButton({ variant = 'default', size = 'default', className, ...props }: LinkButtonProps) {
  return (
    <Link
      className={cn(
        'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-all focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 [&_svg]:size-4',
        variants[variant],
        sizes[size],
        className
      )}
      {...props} />);


}