import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { cn } from '../../utils/cn';

interface PagerProps {
  page: number;
  pageCount: number;
  onPage: (page: number) => void;
}

export function Pager({ page, pageCount, onPage }: PagerProps) {
  if (pageCount <= 1) return null;
  return (
    <nav className="flex items-center justify-center gap-1" aria-label="Pagination">
      <Button variant="ghost" size="icon" onClick={() => onPage(page - 1)} disabled={page === 1} aria-label="Previous page">
        <ChevronLeft className="size-4" />
      </Button>
      {Array.from({ length: pageCount }, (_, i) => i + 1).map((p) =>
      <button
        key={p}
        onClick={() => onPage(p)}
        aria-current={p === page ? 'page' : undefined}
        className={cn(
          'size-8 rounded-lg font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          p === page ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
        )}>
        
          {String(p).padStart(2, '0')}
        </button>
      )}
      <Button variant="ghost" size="icon" onClick={() => onPage(page + 1)} disabled={page === pageCount} aria-label="Next page">
        <ChevronRight className="size-4" />
      </Button>
    </nav>);

}