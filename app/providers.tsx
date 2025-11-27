// src/app/providers.tsx
'use client';

import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './store/store';
import { useEffect } from 'react';
import { useAppSelector } from './lib/hooks';
import { toggleMode } from './store/themeSlice';

export function Providers({ children }: { children: React.ReactNode }) {
  const { mode, color } = useAppSelector((state) => state.theme);

  useEffect(() => {
    if (mode === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [mode]);

  const gradients: Record<string, string> = {
    red: 'from-red-500 via-pink-500 to-rose-600',
    purple: 'from-purple-500 via-pink-500 to-indigo-600',
    green: 'from-emerald-400 via-cyan-500 to-teal-600',
  };

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <div className={`fixed inset-0 -z-10 bg-gradient-to-br ${gradients[color]} opacity-30 blur-3xl`} />
        <div className="min-h-screen bg-gray-50 dark:bg-black text-gray-900 dark:text-white transition-colors duration-700">
          {children}
        </div>
      </PersistGate>
    </Provider>
  );
}