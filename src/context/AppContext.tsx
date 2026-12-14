import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Lang, translations } from '../i18n/translations';

interface CalcHistory {
  id: string;
  type: string;
  params: Record<string, any>;
  result: string;
  timestamp: number;
}

interface AppState {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
  history: CalcHistory[];
  addHistory: (item: CalcHistory) => void;
  clearHistory: () => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = localStorage.getItem('sos_nurse_lang');
    return (saved as Lang) || 'ru';
  });

  const [history, setHistory] = useState<CalcHistory[]>(() => {
    try {
      const saved = localStorage.getItem('sos_nurse_history');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem('sos_nurse_lang', l);
  };

  const addHistory = (item: CalcHistory) => {
    setHistory(prev => {
      const updated = [item, ...prev].slice(0, 10);
      localStorage.setItem('sos_nurse_history', JSON.stringify(updated));
      return updated;
    });
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('sos_nurse_history');
  };

  const t = (key: string): string => {
    return translations[lang][key] || key;
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <AppContext.Provider value={{ lang, setLang, t, history, addHistory, clearHistory }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
