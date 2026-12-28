import { useEffect, useState, type FormEvent } from 'react';
import type { SupabaseClient } from '@supabase/supabase-js';
import { Mfa } from '../../Mfa';
import { supabase } from '../../lib/supabase';
import { StaffTest, type StaffCommand, type StaffView } from './StaffTest';

const email = 'saul-staff-613@example.invalid';
type Stage = 'checking' | 'login' | 'blocked' | 'verify' | 'staff';

// This RPC belongs only to the isolated TEST installation, not the shared
// migration catalog. The server obtains the tenant, customer and caller.
type TestSchema = {
  public: {
    Tables: Record<never, never>;
    Views: Record<never, never>;
    Functions: {
      contractor_test_staff: {
        Args: { p_command: StaffCommand };
        Returns: StaffView;
      };
    };
  };
};
async function execute(command: StaffCommand) {
  const client = supabase as unknown as SupabaseClient<TestSchema> | null;
  if (!client) throw Error('TEST connection unavailable');
  const { data, error } = await client.rpc('contractor_test_staff', {
    p_command: command,
  });
  if (error || !data || data.company !== 'Saul 2 Paul Builders and Gutters')
    throw Error('TEST workspace unavailable');
  return data;
}

export function StaffSession() {
  const [stage, setStage] = useState<Stage>('checking');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!supabase) return;
    const client = supabase;
    let revision = 0;
    const { data } = client.auth.onAuthStateChange((_event, session) => {
      const current = ++revision;
      setMessage('');
      if (!session) return setStage('login');
      if (session.user.email !== email) return setStage('blocked');
      setStage('checking');
      // Wait for Supabase to release its auth lock before checking the user.
      window.setTimeout(async () => {
        if (current !== revision) return;
        try {
          const {
            data: { user },
            error,
          } = await client.auth.getUser();
          if (
            error ||
            !user ||
            user.id !== session.user.id ||
            user.email !== email ||
            !user.email_confirmed_at ||
            user.is_anonymous
          )
            throw Error('TEST identity required');
          const level = await client.auth.mfa.getAuthenticatorAssuranceLevel();
          if (level.error) throw level.error;
          if (current === revision)
            setStage(level.data.currentLevel === 'aal2' ? 'staff' : 'verify');
        } catch {
          if (current === revision) setStage('blocked');
        }
      }, 0);
    });
    return () => {
      revision++;
      data.subscription.unsubscribe();
    };
  }, []);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase || busy) return;
    const form = event.currentTarget;
    const password = String(new FormData(form).get('password') ?? '');
    form.reset();
    setBusy(true);
    try {
      const result = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (result.error) throw result.error;
    } catch {
      setMessage('Unable to sign in with the TEST account.');
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    setStage('checking');
    try {
      const result = await supabase?.auth.signOut({ scope: 'local' });
      if (!result || result.error) throw Error('Sign-out unavailable');
      setStage('login');
    } catch {
      setStage('blocked');
      setMessage(
        'Sign-out could not be confirmed. Close this private session.',
      );
    }
  }

  if (supabase && stage === 'staff')
    return <StaffTest execute={execute} onSignOut={() => void signOut()} />;
  return (
    <main className="staff-test">
      <div className="st-bar">
        <strong>Propel Contractor Suite</strong>
      </div>
      <section className="st-signin">
        <div className="st-kicker">Saul 2 Paul · TEST only</div>
        <h1>Staff sign-in</h1>
        {!supabase || stage === 'blocked' ? (
          <p role="alert">
            Access unavailable. Use a separate private browser session for the
            approved TEST identity.
          </p>
        ) : stage === 'checking' ? (
          <p role="status">Checking staff access…</p>
        ) : stage === 'verify' ? (
          <>
            <Mfa />
            <button
              type="button"
              className="st-quiet"
              onClick={() => void signOut()}
            >
              Sign out
            </button>
          </>
        ) : (
          <form onSubmit={login}>
            <label>
              TEST staff email
              <input
                type="email"
                autoComplete="username"
                value={email}
                readOnly
              />
            </label>
            <label>
              Password
              <input
                type="password"
                autoComplete="current-password"
                name="password"
                required
              />
            </label>
            <button type="submit" disabled={busy}>
              Sign in
            </button>
          </form>
        )}
        {message && <p role="alert">{message}</p>}
      </section>
    </main>
  );
}
