import React from 'react';
import { Check, Facebook, MessageCircle, ShieldCheck } from 'lucide-react';
import { useClanData } from '../contexts/ClanDataContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { PageHeader } from '../components/common/PageHeader';
import { Reveal } from '../components/common/Reveal';
import { ApplicationForm } from '../components/recruitment/ApplicationForm';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/Accordion';

const steps = ['Submit the application form', 'An officer reviews it within a few days', 'Trial matches with a squad', 'Receive the [VOID] tag'];

export function Recruitment() {
  useDocumentTitle('Recruitment');
  const { data } = useClanData();
  const { settings } = data;

  return (
    <>
      <PageHeader
        eyebrow="Recruitment open"
        title={`Join ${settings.clanName}`}
        description={`${settings.clanName} recruits players who value discipline, communication and loyalty. If that sounds like you, read the requirements and apply below.`} />
      
      <div className="container grid gap-12 py-16 lg:grid-cols-[1fr_520px]">
        <div className="space-y-12">
          <Reveal>
            <section aria-labelledby="req-heading">
              <h2 id="req-heading" className="eyebrow mb-4">Requirements</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {settings.recruitmentRequirements.map((r) =>
                <li key={r} className="flex gap-3 rounded-xl border border-border bg-card p-4 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" /> {r}
                  </li>
                )}
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <section aria-labelledby="behavior-heading">
              <h2 id="behavior-heading" className="eyebrow mb-4">Expected behavior</h2>
              <ul className="space-y-3">
                {settings.expectedBehavior.map((b) =>
                <li key={b} className="flex gap-3 text-sm">
                    <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" /> {b}
                  </li>
                )}
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <section aria-labelledby="rules-heading">
              <h2 id="rules-heading" className="eyebrow mb-4">Clan rules</h2>
              <Accordion type="single" collapsible className="rounded-xl border border-border bg-card px-5">
                {settings.clanRules.map((rule, i) =>
                <AccordionItem key={rule} value={`rule-${i}`}>
                    <AccordionTrigger className="text-sm">
                      <span className="flex gap-3">
                        <span className="font-mono text-xs text-primary">{String(i + 1).padStart(2, '0')}</span>
                        {rule.split(/[—.]/)[0].trim()}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="pl-8 text-muted-foreground">{rule}</AccordionContent>
                  </AccordionItem>
                )}
              </Accordion>
            </section>
          </Reveal>

          <Reveal>
            <section aria-labelledby="how-heading">
              <h2 id="how-heading" className="eyebrow mb-4">How to apply</h2>
              <ol className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
                {steps.map((s, i) =>
                <li key={s} className="bg-card p-4">
                    <span className="font-mono text-xs text-primary">0{i + 1}</span>
                    <p className="mt-2 text-sm">{s}</p>
                  </li>
                )}
              </ol>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={settings.socialLinks.discord} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-4 text-sm transition-colors hover:border-primary/50">
                  <MessageCircle className="size-4" aria-hidden="true" /> Join Discord
                </a>
                <a href={settings.socialLinks.facebook} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-4 text-sm transition-colors hover:border-primary/50">
                  <Facebook className="size-4" aria-hidden="true" /> Facebook page
                </a>
              </div>
            </section>
          </Reveal>
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <ApplicationForm />
        </div>
      </div>
    </>);

}