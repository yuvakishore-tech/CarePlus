import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import SpecialityMenu from '../components/SpecialityMenu'
import TopDoctors from '../components/TopDoctors'
import Banner from '../components/Banner'
import { AppContext } from '../context/AppContext'

const Home = () => {
  const { token } = useContext(AppContext)
  const navigate = useNavigate()

  return (
    <div>
      <Header />
      {token && (
        <div className='grid grid-cols-2 sm:grid-cols-4 gap-3 my-8'>
          <div onClick={() => navigate('/doctors')} className='border border-[#C9D8FF] rounded-xl p-4 cursor-pointer hover:bg-[#EAEFFF] transition-all'>
            <p className='font-medium text-[#262626]'>Book Appointment</p>
            <p className='text-xs text-gray-500 mt-1'>Browse doctors by category</p>
          </div>
          <div onClick={() => navigate('/pharmacy')} className='border border-[#C9D8FF] rounded-xl p-4 cursor-pointer hover:bg-[#EAEFFF] transition-all'>
            <p className='font-medium text-[#262626]'>Pharmacy</p>
            <p className='text-xs text-gray-500 mt-1'>Order essential medicines</p>
          </div>
          <div onClick={() => navigate('/my-appointments')} className='border border-[#C9D8FF] rounded-xl p-4 cursor-pointer hover:bg-[#EAEFFF] transition-all'>
            <p className='font-medium text-[#262626]'>My Appointments</p>
            <p className='text-xs text-gray-500 mt-1'>View upcoming visits</p>
          </div>
          <div onClick={() => navigate('/my-profile')} className='border border-[#C9D8FF] rounded-xl p-4 cursor-pointer hover:bg-[#EAEFFF] transition-all'>
            <p className='font-medium text-[#262626]'>My Profile</p>
            <p className='text-xs text-gray-500 mt-1'>Manage account details</p>
          </div>
        </div>
      )}
      <SpecialityMenu />
      <TopDoctors />
      <Banner />
    </div>
  )
}

export default Home
