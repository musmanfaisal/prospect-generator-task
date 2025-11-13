import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

export interface Location {
  type: "TEXT" | "COORDINATES";
  value: string | {
    latitude: number;
    longitude: number;
  };
}

export interface SearchResult {
  icon: string | null;
  name: string;
  type: "COMPANY" | "PEOPLE";
  location: Location;
  description: string;
  notableFacts: string;
}

export type Results = SearchResult[];

export interface ErrorResponse {
  error: boolean;
  message: string;
}

interface SearchContextType {
  loading: boolean;
  results: Results | null;
  error: string | null;
  searchWithAI: (query: string) => Promise<void>;
  clearError: () => void;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export const SearchProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [results, setResults] = useState<Results | null>(null);
  const [error, setError] = useState<string | null>(null);

  const clearError = () => {
    setError(null);
  };

  const searchWithAI = async (query: string): Promise<void> => {
    setLoading(true);
    setError(null);
    setResults(null);
    try {
      const response = await fetch(import.meta.env.VITE_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'neightn-auth': 'y8gyu9ue0whfijewfodejdd0wqjhd',
        },
        body: JSON.stringify({ query }),
      });

      if (!response.ok) {
        throw new Error('Search request failed');
      }

      const data = await response.json();
      console.log(data);

      if (data.error&& data.message) {
        setError(data.message);
        setResults(null);
      } else {
        setResults(data);
      }
    } catch (error) {
      console.error('Search error:', error);
      setError('Search could not be completed');
      setResults(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SearchContext.Provider value={{ loading, results, error, searchWithAI, clearError }}>
      {children}
    </SearchContext.Provider>
  );
};

export const useSearch = (): SearchContextType => {
  const context = useContext(SearchContext);
  if (context === undefined) {
    throw new Error('useSearch must be used within a SearchProvider');
  }
  return context;
};

