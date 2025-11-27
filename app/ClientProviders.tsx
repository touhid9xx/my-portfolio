// src/app/ClientProviders.tsx
"use client";

import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "./store/store";
import ThemeApplier from "./ThemeApplier"; // ← new tiny component

export function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        {/* This component is now inside the Provider → safe to use hooks */}
        <ThemeApplier />
        {children}
      </PersistGate>
    </Provider>
  );
}
