import React from 'react';
import { motion } from 'framer-motion';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}

export function PageHeader({ eyebrow, title, description, children }: PageHeaderProps) {
  return (
    <header className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0 bg-grid [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
      <div className="absolute inset-0 hero-glow opacity-60" aria-hidden="true" />
      <div className="container relative py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl">
          
          <p className="eyebrow mb-4 flex items-center gap-2">
            <span className="h-px w-6 bg-primary" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="display text-4xl md:text-6xl">{title}</h1>
          {description && <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{description}</p>}
          {children && <div className="mt-8">{children}</div>}
        </motion.div>
      </div>
    </header>);

}