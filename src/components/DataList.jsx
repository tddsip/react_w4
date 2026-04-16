import React, { useState, useEffect, useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import UserCard from './UserCard';
import './DataList.css';

const DataList = ({ query }) => {
  const { theme } = useContext(ThemeContext);
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchCount, setSearchCount] = useState(0);

  // Effect 1: Fetch users từ API khi component mount
  useEffect(() => {
    const controller = new AbortController();
    let isMounted = true;

    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch('https://jsonplaceholder.typicode.com/users', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        if (isMounted) {
          setUsers(data);
          setLoading(false);
        }
      } catch (err) {
        if (!(err instanceof DOMException && err.name === 'AbortError')) {
          if (isMounted) {
            setError(err.message);
            setLoading(false);
          }
        }
      }
    };

    fetchUsers();

    // Cleanup: Cancel request nếu component unmount
    return () => {
      isMounted = false;
      controller.abort();
    };
  }, []); // Chỉ chạy 1 lần khi mount

  // Effect 2: Filter users theo query
  useEffect(() => {
    if (!query.trim()) {
      setFilteredUsers(users);
    } else {
      const lowerQuery = query.toLowerCase();
      const filtered = users.filter(user =>
        user.name.toLowerCase().includes(lowerQuery) ||
        user.email.toLowerCase().includes(lowerQuery) ||
        user.phone.toLowerCase().includes(lowerQuery) ||
        user.address?.city.toLowerCase().includes(lowerQuery) ||
        user.username.toLowerCase().includes(lowerQuery)
      );
      setFilteredUsers(filtered);
    }
  }, [query, users]); // Chạy khi query hoặc users thay đổi

  // Effect 3: Update document title khi search thay đổi
  useEffect(() => {
    if (query.trim()) {
      const count = filteredUsers.length;
      document.title = `Search: "${query}" - ${count} result(s)`;
      setSearchCount(count);
    } else {
      document.title = 'User Search Application';
      setSearchCount(0);
    }

    // Cleanup: Reset document title khi component unmount
    return () => {
      document.title = 'User Search Application';
    };
  }, [query, filteredUsers]); // Chạy khi query hoặc filteredUsers thay đổi

  // Render Loading State
  if (loading) {
    return (
      <div className={`data-list ${theme}`}>
        <div className="loading">
          <div className="spinner"></div>
          <p className="loading-text">Loading users...</p>
          <div className="loading-skeletons">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className={`skeleton-card ${theme}`}></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Render Error State
  if (error) {
    return (
      <div className={`data-list ${theme}`}>
        <div className={`error ${theme}`}>
          <div className="error-icon">⚠️</div>
          <p className="error-title">Oops! Something went wrong</p>
          <p className="error-message">{error}</p>
          <p className="error-description">Failed to fetch users. Please try again later.</p>
          <button className="retry-button" onClick={() => window.location.reload()}>
            🔄 Retry
          </button>
        </div>
      </div>
    );
  }

  // Render Data State
  return (
    <div className={`data-list ${theme}`}>
      <div className="list-info">
        <p>
          Total Users: <strong>{users.length}</strong>
          {query && ` | Search Results: ${searchCount}`}
        </p>
      </div>

      {filteredUsers.length === 0 ? (
        <div className="no-results">
          <p>No users found matching "{query}"</p>
        </div>
      ) : (
        <div className="users-grid">
          {filteredUsers.map(user => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </div>
  );
};

export default DataList;
