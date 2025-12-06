import React from 'react'
import { NavLink } from 'react-router-dom'


    const linkStyle = `bg-slate-800 rounded-md 
    px-3 py-1 hover:bg-lime-600 transition-colors`

    const activeStyle = 'bg-lime-500 rounded-md px-3 py-1'


const Sidebar:React.FC = () => {

  return (
    <>
        <aside className='hidden md:flex w-50 bg-slate-700
        text-white flex-col h-full'>
            <nav className='flex flex-1 flex-col p-3 space-y-2'>
                <NavLink className={({isActive})=> `${isActive ? activeStyle : linkStyle}`}
                 to='/'>Home</NavLink>
                <NavLink className={({isActive})=> `${isActive ? activeStyle : linkStyle}`}
                 to='/inventory'>Inventory</NavLink>
                <NavLink className={({isActive})=> `${isActive ? activeStyle : linkStyle}`}
                 to='/settings'>Settings</NavLink>
                 <NavLink className={({isActive})=> `${isActive ? activeStyle : linkStyle}`}
                 to='/contact'>Contact</NavLink>
            </nav>

        </aside>

        <nav className='md:hidden fixed bottom-0 left-0 w-full text-white
         bg-slate-700 flex justify-around py-3 shadow=lg'>
            <NavLink className={({isActive})=> `${isActive ? activeStyle : linkStyle}`}
             to='/'>Home</NavLink>
            <NavLink className={({isActive})=> `${isActive ? activeStyle : linkStyle}`}
             to='/inventory'>Inventory</NavLink>
            <NavLink className={({isActive})=> `${isActive ? activeStyle : linkStyle}`}
             to='/settings'>Settings</NavLink>
             <NavLink className={({isActive})=> `${isActive ? activeStyle : linkStyle}`}
                 to='/contact'>Contact</NavLink>

        </nav>
    </>
  )
}

export default Sidebar