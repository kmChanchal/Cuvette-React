import React from 'react'

function CartItem(props) {
    console.log(props)
  return (
    <div className='CartItem'>
        <h1>{props.title}</h1>
        <h1>{props.desc}</h1>
      
    </div>
  )
}

export default CartItem
