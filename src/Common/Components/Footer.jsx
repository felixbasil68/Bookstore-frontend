import React from 'react'

function Footer() {
  return (
    <>
      <footer className="bg-black text-white py-4 mt-auto">
      <div className="container mx-auto text-center">
        <p className="text-sm">
          © {new Date().getFullYear()} Book Library. All rights reserved.
        </p>
        <p className="text-xs text-gray-400 mt-1">
          Read • Learn • Explore
        </p>
      </div>
    </footer>
    
    
    </>
  )
}

export default Footer