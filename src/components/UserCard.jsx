import React from 'react';
import './UserCard.css';

const UserCard = ({ user }) => {
  return (
    <div className="user-card">
      <div className="user-header">
        <h3>{user.name}</h3>
        <p className="user-username">@{user.username}</p>
      </div>

      <div className="user-details">
        <p>
          <strong>Email:</strong>{' '}
          <a href={`mailto:${user.email}`}>{user.email}</a>
        </p>
        <p>
          <strong>Phone:</strong> {user.phone}
        </p>
        <p>
          <strong>Website:</strong>{' '}
          <a href={`http://${user.website}`} target="_blank" rel="noopener noreferrer">
            {user.website}
          </a>
        </p>
        <p>
          <strong>Company:</strong> {user.company?.name}
        </p>
        <p>
          <strong>City:</strong> {user.address?.city}
        </p>
      </div>
    </div>
  );
};

export default UserCard;
