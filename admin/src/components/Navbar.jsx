import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { DoctorContext } from '../context/DoctorContext'
import { AdminContext } from '../context/AdminContext'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {

  const { dToken, setDToken } = useContext(DoctorContext)
  const { aToken, setAToken } = useContext(AdminContext)

  const navigate = useNavigate()

  const logout = () => {
    navigate('/')
    dToken && setDToken('')
    dToken && localStorage.removeItem('dToken')
    aToken && setAToken('')
    aToken && localStorage.removeItem('aToken')
  }

  return (
    <div className='flex justify-between items-center px-4 sm:px-10 py-3 border-b bg-white'>
      <div className='flex items-center gap-2 text-xs'>
        <div onClick={() => navigate('/')} className='flex items-center gap-2 cursor-pointer select-none'>
          <svg className='w-8 h-8 flex-shrink-0' viewBox='0 0 36 36' fill='none' xmlns='http://www.w3.org/2000/svg'>
            <rect width='36' height='36' rx='10' fill='#5F6FFF' />
            <path d='M18 10V26M10 18H26' stroke='white' strokeWidth='3.5' strokeLinecap='round' />
          </svg>
          <span className='text-xl sm:text-2xl font-bold tracking-tight text-[#000B6D]'>Care<span className='text-primary'>Plus</span></span>
        </div>
        <p className='border px-2.5 py-0.5 rounded-full border-gray-500 text-gray-600'>{aToken ? 'Admin' : 'Doctor'}</p>
      </div>
      <button onClick={() => logout()} className='bg-primary text-white text-sm px-10 py-2 rounded-full'>Logout</button>
    </div>
  )
}

export default Navbar