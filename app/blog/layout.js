import React from 'react'

export const metadata = {
  title: 'Blog',
  description: 'blog here',
}
 


export default function Bloglayout({children}) {
  return (
    <div>
     
        {children}

     </div>
  )
}
