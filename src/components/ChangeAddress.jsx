import React from 'react'

const ChangeAddress = ({ address, setAddress, onClose }) => {
  return (
    <div>
      <input
        type="text"
        placeholder="Enter new address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        className="border p-3 w-full mb-4 rounded"
      />

      <div className="flex justify-end gap-3">
        <button
          onClick={onClose}
          className="bg-gray-400 text-white py-2 px-4 rounded"
        >
          Cancel
        </button>

        <button
          onClick={onClose}
          className="bg-black text-white py-2 px-4 rounded"
        >
          Save Address
        </button>
      </div>
    </div>
  )
}

export default ChangeAddress
