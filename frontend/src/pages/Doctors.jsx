import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate, useParams } from 'react-router-dom'

const SPECIALITIES = [
  'General physician',
  'Gynecologist',
  'Dermatologist',
  'Pediatricians',
  'Neurologist',
  'Gastroenterologist',
  'Pulmonologist',
  'Dental',
]

const Doctors = () => {
  const { speciality } = useParams()

  const [filterDoc, setFilterDoc] = useState([])
  const [showFilter, setShowFilter] = useState(false)
  const [availableOnly, setAvailableOnly] = useState(false)
  const navigate = useNavigate()

  const { doctors } = useContext(AppContext)

  useEffect(() => {
    let list = speciality
      ? doctors.filter(doc => doc.speciality === speciality)
      : doctors
    if (availableOnly) {
      list = list.filter(doc => doc.available)
    }
    setFilterDoc(list)
  }, [doctors, speciality, availableOnly])

  return (
    <div>
      <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2'>
        <p className='text-gray-600'>Browse through the doctors specialist.</p>
        <label className='inline-flex items-center gap-2 text-sm text-gray-700 cursor-pointer select-none'>
          <input
            type='checkbox'
            checked={availableOnly}
            onChange={(e) => setAvailableOnly(e.target.checked)}
            className='accent-primary w-4 h-4'
          />
          <span>Available Only</span>
        </label>
      </div>
      <div className='flex flex-col sm:flex-row items-start gap-5 mt-5'>
        <button onClick={() => setShowFilter(!showFilter)} className={`py-1 px-3 border rounded text-sm transition-all sm:hidden ${showFilter ? 'bg-primary text-white' : ''}`}>Filters</button>
        <div className={`flex-col gap-4 text-sm text-gray-600 ${showFilter ? 'flex' : 'hidden sm:flex'}`}>
          {SPECIALITIES.map((spec) => (
            <p
              key={spec}
              onClick={() => speciality === spec ? navigate('/doctors') : navigate(`/doctors/${spec}`)}
              className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality === spec ? 'bg-[#E2E5FF] text-black' : ''}`}
            >
              {spec}
            </p>
          ))}
        </div>
        <div className='w-full grid grid-cols-auto gap-4 gap-y-6'>
          {filterDoc.length === 0 ? (
            <p className='text-sm text-gray-500'>No doctors match the selected filter.</p>
          ) : filterDoc.map((item, index) => (
            <div onClick={() => { navigate(`/appointment/${item._id}`); scrollTo(0, 0) }} className='border border-[#C9D8FF] rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500' key={item._id || index}>
              <img className='bg-[#EAEFFF]' src={item.image} alt={item.name} />
              <div className='p-4'>
                <div className={`flex items-center gap-2 text-sm text-center ${item.available ? 'text-green-500' : 'text-gray-500'}`}>
                  <p className={`w-2 h-2 rounded-full ${item.available ? 'bg-green-500' : 'bg-gray-500'}`}></p>
                  <p>{item.available ? 'Available' : 'Unavailable'}</p>
                </div>
                <p className='text-[#262626] text-lg font-medium'>{item.name}</p>
                <p className='text-[#5C5C5C] text-sm'>{item.speciality}</p>
                {Array.isArray(item.leaves) && item.leaves.length > 0 && (
                  <p className='text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded px-2 py-1 mt-2'>
                    On leave: {item.leaves.join(', ')}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Doctors
