import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { sampleSettings } from '../data/settings';
import type { ClanDatabase, ClanSettings, CollectionItem, CollectionKey } from '../types/clan';
import * as api from '../utils/clanApi';

interface ClanDataContextValue {
  data: ClanDatabase;
  loading: boolean;
  error: string | null;
  reload: () => void;
  save: <K extends CollectionKey>(key: K, record: CollectionItem<K>) => Promise<void>;
  remove: (key: CollectionKey, id: string) => Promise<void>;
  saveSettings: (settings: ClanSettings) => Promise<void>;
  submitApplication: (input: api.ApplicationInput) => Promise<void>;
  reset: () => Promise<void>;
}

const emptyDatabase: ClanDatabase = {
  members: [],
  squads: [],
  achievements: [],
  history: [],
  gallery: [],
  applications: [],
  settings: sampleSettings
};

const ClanDataContext = createContext<ClanDataContextValue | null>(null);

export function ClanDataProvider({ children }: {children: React.ReactNode;}) {
  const [data, setData] = useState<ClanDatabase>(emptyDatabase);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(() => {
    setLoading(true);
    setError(null);
    api.
    fetchDatabase().
    then(setData).
    catch((e: unknown) => setError(e instanceof Error ? e.message : 'Could not load clan data.')).
    finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const value = useMemo<ClanDataContextValue>(
    () => ({
      data,
      loading,
      error,
      reload,
      save: async (key, record) => setData(await api.upsertRecord(key, record)),
      remove: async (key, id) => setData(await api.deleteRecord(key, id)),
      saveSettings: async (settings) => setData(await api.updateSettings(settings)),
      submitApplication: async (input) => setData(await api.submitApplication(input)),
      reset: async () => setData(await api.resetDatabase())
    }),
    [data, loading, error, reload]
  );

  return <ClanDataContext.Provider value={value}>{children}</ClanDataContext.Provider>;
}

export function useClanData() {
  const ctx = useContext(ClanDataContext);
  if (!ctx) throw new Error('useClanData must be used inside ClanDataProvider');
  return ctx;
}