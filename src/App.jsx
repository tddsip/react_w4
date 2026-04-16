import React, { useState, useContext } from 'react';
import { ThemeContext } from './context/ThemeContext';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import DataList from './components/DataList';
import './App.css';

function App() {
  const { theme } = useContext(ThemeContext);
  const [query, setQuery] = useState('');

  return (
    <div className={`app ${theme}`}>
      <Header />
      <main className={`main-content ${theme}`}>
        <SearchBar query={query} setQuery={setQuery} />
        <DataList query={query} />
      </main>
    </div>
  );
}

export default App;
