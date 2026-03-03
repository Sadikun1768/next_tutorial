import React from 'react'

export default function Button() {
     const handleClick = () => {
    alert("Clck here Plz");
  };
  return (
    <main>
         <p className='px-5'>There seems little point in trying when our chances are small that we will score big. But only when we accept disappointment can we realize our potential.
        There seems little point in trying when our chances are small that we will score big. But only when we accept disappointment can we realize our potential.
        There seems little point in trying when our chances are small that we will score big. But only when we accept disappointment can we realize our potential.</p>

         <button onClick={handleClick} className='bg-green-100 text-black rounded-lg p-2 py-2 hover:bg-blue-800'>Contact Us</button>
    </main>
  )
}
