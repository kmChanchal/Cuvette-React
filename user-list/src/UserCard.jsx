import React from 'react'

function UserCard({ user }) {
  return (
    <div>
      <div>
        <img src={user.profileImg} alt={user.name} />
      </div>
      <div>
        <h3>{user.name}</h3>
        <p>Age: {user.age}</p>
        <p>Location: {user.location}</p>
      </div>
    </div>
  )
}

export default UserCard
