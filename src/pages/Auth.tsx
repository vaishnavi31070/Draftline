import { supabase } from '../lib/supabase';
import { useState } from 'react';
import type React from 'react';
import type { Row, View } from '../types/resume';

import Btn from '../components/Btn';
import Logo from '../components/Logo';
import Field from '../components/Field';

import { Link } from 'react-router-dom';

export default function Auth({
  mode,
  go,
}: {
  mode: 'login' | 'register';
  go: (v: View) => void;
}) {
  const [f, setF] = useState<Row>({
    name: '',
    email: '',
    password: '',
  });

  const [err, setErr] = useState<Row>({});
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    const x: Row = {};

    if (mode === 'register' && f.name.trim().length < 2)
      x.name = 'Enter your full name';

    if (!/^\S+@\S+\.\S+$/.test(f.email))
      x.email = 'Enter an email like name@example.com';

    if (f.password.length < 8)
      x.password = 'Use at least 8 characters';

    setErr(x);
    setMsg('');

    if (Object.keys(x).length) return;

    setBusy(true);

    const { data, error } =
      mode === 'register'
        ? await supabase.auth.signUp({
            email: f.email,
            password: f.password,
            options: {
              data: { name: f.name.trim() },
              emailRedirectTo: location.origin,
            },
          })
        : await supabase.auth.signInWithPassword({
            email: f.email,
            password: f.password,
          });

    setBusy(false);

    if (error)
      setMsg(error.message);
    else if (!data.session)
      setMsg('Check your email to confirm your account, then log in.');
  };

  const set = (k: string) => (v: string) =>
    setF({ ...f, [k]: v });

  return (
    <main className="grid min-h-screen place-items-center p-5">
      <form
        noValidate
        onSubmit={submit}
        className="w-full max-w-sm space-y-4 rounded-2xl border border-line bg-card p-8 shadow-xl"
      >
        <Logo go={() => go('landing')} />

        <h1 className="font-display text-2xl">
          {mode === 'login'
            ? 'Welcome back'
            : 'Create your account'}
        </h1>

        {mode === 'register' && (
          <Field
            label="Name"
            value={f.name}
            onChange={set('name')}
            error={err.name}
          />
        )}

        <Field
          label="Email"
          type="email"
          value={f.email}
          onChange={set('email')}
          error={err.email}
        />

        <Field
          label="Password"
          type={show ? 'text' : 'password'}
          value={f.password}
          onChange={set('password')}
          error={err.password}
        />

        <button
          type="button"
          aria-pressed={show}
          className="text-sm text-brand"
          onClick={() => setShow(!show)}
        >
          {show ? 'Hide password' : 'Show password'}
        </button>

        {msg && (
          <p role="alert" className="text-sm">
            {msg}
          </p>
        )}
        {mode==='login'&&<Link className="block text-sm text-brand" to="/forgot-password">Forgot password?</Link>}
        <Btn
          type="submit"
          disabled={busy}
          className="w-full"
        >
          {busy
            ? 'Please wait…'
            : mode === 'login'
              ? 'Log in'
              : 'Create account'}
        </Btn>

        <button
          type="button"
          className="text-sm text-brand"
          onClick={() =>
            go(mode === 'login' ? 'register' : 'login')
          }
        >
          {mode === 'login'
            ? 'New here? Create an account'
            : 'Have an account? Log in'}
        </button>
      </form>
    </main>
  );
}