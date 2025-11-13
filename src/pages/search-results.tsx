import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSearch } from '../contexts/search-context';
import type { SearchResult } from '../contexts/search-context';

const SearchResults: React.FC = () => {
  const navigate = useNavigate();
  const { results } = useSearch();

  useEffect(() => {
    if (!results || results.length === 0) {
      navigate('/');
    }
  }, [results, navigate]);

  if (!results || results.length === 0) {
    return null;
  }

  const getLocationValue = (location: SearchResult['location']): string => {
    if (location.type === 'TEXT') {
      return typeof location.value === 'string' ? location.value : '';
    }
    if (location.type === 'COORDINATES' && typeof location.value === 'object') {
      return `${location.value.latitude}, ${location.value.longitude}`;
    }
    return '';
  };

  const getGoogleMapsUrl = (location: SearchResult['location']): string | null => {
    if (location.type === 'COORDINATES' && typeof location.value === 'object') {
      return `https://www.google.com/maps?q=${location.value.latitude},${location.value.longitude}`;
    }
    return null;
  };

  const getInitials = (name: string): string => {
    const words = name.trim().split(/\s+/);
    if (words.length === 1) {
      return name.substring(0, 2).toUpperCase();
    }
    return (words[0][0] + words[words.length - 1][0]).toUpperCase();
  };

  return (
    <div className="min-h-screen bg-black py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold text-white mb-6">Search Results</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {results.map((result: SearchResult, index: number) => (
            <div
              key={index}
              className="bg-gray-900 border border-gray-700 rounded-xl p-4 hover:border-blue-500 transition-colors"
              data-testid={`result-card-${index}`}
            >
              <div className="flex items-start gap-3 mb-3">
                {result.icon ? (
                  <img
                    src={result.icon}
                    alt={result.name}
                    className="w-12 h-12 rounded-full object-cover shrink-0"
                    data-testid={`result-icon-${index}`}
                  />
                ) : (
                  <div
                    className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center shrink-0"
                    data-testid={`result-initials-${index}`}
                  >
                    <span className="text-white font-bold text-sm">{getInitials(result.name)}</span>
                  </div>
                )}
                <div className="flex-1 flex items-start justify-between">
                  <h2 className="text-lg font-bold text-white">{result.name}</h2>
                  <span className="px-2 py-0.5 bg-blue-600 text-white text-xs font-medium rounded-full">
                    {result.type}
                  </span>
                </div>
              </div>
              <div className="mb-3">
                <p className="text-gray-400 text-xs mb-1">Location</p>
                {result.location.type === 'COORDINATES' && getGoogleMapsUrl(result.location) ? (
                  <a
                    href={getGoogleMapsUrl(result.location) || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-400 text-sm underline"
                    data-testid={`location-link-${index}`}
                  >
                    View on maps
                  </a>
                ) : (
                  <p className="text-white text-sm">{getLocationValue(result.location)}</p>
                )}
              </div>
              <div className="mb-3">
                <p className="text-gray-400 text-xs mb-1">Description</p>
                <p className="text-gray-300 text-sm">{result.description}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs mb-1">Notable Facts</p>
                <div
                  className="text-gray-300 text-sm prose prose-invert prose-sm max-w-none"
                  dangerouslySetInnerHTML={{ __html: result.notableFacts }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchResults;
