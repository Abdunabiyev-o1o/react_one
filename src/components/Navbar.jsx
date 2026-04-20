import React from 'react'

export default function Navbar() {
  return (
   
    <nav className="bg-blue-950 w-full shadow-lg">
      <div className=" mx-auto px-4">
        
        <div className="flex justify-between items-center h-16">
          <div className="text-white font-bold text-xl">
            MyLogo
          </div>
          
          <ul className="flex gap-6 text-white text-sm font-medium">
            <li className="hover:text-blue-400 cursor-pointer">Bosh sahifa</li>
            <li className="hover:text-blue-400 cursor-pointer">Xizmatlar</li>
            <li className="hover:text-blue-400 cursor-pointer">Aloqa</li>
          </ul>
        </div>
      </div>
    </nav>
  )
}