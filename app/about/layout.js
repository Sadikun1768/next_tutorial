import React from 'react'

export const metadata = {
  title: 'About Us',
  description: 'Nothing to say',
}


export default function Aboutlayout({children}) {
  return (
    <div>
        <nav>Mission | Vission</nav>
        {children}
     </div>
  )
}
