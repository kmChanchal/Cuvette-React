import { useState } from 'react'
import UserList from './UserList'
function App() {
  const users = [
    {
      name: "Alice Johnson",
      age: 28,
      location: "New York, USA",
      profileImg: "https://randomuser.me/api/portraits/women/1.jpg"
    },
    {
      name: "Bob Smith",
      age: 34,
      location: "London, UK",
      profileImg: "https://randomuser.me/api/portraits/men/2.jpg"
    },
    {
      name: "Charlie Lee",
      age: 22,
      location: "Sydney, Australia",
      profileImg: "https://randomuser.me/api/portraits/men/3.jpg"
    },
    {
      name: "Diana Patel",
      age: 30,
      location: "Mumbai, India",
      profileImg: "https://randomuser.me/api/portraits/women/4.jpg"
    }
  ];

  // ...existing code...



  return (
    <>
      <UserList users={users}/> 
    </>
  )
}

export default App
