import React from 'react'
import UserCard from './UserCard'

function UserList({ users }) {
  if (!users) return null;
  return (
    <>
      {users.map((user, index) => (
        <UserCard key={index} user={user} />
      ))}
    </>
  )
}

export default UserList
