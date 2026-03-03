import React from 'react'
import { Link } from 'react-router-dom'

function Pnf() {
  return (
    <>

      <div className="w-full h-screen flex flex-col justify-center items-center">
      <h1 className="text-6xl font-bold">404</h1>
      <p className="text-xl mt-2">Page Not Found</p>

      <Link
        to="/"
        className="mt-4 px-4 py-2 border border-black rounded hover:bg-black hover:text-white"
      >
        Go Home
      </Link>
    </div>
    
    
    
    </>
  )
}

export default Pnf