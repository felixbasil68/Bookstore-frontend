import React from 'react'

function Preloader() {
  return (
    <>
      <div className="w-screen h-screen flex justify-center items-center bg-black">
        <img
          src="https://cdn.dribbble.com/users/154752/screenshots/1244719/book.gif"
          alt="Loading book"
          className="w-full h-full object-cover"
        />
      </div>




    </>
  )
}

export default Preloader