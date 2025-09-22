/**
 * Global application state provider
 */
"use client";

import React, { createContext, useContext, ReactNode } from "react";

interface AppState {
  // TODO: Define complete app state
  currentWorkspace?: string;
  currentPage?: string;
}

const AppStateContext = createContext<AppState>({});

interface AppStateProviderProps {
  children: ReactNode;
}

export function AppStateProvider({ children }: AppStateProviderProps) {
  const state: AppState = {
    // TODO: Implement state management (Zustand/Valtio)
  };

  return (
    <AppStateContext.Provider value={state}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  return useContext(AppStateContext);
}