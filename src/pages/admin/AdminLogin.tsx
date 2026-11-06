import React, { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Loader2, Lock } from 'lucide-react';
import { sileo } from 'sileo';
import { toast } from 'sonner';
import { useAuth } from '../../contexts/AuthContext';
import { useClanData } from '../../contexts/ClanDataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { VoidLogo } from '../../components/brand/VoidLogo';
import { CornerBrackets } from '../../components/common/CornerBrackets';
import { FormField } from '../../components/common/FormField';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { DEMO_CREDENTIALS } from '../../utils/clanApi';

export function AdminLogin() {
  useDocumentTitle('Admin Sign In — VOID');
  const { session, signIn } = useAuth();
  const { data } = useClanData();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/admin';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (session) return <Navigate to={from} replace />;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError('Enter your email and password.');
      sileo.warning({
        title: 'Missing Credentials',
        description: 'Please enter both your email and password to proceed.'
      });
      return;
    }
    setBusy(true);
    setError('');
    try {
      await signIn(email, password);
      sileo.success({
        title: 'Welcome back, Commander',
        description: `Signed in as ${email}. VOID command console active.`
      });
      navigate(from, { replace: true });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Sign in failed';
      setError(msg);
      sileo.error({
        title: 'Authentication Denied',
        description: msg
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center bg-background px-4 py-12">
      <div
        className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
        aria-hidden="true"
      />
      <div className="absolute inset-0 hero-glow opacity-60" aria-hidden="true" />

      <div className="relative w-full max-w-sm">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" /> Back to public site
        </Link>

        {/* Tactical Login Card */}
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-2xl">
          <CornerBrackets />

          <div className="flex items-center gap-3">
            <VoidLogo size={38} logoUrl={data.settings.logoUrl} />
            <div>
              <h1 className="font-heading text-lg font-bold tracking-tight text-foreground">Admin Console</h1>
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Authorized Personnel Only
              </p>
            </div>
          </div>

          <form onSubmit={submit} noValidate className="mt-8 space-y-4">
            {error && (
              <p
                role="alert"
                className="rounded-lg border border-destructive/40 bg-destructive/5 p-3 text-xs text-destructive"
              >
                {error}
              </p>
            )}

            <FormField id="email" label="Email Address">
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="admin@void.gg"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-10 bg-background/50"
              />
            </FormField>

            <FormField id="password" label="Password">
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-10 bg-background/50"
              />
            </FormField>

            <Button
              type="submit"
              size="lg"
              className="mt-2 h-11 w-full bg-primary font-medium text-primary-foreground shadow-[0_0_20px_-3px_rgba(167,139,250,0.4)] hover:bg-primary/90"
              disabled={busy}
            >
              {busy ? (
                <>
                  <Loader2 className="size-4 animate-spin" /> Verifying…
                </>
              ) : (
                <>
                  <Lock className="size-4" /> Authenticate
                </>
              )}
            </Button>
          </form>
        </div>

        {/* Prototype Demo Credential Helper Card */}
        <div className="mt-4 rounded-xl border border-dashed border-primary/40 bg-primary/5 p-4 text-xs">
          <p className="font-mono uppercase tracking-wider text-primary font-semibold">Prototype Demo Access</p>
          <p className="mt-1.5 text-muted-foreground">
            Email: <code className="rounded bg-background/60 px-1 text-foreground">{DEMO_CREDENTIALS.email}</code>
            <br />
            Password: <code className="rounded bg-background/60 px-1 text-foreground">{DEMO_CREDENTIALS.password}</code>
          </p>
          <button
            type="button"
            className="mt-2 font-mono text-[11px] uppercase tracking-wider text-primary underline underline-offset-4 hover:text-primary/80"
            onClick={() => {
              setEmail(DEMO_CREDENTIALS.email);
              setPassword(DEMO_CREDENTIALS.password);
            }}
          >
            Auto-fill credentials
          </button>
        </div>
      </div>
    </main>
  );
}
