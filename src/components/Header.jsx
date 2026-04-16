import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import './Header.css';

const Header = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <header className={`header ${theme}`}>
      <h1>User Search Application</h1>
      <button className={`theme-toggle ${theme}`} onClick={toggleTheme}>
        Theme: {theme === 'light' ? 'Light' : 'Dark'}
      </button>
    </header>
  );
};

export default Header;
