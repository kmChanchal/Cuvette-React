import React from 'react'

function UserList({users}) {
  return (
<>
{users.map(user => (
  <UserList user={user}/>
  ))} 
</>
  )
}

export default UserList
