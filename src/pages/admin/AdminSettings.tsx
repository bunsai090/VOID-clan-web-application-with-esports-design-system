import React, { useEffect, useState } from 'react';
import { Loader2, RotateCcw, Save } from 'lucide-react';
import toast from 'react-hot-toast';
import { useClanData } from '../../contexts/ClanDataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import { ImageUploadField } from '../../components/admin/ImageUploadField';
import { FormField } from '../../components/common/FormField';
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle } from
'../../components/ui/AlertDialog';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Textarea } from '../../components/ui/Textarea';
import type { ClanSettings } from '../../types/clan';
import { linesToList, listToLines } from '../../utils/format';

type ListKey = 'founders' | 'recruitmentRequirements' | 'expectedBehavior' | 'clanRules';
const listKeys: ListKey[] = ['founders', 'recruitmentRequirements', 'expectedBehavior', 'clanRules'];

export function AdminSettings() {
  useDocumentTitle('Settings');
  const { data, loading, saveSettings, reset } = useClanData();
  const [draft, setDraft] = useState<ClanSettings>(data.settings);
  const [lists, setLists] = useState<Record<ListKey, string>>(() => toLines(data.settings));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [resetting, setResetting] = useState(false);

  useEffect(() => {
    if (!loading) {
      setDraft(data.settings);
      setLists(toLines(data.settings));
    }
    // Re-sync only when data finishes loading or is reset.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading, data.settings]);

  const set = <K extends keyof ClanSettings,>(key: K, value: ClanSettings[K]) => setDraft((d) => ({ ...d, [key]: value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!draft.clanName.trim()) next.clanName = 'Clan name is required.';
    if (!draft.clanTag.trim()) next.clanTag = 'Clan tag is required.';else
    if (draft.clanTag.trim().length > 6) next.clanTag = 'Keep the tag to 6 characters or fewer.';
    if (!draft.slogan.trim()) next.slogan = 'Slogan is required.';
    const urlFields: (keyof ClanSettings['socialLinks'])[] = ['discord', 'facebook'];
    urlFields.forEach((k) => {
      const v = draft.socialLinks[k].trim();
      if (v && !/^https?:\/\//.test(v)) next[k] = 'Enter a full URL starting with https://';
    });
    setErrors(next);
    if (Object.keys(next).length) {
      toast.error('Please fix the highlighted fields');
      return;
    }
    setSaving(true);
    try {
      await saveSettings({
        ...draft,
        clanName: draft.clanName.trim(),
        clanTag: draft.clanTag.trim().toUpperCase(),
        founders: linesToList(lists.founders),
        recruitmentRequirements: linesToList(lists.recruitmentRequirements),
        expectedBehavior: linesToList(lists.expectedBehavior),
        clanRules: linesToList(lists.clanRules)
      });
      toast.success('Website settings saved');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not save settings');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    setResetting(true);
    try {
      await reset();
      toast.success('Sample data restored');
      setResetOpen(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Reset failed');
    } finally {
      setResetting(false);
    }
  };

  const section = 'rounded-xl border border-border bg-card p-6 space-y-5';

  return (
    <form onSubmit={submit} noValidate className="mx-auto max-w-3xl space-y-6">
      <AdminPageHeader
        title="Website settings"
        description="Clan identity, public copy, social links and recruitment content."
        actions={
        <Button type="submit" disabled={saving || loading}>
            {saving ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />} Save changes
          </Button>
        } />
      

      <section className={section} aria-labelledby="s-identity">
        <h2 id="s-identity" className="font-semibold">Identity</h2>
        <ImageUploadField label="Clan logo" value={draft.logoUrl} onChange={(v) => set('logoUrl', v)} maxSize={256} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <FormField id="s-name" label="Clan name" error={errors.clanName}>
            <Input id="s-name" value={draft.clanName} onChange={(e) => set('clanName', e.target.value)} />
          </FormField>
          <FormField id="s-tag" label="Clan tag" error={errors.clanTag}>
            <Input id="s-tag" value={draft.clanTag} onChange={(e) => set('clanTag', e.target.value)} />
          </FormField>
          <FormField id="s-game" label="Game title">
            <Input id="s-game" value={draft.game} onChange={(e) => set('game', e.target.value)} placeholder="ROS REBORN V2" />
          </FormField>
          <FormField id="s-founded" label="Founding date" hint='e.g. "2024"'>
            <Input id="s-founded" value={draft.foundingDate} onChange={(e) => set('foundingDate', e.target.value)} />
          </FormField>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField id="s-slogan" label="Slogan" error={errors.slogan}>
            <Input id="s-slogan" value={draft.slogan} onChange={(e) => set('slogan', e.target.value)} />
          </FormField>
          <FormField id="s-tagline" label="Tagline">
            <Input id="s-tagline" value={draft.tagline} onChange={(e) => set('tagline', e.target.value)} />
          </FormField>
        </div>
      </section>

      <section className={section} aria-labelledby="s-about">
        <h2 id="s-about" className="font-semibold">About content</h2>
        <FormField id="s-desc" label="Short description" hint="Shown in the home hero and About header.">
          <Textarea id="s-desc" rows={3} value={draft.description} onChange={(e) => set('description', e.target.value)} />
        </FormField>
        <FormField id="s-bg" label="Clan background">
          <Textarea id="s-bg" rows={4} value={draft.background} onChange={(e) => set('background', e.target.value)} />
        </FormField>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField id="s-mission" label="Mission">
            <Textarea id="s-mission" rows={3} value={draft.mission} onChange={(e) => set('mission', e.target.value)} />
          </FormField>
          <FormField id="s-vision" label="Vision">
            <Textarea id="s-vision" rows={3} value={draft.vision} onChange={(e) => set('vision', e.target.value)} />
          </FormField>
        </div>
        <FormField id="s-founders" label="Founders" hint="One IGN per line.">
          <Textarea id="s-founders" rows={3} value={lists.founders} onChange={(e) => setLists((l) => ({ ...l, founders: e.target.value }))} />
        </FormField>
      </section>

      <section className={section} aria-labelledby="s-social">
        <h2 id="s-social" className="font-semibold">Social links</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField id="s-discord" label="Discord invite" error={errors.discord}>
            <Input id="s-discord" value={draft.socialLinks.discord} onChange={(e) => set('socialLinks', { ...draft.socialLinks, discord: e.target.value })} />
          </FormField>
          <FormField id="s-facebook" label="Facebook page" error={errors.facebook}>
            <Input id="s-facebook" value={draft.socialLinks.facebook} onChange={(e) => set('socialLinks', { ...draft.socialLinks, facebook: e.target.value })} />
          </FormField>
        </div>
      </section>

      <section className={section} aria-labelledby="s-recruit">
        <h2 id="s-recruit" className="font-semibold">Recruitment</h2>
        {listKeys.slice(1).map((k) =>
        <FormField key={k} id={`s-${k}`} label={listLabels[k]} hint="One item per line.">
            <Textarea id={`s-${k}`} rows={4} value={lists[k]} onChange={(e) => setLists((l) => ({ ...l, [k]: e.target.value }))} />
          </FormField>
        )}
      </section>

      <section className="rounded-xl border border-destructive/40 p-6" aria-labelledby="s-danger">
        <h2 id="s-danger" className="font-semibold text-destructive">Reset sample data</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Replaces every member, squad, achievement, history entry, image, application and setting with the original sample content.
        </p>
        <Button type="button" variant="destructive" className="mt-4" onClick={() => setResetOpen(true)}>
          <RotateCcw className="size-4" /> Reset all data
        </Button>
      </section>

      <AlertDialog open={resetOpen} onOpenChange={(o) => !resetting && setResetOpen(o)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Reset all clan data?</AlertDialogTitle>
            <AlertDialogDescription>All changes made in this browser will be lost. This cannot be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setResetOpen(false)} disabled={resetting}>
              Cancel
            </AlertDialogCancel>
            <Button variant="destructive" onClick={handleReset} disabled={resetting}>
              {resetting && <Loader2 className="size-4 animate-spin" />} Reset data
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </form>);

}

const listLabels: Record<ListKey, string> = {
  founders: 'Founders',
  recruitmentRequirements: 'Recruitment requirements',
  expectedBehavior: 'Expected behavior',
  clanRules: 'Clan rules'
};

function toLines(s: ClanSettings): Record<ListKey, string> {
  return {
    founders: listToLines(s.founders),
    recruitmentRequirements: listToLines(s.recruitmentRequirements),
    expectedBehavior: listToLines(s.expectedBehavior),
    clanRules: listToLines(s.clanRules)
  };
}