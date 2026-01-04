import { useState, useEffect } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

function App() {
  const [userData, setUserData] = useState([]);
  useEffect(() => {
    getData();
  }, []);
  async function getData() {
    const url = 'https://dummyjson.com/users';
    let response = await fetch(url);
    response = await response.json();
    setUserData(response.users);
  }
  return (
    <>
      <h3>API CALL USING FETCH METHOD</h3>
      <ul style={{backgroundColor:"orangered",fontSize:"20px"}} type="none">
        <li>FistName</li>
        <li>LastName</li>
        <li>Age</li>
      </ul>
      {userData &&
        userData.map((user) => (
          <ul type="none">
            <li>{user.firstName}</li>
            <li>{user.lastName}</li>
            <li>{user.age}</li>
          </ul>
        ))}
    </>
  );
}

export default App;
