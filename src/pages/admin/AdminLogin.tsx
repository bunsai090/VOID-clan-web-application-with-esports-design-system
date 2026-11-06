import React, { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Loader2, Lock } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../../contexts/AuthContext';
import { useClanData } from '../../contexts/ClanDataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { VoidLogo } from '../../components/brand/VoidLogo';
import { FormField } from '../../components/common/FormField';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { DEMO_CREDENTIALS } from '../../utils/clanApi';

export function AdminLogin() {
  useDocumentTitle('Admin sign in');
  const { session, signIn } = useAuth();
  const { data } = useClanData();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as {from?: string;} | null)?.from ?? '/admin';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (session) return <Navigate to={from} replace />;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError('Enter your email and password.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      await signIn(email, password);
      toast.success('Welcome back, commander');
      navigate(from, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign in failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center bg-background px-4 py-12">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" aria-hidden="true" />
      <div className="absolute inset-0 hero-glow" aria-hidden="true" />
      <div className="relative w-full max-w-sm">
        <Link to="/" className="mb-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-3.5" /> Back to site
        </Link>
        <div className="rounded-2xl border border-border bg-card p-8">
          <div className="flex items-center gap-3">
            <VoidLogo size={36} logoUrl={data.settings.logoUrl} />
            <div>
              <h1 className="font-heading text-lg font-bold">Admin console</h1>
              <p className="text-xs text-muted-foreground">Authorized administrators only</p>
            </div>
          </div>
          <form onSubmit={submit} noValidate className="mt-8 space-y-4">
            {error &&
            <p role="alert" className="rounded-lg border border-destructive/40 bg-destructive/5 p-3 text-sm text-destructive">
                {error}
              </p>
            }
            <FormField id="email" label="Email">
              <Input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="h-10" />
            </FormField>
            <FormField id="password" label="Password">
              <Input id="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="h-10" />
            </FormField>
            <Button type="submit" size="lg" className="h-10 w-full" disabled={busy}>
              {busy ? <Loader2 className="size-4 animate-spin" /> : <Lock className="size-4" />} Sign in
            </Button>
          </form>
        </div>
        <div className="mt-4 rounded-xl border border-dashed border-primary/40 bg-primary/5 p-4 text-xs">
          <p className="font-mono uppercase tracking-wider text-primary">Prototype demo login</p>
          <p className="mt-2 text-muted-foreground">
            Email <code className="text-foreground">{DEMO_CREDENTIALS.email}</code> · Password{' '}
            <code className="text-foreground">{DEMO_CREDENTIALS.password}</code>
          </p>
          <button
            type="button"
            className="mt-2 text-primary underline-offset-4 hover:underline"
            onClick={() => {
              setEmail(DEMO_CREDENTIALS.email);
              setPassword(DEMO_CREDENTIALS.password);
            }}>
            
            Fill demo credentials
          </button>
        </div>
      </div>
    </main>);

}