import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { LinkButton } from '../components/common/LinkButton';

export function NotFound() {
  useDocumentTitle('Page not found');
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" aria-hidden="true" />
      <div className="absolute inset-0 hero-glow" aria-hidden="true" />
      <div className="container relative text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="display mt-6 text-[clamp(5rem,18vw,12rem)] leading-none text-primary/90">404</h1>
        <h2 className="display mt-4 text-2xl md:text-3xl">Lost in the void.</h2>
        <p className="mx-auto mt-4 max-w-md text-muted-foreground">
          This page has been eliminated — or it never dropped in. Head back to base.
        </p>
        <LinkButton to="/" size="xl" className="mt-10">
          <ArrowLeft /> Back to home
        </LinkButton>
      </div>
    </section>);

}