import React from 'react'

const Footer = () => {
    const date = new Date().getFullYear();
  return (
    <footer className="bg-gradient-to-t from-slate-500 to-slate-200 text-black py-12 min-h-[250px] text-center flex items-center justify-center">
        <p>© {date} KGS. All rights reserved.</p>
    </footer>
  )
}

export default Footer