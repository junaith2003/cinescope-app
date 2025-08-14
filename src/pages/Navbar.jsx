import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { WatchListContext } from '../context/WatchListContext'

const Navbar = () => {

  const{watchlist} = useContext(WatchListContext)
  return (
    <nav className='bg-gray-800 z-20 text-white p-4 flex justify-between fixed w-full top-0 shadow-md'>
        <Link className='text-xl font-bold' to="/">CineScope</Link>
        <Link className='text-xl' to="/watchlist">Watchlist({watchlist.length})</Link>
    </nav>
  )
}

export default Navbar