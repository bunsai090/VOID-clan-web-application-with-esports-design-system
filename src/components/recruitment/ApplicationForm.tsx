import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { sileo } from 'sileo';
import { useClanData } from '../../contexts/ClanDataContext';
import { validateApplication, type ApplicationFormValues, type FieldErrors } from '../../utils/validation';
import { CornerBrackets } from '../common/CornerBrackets';
import { FormField } from '../common/FormField';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';

const initial: ApplicationFormValues = {
  ign: '',
  age: '',
  previousClan: '',
  experience: '',
  reason: '',
  contact: ''
};

export function ApplicationForm() {
  const { submitApplication, data } = useClanData();
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<FieldErrors<keyof ApplicationFormValues>>({});
  const [state, setState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitError, setSubmitError] = useState('');

  const set =
    (key: keyof ApplicationFormValues) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((v) => ({ ...v, [key]: e.target.value }));
      if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
    };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validateApplication(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }
    setState('submitting');
    try {
      await submitApplication({
        ign: values.ign.trim(),
        age: values.age.trim() ? Number(values.age) : null,
        previousClan: values.previousClan.trim(),
        experience: values.experience.trim(),
        reason: values.reason.trim(),
        contact: values.contact.trim()
      });
      sileo.success({
        title: 'Enlistment Submitted',
        description: `Application for [VOID] ${values.ign} received. Leadership will review shortly.`
      });
      setState('success');
      setValues(initial);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Submission failed. Please try again.');
      setState('error');
    }
  };

  const fieldProps = (key: keyof ApplicationFormValues) => ({
    id: key,
    value: values[key],
    onChange: set(key),
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? `${key}-error` : undefined
  });

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-xl md:p-8">
      <CornerBrackets />

      <AnimatePresence mode="wait">
        {state === 'success' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center py-12 text-center"
            role="status"
          >
            <div className="grid size-16 place-items-center rounded-full border border-primary/40 bg-primary/10 shadow-[0_0_20px_rgba(167,139,250,0.3)]">
              <CheckCircle2 className="size-8 text-primary" />
            </div>
            <h3 className="display mt-6 text-2xl font-bold">Application Received</h3>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Our officers will review your dossier and contact you directly. In the meantime, join the VOID Discord server.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button variant="outline" size="lg" onClick={() => setState('idle')}>
                Submit another application
              </Button>
              <a
                href={data.settings.socialLinks.discord}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground shadow-[0_0_15px_-3px_rgba(167,139,250,0.4)] hover:bg-primary/90"
              >
                Open Discord
              </a>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={onSubmit}
            noValidate
            className="space-y-5"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="size-1.5 animate-pulse rounded-full bg-primary" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-wider text-primary">Recruitment Dossier</span>
              </div>
              <h3 className="mt-1 font-heading text-xl font-bold tracking-tight text-foreground">
                Enlistment Application
              </h3>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                Takes under three minutes. Fields marked optional can be left blank.
              </p>
            </div>

            {state === 'error' && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-lg border border-destructive/40 bg-destructive/5 p-3 text-sm text-destructive"
              >
                <AlertTriangle className="mt-0.5 size-4 shrink-0 text-destructive" /> {submitError}
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <FormField id="ign" label="In-game name" error={errors.ign}>
                <Input
                  {...fieldProps('ign')}
                  placeholder="Your ROS IGN"
                  className="h-10 bg-background/50"
                  autoComplete="nickname"
                />
              </FormField>
              <FormField id="age" label="Age" optional error={errors.age}>
                <Input
                  {...fieldProps('age')}
                  inputMode="numeric"
                  placeholder="e.g. 18"
                  className="h-10 bg-background/50"
                />
              </FormField>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <FormField id="previousClan" label="Previous clan" optional error={errors.previousClan}>
                <Input
                  {...fieldProps('previousClan')}
                  placeholder="Leave empty if none"
                  className="h-10 bg-background/50"
                />
              </FormField>
              <FormField
                id="contact"
                label="Contact Handle"
                error={errors.contact}
                hint="Discord username or Facebook link"
              >
                <Input
                  {...fieldProps('contact')}
                  placeholder="Discord: username#0000"
                  className="h-10 bg-background/50"
                />
              </FormField>
            </div>

            <FormField id="experience" label="Competitive gaming experience" error={errors.experience}>
              <Textarea
                {...fieldProps('experience')}
                rows={3}
                placeholder="How long have you played Rules of Survival? Mention ranked tiers, squads, or previous tournament results."
                className="bg-background/50 leading-relaxed"
              />
            </FormField>

            <FormField id="reason" label="Why do you want to join VOID?" error={errors.reason}>
              <Textarea
                {...fieldProps('reason')}
                rows={3}
                placeholder="Tell us what you're looking for in a competitive team and community."
                className="bg-background/50 leading-relaxed"
              />
            </FormField>

            <Button
              type="submit"
              size="lg"
              className="h-11 w-full bg-primary font-medium text-primary-foreground shadow-[0_0_20px_-3px_rgba(167,139,250,0.4)] hover:bg-primary/90"
              disabled={state === 'submitting'}
            >
              {state === 'submitting' ? (
                <>
                  <Loader2 className="size-4 animate-spin" /> Submitting Dossier…
                </>
              ) : (
                <>
                  <Send className="size-4" /> Submit Application
                </>
              )}
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
