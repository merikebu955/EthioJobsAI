import React, { createContext, useContext, useState, useEffect } from "react";
import { SavedSearch } from "../types";

interface SavedSearchesContextType {
  savedSearches: SavedSearch[];
  saveSearch: (search: Omit<SavedSearch, "id" | "createdAt" | "emailAlerts" | "alertFrequency" | "alertKeywords">, emailAlerts: boolean) => void;
  removeSearch: (id: string) => void;
  updateSearch: (id: string, updates: Partial<SavedSearch>) => void;
  toggleEmailAlerts: (id: string) => void;
}

const SavedSearchesContext = createContext<SavedSearchesContextType | undefined>(undefined);

export const SavedSearchesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [savedSearches, setSavedSearches] = useState<SavedSearch[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("ethiojobs_saved_searches");
    if (stored) {
      try {
        setSavedSearches(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse saved searches", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("ethiojobs_saved_searches", JSON.stringify(savedSearches));
  }, [savedSearches]);

  const saveSearch = React.useCallback((search: Omit<SavedSearch, "id" | "createdAt" | "emailAlerts" | "alertFrequency" | "alertKeywords">, emailAlerts: boolean) => {
    const newSearch: SavedSearch = {
      ...search,
      emailAlerts,
      alertFrequency: "Daily",
      alertKeywords: [],
      id: Math.random().toString(36).substring(7),
      createdAt: new Date().toLocaleDateString(),
    };
    setSavedSearches((prev) => [newSearch, ...prev]);
  }, []);

  const removeSearch = React.useCallback((id: string) => {
    setSavedSearches((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const updateSearch = React.useCallback((id: string, updates: Partial<SavedSearch>) => {
    setSavedSearches((prev) => prev.map((s) => s.id === id ? { ...s, ...updates } : s));
  }, []);

  const toggleEmailAlerts = React.useCallback((id: string) => {
    setSavedSearches((prev) => prev.map((s) => 
      s.id === id ? { ...s, emailAlerts: !s.emailAlerts } : s
    ));
  }, []);

  const value = React.useMemo(() => ({ 
    savedSearches, 
    saveSearch, 
    removeSearch, 
    updateSearch, 
    toggleEmailAlerts 
  }), [savedSearches, saveSearch, removeSearch, updateSearch, toggleEmailAlerts]);

  return (
    <SavedSearchesContext.Provider value={value}>
      {children}
    </SavedSearchesContext.Provider>
  );
};

export const useSavedSearches = () => {
  const context = useContext(SavedSearchesContext);
  if (context === undefined) {
    throw new Error("useSavedSearches must be used within a SavedSearchesProvider");
  }
  return context;
};
