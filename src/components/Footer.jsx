import React from 'react'

const Footer = () => {
  return (
   <footer className="bg-slate-900 text-slate-300 py-4 mt-6">
  <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center">
    <p className="text-sm mb-2 sm:mb-0">&copy; 2025 i-Task</p>
    <div className="flex space-x-4">
      <a href="#" className="cursor-pointer hover:font-bold transition-all duration-10">About</a>
      <a href="#" className="cursor-pointer hover:font-bold transition-all duration-10">Privacy</a>
      <a href="#" className="cursor-pointer hover:font-bold transition-all duration-10">Contact</a>
    </div>
  </div>
</footer>

  )
}

export default Footer