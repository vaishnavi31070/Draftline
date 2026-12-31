import { useState, useEffect } from 'react';
import type React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { Resume, Row, View } from './types/resume';

import Btn from './components/Btn';
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Editor from './pages/Editor';
import Password from './pages/Password';

import { today } from './data/sample';
import { load, sync } from './lib/storage';
import { supabase } from './lib/supabase';

export default function App() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const [, section = '', id] = pathname.split('/');
  const view = (
    ['login', 'register', 'dashboard', 'editor'].includes(section)
      ? section
      : 'landing'
  ) as View;

  const setView = (v: View) =>
    navigate(v === 'landing' ? '/' : '/' + v);

  const [list, setList] = useState<Resume[]>([]);
  const [userId, setUserId] = useState('');
  const [user, setUser] = useState<Row>({ name: '', email: '' });

  const [ready, setReady] = useState(false);
  const [loadedFor, setLoadedFor] = useState('');
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      const u = session?.user;

      setUserId(u?.id ?? '');
      setUser({
        name: u?.user_metadata.name || u?.email || '',
        email: u?.email || '',
      });
      setReady(true);

      if (event === 'INITIAL_SESSION' && u && window.location.pathname === '/')
        navigate('/dashboard', { replace: true });

      if (event === 'SIGNED_OUT') {
        setList([]);
        setLoadedFor('');
        setDraft(null);
        setDirty(false);
        navigate('/');
      }
    });

    return () => data.subscription.unsubscribe();
  }, []);

  const refresh = () => {
    setFailed(false);

    load()
      .then((l) => {
        setList(l);
        setLoadedFor(userId);
      })
      .catch(() => setFailed(true));
  };

  useEffect(() => {
    if (userId) refresh();
  }, [userId]);

  useEffect(() => {
    if (userId && (view === 'login' || view === 'register'))
      navigate('/dashboard', { replace: true });
  }, [userId, view]);

  const [draft, setDraft] = useState<Resume | null>(null);
  const [dirty, setDirty] = useState(false);

  const loaded = !!userId && loadedFor === userId;

  // Restore the resume named in the address, e.g. after a refresh
  useEffect(() => {
    if (view !== 'editor' || !loaded || draft?.id === id) return;

    const found = list.find((r) => r.id === id);

    if (found) {
      setDraft(found);
      setDirty(false);
    } else {
      navigate('/dashboard', { replace: true });
    }
  }, [view, id, loaded]);

  useEffect(() => {
    if (!dirty || view !== 'editor') return;

    const warn = (e: BeforeUnloadEvent) => e.preventDefault();

    window.addEventListener('beforeunload', warn);

    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty, view]);

  const [tab, setTab] = useState<'edit' | 'preview'>('edit');
  const [toast, setToast] = useState('');
  const [ask, setAsk] = useState<{ text: string; yes: () => void } | null>(
    null
  );

  useEffect(() => {
    if (!toast) return;

    const t = setTimeout(() => setToast(''), 4000);

    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  const persist = async (next: Resume[], msg: string) => {
    try {
      await sync(list, next, userId);
      setList(next);
      setToast(msg);
      return true;
    } catch {
      setToast('Could not save. Check your connection and try again.');
      return false;
    }
  };

  const open = (r: Resume, t: 'edit' | 'preview' = 'edit') => {
    setDraft(r);
    setTab(t);
    setDirty(false);
    navigate('/editor/' + r.id);
  };

  const change = (p: Partial<Resume>) => {
    setDraft((d) => d && { ...d, ...p });
    setDirty(true);
  };

  const save = async () => {
    if (!draft) return;

    if (!draft.title.trim())
      return setToast('Add a resume title before saving.');

    const r = { ...draft, updated: today() };

    if (
      await persist(
        list.some((x) => x.id === r.id)
          ? list.map((x) => (x.id === r.id ? r : x))
          : [r, ...list],
        'Resume saved'
      )
    ) {
      setDraft(r);
      setDirty(false);
    }
  };

  const back = () =>
    dirty
      ? setAsk({
          text: 'Leave without saving your changes?',
          yes: () => {
            setDirty(false);
            setDraft(null);
            setView('dashboard');
          },
        })
      : setView('dashboard');

  let page: React.ReactNode;

  if(section==='forgot-password')page=<Password key={section} mode="forgot" signedIn={!!userId}/>;
  else if(section==='reset-password')page=ready?<Password key={section} mode="reset" signedIn={!!userId}/>:<p role="status" className="p-10 text-mute">Loading…</p>;
  else if(view==='landing')page=<Landing go={setView}/>;
  else if (!ready || (userId && !loaded && !failed))
    page = <p role="status" className="p-10 text-mute">Loading…</p>;
  else if (!userId)
    page = (
      <Auth
        key={view}
        mode={view === 'register' ? 'register' : 'login'}
        go={setView}
      />
    );
  else if (failed)
    page = (
      <div className="p-10">
        <p className="mb-4">Your resumes could not be loaded.</p>
        <Btn onClick={refresh}>Try again</Btn>
      </div>
    );
  else if (view === 'dashboard')
    page = (
      <Dashboard
        user={user}
        list={list}
        setView={setView}
        open={open}
        persist={persist}
        setAsk={setAsk}
      />
    );
  else if (draft?.id !== id || !draft)
    page = <p role="status" className="p-10 text-mute">Loading…</p>;
  else
    page = (
      <Editor
        draft={draft}
        dirty={dirty}
        tab={tab}
        setTab={setTab}
        change={change}
        save={save}
        back={back}
      />
    );

  return (
    <>
      {page}

      {toast && (
        <div
          role="status"
          className="noprint fixed inset-x-4 bottom-4 z-20 mx-auto max-w-md rounded-xl border border-brand bg-card p-4 text-sm shadow-xl"
        >
          {toast}
        </div>
      )}

      {ask && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-30 grid place-items-center bg-black/50 p-4"
        >
          <div className="max-w-sm rounded-2xl bg-card p-6">
            <p>{ask.text}</p>

            <div className="mt-5 flex justify-end gap-2">
              <Btn kind="ghost" autoFocus onClick={() => setAsk(null)}>
                Cancel
              </Btn>

              <Btn
                onClick={() => {
                  ask.yes();
                  setAsk(null);
                }}
              >
                Confirm
              </Btn>
            </div>
          </div>
        </div>
      )}
    </>
  );
}