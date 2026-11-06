import React, { useState } from 'react';
import { Check, Eye, Loader2, X } from 'lucide-react';
import type { Application, ApplicationStatus } from '../../types/clan';
import { formatDate } from '../../utils/format';
import { Button } from '../ui/Button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/Dialog';
import { ApplicationStatusBadge } from './ApplicationStatusBadge';

interface ApplicationDialogProps {
  application: Application | null;
  onOpenChange: (open: boolean) => void;
  onUpdate: (app: Application, status: ApplicationStatus, createMember: boolean) => Promise<void>;
}

export function ApplicationDialog({ application, onOpenChange, onUpdate }: ApplicationDialogProps) {
  const [busy, setBusy] = useState<ApplicationStatus | null>(null);
  const [createMember, setCreateMember] = useState(true);

  const act = async (status: ApplicationStatus) => {
    if (!application) return;
    setBusy(status);
    try {
      await onUpdate(application, status, createMember);
      onOpenChange(false);
    } catch {

      // toast handled by caller
    } finally {setBusy(null);
    }
  };

  const fields: [string, string][] = application ?
  [
  ['Age', application.age ? String(application.age) : 'Not provided'],
  ['Previous clan', application.previousClan || 'None'],
  ['Contact', application.contact],
  ['Submitted', formatDate(application.submittedAt, 'MMM d, yyyy · HH:mm')]] :

  [];

  return (
    <Dialog open={!!application} onOpenChange={(o) => !busy && onOpenChange(o)}>
      <DialogContent className="sm:max-w-lg">
        {application &&
        <>
            <DialogHeader>
              <div className="flex items-center gap-3">
                <DialogTitle className="text-xl">{application.ign}</DialogTitle>
                <ApplicationStatusBadge status={application.status} />
              </div>
              <DialogDescription>Review this application and update its status.</DialogDescription>
            </DialogHeader>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border text-sm">
              {fields.map(([k, v]) =>
            <div key={k} className="bg-card p-3">
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{k}</dt>
                  <dd className="mt-1 break-words">{v}</dd>
                </div>
            )}
            </dl>
            <div className="space-y-4 text-sm">
              <div>
                <h3 className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Gaming experience</h3>
                <p className="mt-1">{application.experience}</p>
              </div>
              <div>
                <h3 className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Reason for joining</h3>
                <p className="mt-1">{application.reason}</p>
              </div>
            </div>
            {application.status !== 'approved' &&
          <label className="flex items-center gap-3 rounded-lg border border-border p-3 text-sm">
                <input type="checkbox" checked={createMember} onChange={(e) => setCreateMember(e.target.checked)} className="size-4 accent-primary" />
                On approval, add {application.ign} to the member roster
              </label>
          }
            <DialogFooter className="flex-col gap-2 sm:flex-row">
              <Button variant="outline" onClick={() => act('reviewing')} disabled={!!busy || application.status === 'reviewing'}>
                {busy === 'reviewing' ? <Loader2 className="size-4 animate-spin" /> : <Eye className="size-4" />} Mark reviewing
              </Button>
              <Button variant="destructive" onClick={() => act('rejected')} disabled={!!busy || application.status === 'rejected'}>
                {busy === 'rejected' ? <Loader2 className="size-4 animate-spin" /> : <X className="size-4" />} Reject
              </Button>
              <Button onClick={() => act('approved')} disabled={!!busy || application.status === 'approved'}>
                {busy === 'approved' ? <Loader2 className="size-4 animate-spin" /> : <Check className="size-4" />} Approve
              </Button>
            </DialogFooter>
          </>
        }
      </DialogContent>
    </Dialog>);

}