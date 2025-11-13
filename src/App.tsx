import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SearchProvider } from './contexts/search-context';
import Homepage from './pages/homepage';
import SearchResults from './pages/search-results';

const App: React.FC = () => {
  return (
    <SearchProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/search-results" element={<SearchResults />} />
        </Routes>
      </BrowserRouter>
    </SearchProvider>
  );
};

export default App;
