import React, { useContext, useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { AppContext } from '../context/AppContext'

const Pharmacy = () => {
  const { backendUrl } = useContext(AppContext)
  const [medicines, setMedicines] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [inStockOnly, setInStockOnly] = useState(false)
  const [orderItems, setOrderItems] = useState({})
  const [submitting, setSubmitting] = useState(false)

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

  const categories = useMemo(() => {
    const unique = Array.from(new Set(medicines.map((m) => m.category)))
    return ['All', ...unique]
  }, [medicines])

  const filteredMedicines = useMemo(() => {
    const q = search.trim().toLowerCase()
    return medicines.filter((med) => {
      const matchesCategory = category === 'All' || med.category === category
      const matchesStock = !inStockOnly || med.stock > 0
      const matchesSearch =
        !q ||
        med.name.toLowerCase().includes(q) ||
        med.genericName.toLowerCase().includes(q) ||
        med.category.toLowerCase().includes(q)
      return matchesCategory && matchesStock && matchesSearch
    })
  }, [medicines, search, category, inStockOnly])

  const addToOrder = (med) => {
    setOrderItems((prev) => {
      const current = prev[med._id] || 0
      if (current >= med.stock) {
        toast.warning(`Only ${med.stock} available for ${med.name}`)
        return prev
      }
      return { ...prev, [med._id]: current + 1 }
    })
  }

  const updateOrderQty = (medId, delta) => {
    setOrderItems((prev) => {
      const next = (prev[medId] || 0) + delta
      if (next <= 0) {
        const copy = { ...prev }
        delete copy[medId]
        return copy
      }
      const med = medicines.find((m) => m._id === medId)
      if (med && next > med.stock) return prev
      return { ...prev, [medId]: next }
    })
  }

  const selectedEntries = Object.entries(orderItems)
    .map(([id, qty]) => {
      const med = medicines.find((m) => m._id === id)
      return med ? { med, qty } : null
    })
    .filter(Boolean)

  const orderTotal = selectedEntries.reduce((sum, entry) => sum + entry.med.priceInr * entry.qty, 0)

  const submitOrder = async () => {
    if (selectedEntries.length === 0) return
    setSubmitting(true)
    try {
      const items = selectedEntries.map(({ med, qty }) => ({ _id: med._id, quantity: qty }))
      const { data } = await axios.post(`${backendUrl}/api/pharmacy/orders`, { items })
      if (data.success) {
        toast.success('Pharmacy order placed successfully')
        setMedicines(data.medicines)
        setOrderItems({})
      } else {
        toast.error(data.message || 'Failed to place order')
      }
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Order failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className='my-8'>
      <div className='mb-6'>
        <h1 className='text-2xl font-semibold text-[#262626]'>Essential Medicines Catalog</h1>
        <p className='text-sm text-gray-600 mt-1'>Search stock availability, check prescription requirements, and place an order.</p>
      </div>

      {/* Filters */}
      <div className='flex flex-col sm:flex-row gap-3 mb-6 items-stretch sm:items-center'>
        <input
          type='text'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder='Search medicine or generic name...'
          className='border border-[#DADADA] rounded px-3 py-2 text-sm flex-1'
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className='border border-[#DADADA] rounded px-3 py-2 text-sm bg-white'
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <label className='inline-flex items-center gap-2 text-sm text-gray-700 cursor-pointer select-none px-1'>
          <input
            type='checkbox'
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className='accent-primary w-4 h-4'
          />
          <span>In Stock Only</span>
        </label>
      </div>

      {loading && <p className='text-gray-500 text-sm'>Loading medicines...</p>}
      {!loading && error && <p className='text-red-500 text-sm'>{error}</p>}

      {!loading && !error && (
        <div className='flex flex-col lg:flex-row gap-6 items-start'>
          <div className='flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-5'>
            {filteredMedicines.length === 0 ? (
              <p className='text-sm text-gray-500'>No medicines match your search.</p>
            ) : filteredMedicines.map((med) => (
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
                <div className='mt-4 pt-3 border-t border-gray-100 flex items-center justify-between gap-2'>
                  <div>
                    <p className='text-base font-semibold text-primary'>₹{med.priceInr}</p>
                    <p className={`text-xs ${med.stock > 0 ? 'text-gray-500' : 'text-red-600 font-medium'}`}>
                      {med.stock > 0 ? `Stock: ${med.stock}` : 'Out of Stock'}
                    </p>
                  </div>
                  <div className='flex items-center gap-2'>
                    {med.nlemScheduled && (
                      <span className='text-[11px] px-2 py-0.5 rounded bg-[#EAEFFF] text-primary font-medium'>NLEM</span>
                    )}
                    <button
                      disabled={med.stock <= 0}
                      onClick={() => addToOrder(med)}
                      className={`text-xs px-3 py-1.5 rounded-full font-medium transition-all ${med.stock > 0 ? 'bg-primary text-white hover:opacity-90' : 'bg-gray-200 text-gray-500 cursor-not-allowed'}`}
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary Sidebar */}
          <div className='w-full lg:w-80 border border-[#C9D8FF] rounded-xl p-5 bg-white shadow-sm sticky top-4'>
            <h2 className='text-lg font-semibold text-[#262626] mb-3'>Order List</h2>
            {selectedEntries.length === 0 ? (
              <p className='text-sm text-gray-500'>Add in-stock medicines to place an order.</p>
            ) : (
              <>
                <div className='flex flex-col gap-3 max-h-80 overflow-y-auto pr-1'>
                  {selectedEntries.map(({ med, qty }) => (
                    <div key={med._id} className='flex items-center justify-between gap-2 text-sm border-b border-gray-100 pb-2'>
                      <div className='min-w-0'>
                        <p className='font-medium text-[#262626] truncate'>{med.name}</p>
                        <p className='text-xs text-gray-500'>₹{med.priceInr} × {qty}</p>
                      </div>
                      <div className='flex items-center gap-1'>
                        <button onClick={() => updateOrderQty(med._id, -1)} className='w-6 h-6 rounded border text-center leading-none'>-</button>
                        <span className='w-5 text-center'>{qty}</span>
                        <button onClick={() => updateOrderQty(med._id, 1)} className='w-6 h-6 rounded border text-center leading-none'>+</button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className='flex items-center justify-between font-semibold text-[#262626] mt-4 pt-3 border-t'>
                  <span>Total</span>
                  <span>₹{orderTotal}</span>
                </div>
                <button
                  disabled={submitting}
                  onClick={submitOrder}
                  className='w-full mt-4 bg-primary text-white py-2.5 rounded-full text-sm font-medium hover:opacity-90 disabled:opacity-60'
                >
                  {submitting ? 'Placing Order...' : 'Place Order'}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default Pharmacy
