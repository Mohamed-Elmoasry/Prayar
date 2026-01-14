import React from 'react'

export default function Prayer({name,tiem}) {
  return (
    <div className='Prayer'>
     <p className='prayer-name'>{name}</p> 
     <p className='tiem-prayer'>{tiem}</p> 
    </div>
  )
}
