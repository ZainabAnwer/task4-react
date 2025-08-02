import React from 'react';
import UserProfileCard from './UserProfileCard';
import './UserProfileCard.css';

const App = () => {
  const userData = {
    name: "Zainab Anwer",
    bio: "Frontend Developer | React Enthusiast | Passionate about .Net Developer",
    avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6Hb5xzFZJCTW4cMqmPwsgfw-gILUV7QevvQ&s",
    email: "zainabanwer2152@gmail.com"
  };

  return (
    <div className="app-container">
      <UserProfileCard {...userData} />
    </div>
  );
};

export default App;
