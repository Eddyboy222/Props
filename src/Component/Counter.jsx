import React, { useState }from 'react'

function Counter() {
    const [color, setColor] = useState("red");
  return (
    <div className='flex flex-col justify-center items-center p-2 w-full h-screen bg-gray-100'>
      <h1>My favourite color is {color}</h1>

      <button className='bg-red-600 p-2 text-white rounded' type='button'
      onClick={() => setColor("blue")}>
        Blue
      </button>
    </div>
  )
}

export default Counter
