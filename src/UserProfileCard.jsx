import React, { useState } from 'react';

const UserProfileCard = ({ name, bio, avatar, email }) => {
  const [showBio, setShowBio] = useState(true);

  const toggleBio = () => setShowBio(!showBio);

  return (
    <div className="profile-card">
      <div className="card-content">
        <div className="avatar-container-glass">
  <img src={avatar} alt="Avatar" className="avatar" />
</div>
        <h2 className="username">{name}</h2>
        <p className="email">{email}</p>
        <div className={`bio ${showBio ? 'visible' : 'hidden'}`}>
          {bio}
        </div>
        <button className="toggle-btn" onClick={toggleBio}>
          {showBio ? 'Hide Bio' : 'Show Bio'}
        </button>
      </div>
    </div>
  );
};

export default UserProfileCard;
