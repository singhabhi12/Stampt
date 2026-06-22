import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { SEED_COLLECTIONS, nextId } from '../data/seed.js';

/* ─── App state + lightweight navigator ───────────────────────────────────
   A small stack-based navigator (no router dependency). `screen` is the top
   of the stack; `navigate` pushes, `goBack` pops, `reset` replaces the stack.
   The creation flow accumulates into `draft` until the stamp is saved.
   ───────────────────────────────────────────────────────────────────────── */

const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

const DESKTOP_BP = 768;
export function useIsDesktop() {
  const [desk, setDesk] = useState(() => typeof window !== 'undefined' && window.innerWidth >= DESKTOP_BP);
  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${DESKTOP_BP}px)`);
    const h = (e) => setDesk(e.matches);
    mq.addEventListener('change', h);
    setDesk(mq.matches);
    return () => mq.removeEventListener('change', h);
  }, []);
  return desk;
}

const HOME = { name: 'home', params: {} };

const emptyDraft = () => ({
  photoUrl: null,
  photoDataUrl: null,
  inkId: 'terra',
  themeId: null,
  inkPlateUrl: null,
  finalStampUrl: null,
  generationError: null,
  label: { subject: '', series: '', location: '', year: '2026' },
});

export function AppProvider({ children }) {
  const [collections, setCollections] = useState(SEED_COLLECTIONS);
  const [stack, setStack] = useState([HOME]);
  const [draft, setDraft] = useState(emptyDraft);

  const screen = stack[stack.length - 1];

  const navigate = useCallback((name, params = {}) => {
    setStack((s) => [...s, { name, params }]);
  }, []);

  const goBack = useCallback(() => {
    setStack((s) => (s.length > 1 ? s.slice(0, -1) : s));
  }, []);

  const reset = useCallback((name = 'home', params = {}) => {
    setStack([{ name, params }]);
  }, []);

  const updateDraft = useCallback((patch) => {
    setDraft((d) => ({ ...d, ...patch, label: patch.label ? { ...d.label, ...patch.label } : d.label }));
  }, []);

  const startCreate = useCallback(() => {
    setDraft(emptyDraft());
    setStack((s) => [...s, { name: 'capture', params: {} }]);
  }, []);

  const getCollection = useCallback(
    (id) => collections.find((c) => c.id === id),
    [collections],
  );

  /* Persist the finished draft into a collection (new or existing). */
  const saveStamp = useCallback((collectionId) => {
    setCollections((cols) => {
      const id = nextId();
      const newStamp = {
        id,
        subject: draft.label.subject || 'Untitled',
        series: draft.label.series || 'Archive Series',
        location: draft.label.location || '—',
        year: draft.label.year || '2026',
        denom: '1',
        serial: '00' + (Math.floor(Math.random() * 9) + 1),
        inkId: draft.inkId,
        themeId: draft.themeId || 'japanese',
        photoUrl: draft.photoUrl,
      };

      if (collectionId) {
        return cols.map((c) =>
          c.id === collectionId ? { ...c, stamps: [...c.stamps, newStamp] } : c,
        );
      }
      // New "Recent Stamps" collection if none chosen.
      const recent = cols.find((c) => c.title === 'Recent Stamps');
      if (recent) {
        return cols.map((c) =>
          c.id === recent.id ? { ...c, stamps: [...c.stamps, newStamp] } : c,
        );
      }
      return [
        {
          id: nextId(),
          title: 'Recent Stamps',
          inkId: draft.inkId,
          themeId: draft.themeId || 'japanese',
          series: 'My Archive',
          date: String(new Date().getFullYear()),
          coverStampId: id,
          stamps: [newStamp],
        },
        ...cols,
      ];
    });
  }, [draft]);

  const setCover = useCallback((collectionId, stampId) => {
    setCollections((cols) =>
      cols.map((c) => (c.id === collectionId ? { ...c, coverStampId: stampId } : c)),
    );
  }, []);

  const value = useMemo(
    () => ({
      collections, getCollection,
      screen, navigate, goBack, reset, stackDepth: stack.length,
      draft, updateDraft, startCreate, saveStamp, setCover,
    }),
    [collections, getCollection, screen, navigate, goBack, reset, stack.length, draft, updateDraft, startCreate, saveStamp, setCover],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
