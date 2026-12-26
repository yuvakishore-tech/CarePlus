import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { AppContext } from '../context/AppContext'

const Pharmacy = () => {
  const { backendUrl } = useContext(AppContext)
  const [medicines, setMedicines] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchMedicines = async () => {
      try {
        const { data } = await axios.get(`${backendUrl}/api/pharmacy/medicines`)
        if (data.success) {
          setMedicines(data.medicines)
        } else {
          setError(data.message || 'Failed to load medicines')
        }
      } catch (err) {
        setError(err.message || 'Failed to load medicines')
      } finally {
        setLoading(false)
      }
    }
    fetchMedicines()
  }, [backendUrl])

  return (
    <div className='my-8'>
      <div className='mb-6'>
        <h1 className='text-2xl font-semibold text-[#262626]'>Essential Medicines Catalog</h1>
        <p className='text-sm text-gray-600 mt-1'>Browse Prescripto pharmacy stock and prescription requirements.</p>
      </div>

      {loading && <p className='text-gray-500 text-sm'>Loading medicines...</p>}
      {!loading && error && <p className='text-red-500 text-sm'>{error}</p>}

      {!loading && !error && (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'>
          {medicines.map((med) => (
            <div key={med._id} className='border border-[#C9D8FF] rounded-xl p-5 flex flex-col justify-between bg-white shadow-sm'>
              <div>
                <div className='flex items-start justify-between gap-2 mb-2'>
                  <h2 className='text-lg font-medium text-[#262626]'>{med.name}</h2>
                  <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full whitespace-nowrap ${med.prescriptionRequired ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                    {med.prescriptionRequired ? 'Rx Required' : 'OTC'}
                  </span>
                </div>
                <p className='text-xs text-gray-500 mb-2'>{med.genericName}</p>
                <p className='text-sm text-gray-600 mb-1'><span className='font-medium'>Category:</span> {med.category}</p>
                <p className='text-sm text-gray-600 mb-1'><span className='font-medium'>Form:</span> {med.dosageForm} ({med.packSize})</p>
                <p className='text-xs text-gray-500 mt-2'>{med.storage}</p>
              </div>
              <div className='flex items-center justify-between mt-4 pt-3 border-t border-gray-100'>
                <p className='text-base font-semibold text-primary'>₹{med.priceInr}</p>
                <div className='flex items-center gap-2'>
                  {med.nlemScheduled && (
                    <span className='text-[11px] px-2 py-0.5 rounded bg-[#EAEFFF] text-primary font-medium'>NLEM</span>
                  )}
                  <span className='text-xs text-gray-500'>Stock: {med.stock}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Pharmacy
