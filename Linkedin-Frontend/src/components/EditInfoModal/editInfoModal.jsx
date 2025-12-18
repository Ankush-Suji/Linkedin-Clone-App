import React, { useState } from 'react'

const EditInfoModal = ({ user, handleSave }) => {
  const [formData, setFormData] = useState({
    headline: user.headline || '',
    curr_company: user.curr_company || '',
    curr_location: user.curr_location || '',
  })

  const handleChange = (e, key) => {
    setFormData({ ...formData, [key]: e.target.value })
  }

  const handleSubmit = () => {
    handleSave(formData)
  }

  return (
    <div className="p-5 bg-white rounded-lg shadow-md flex flex-col gap-3">
      <input
        type="text"
        placeholder="Headline"
        className="border p-2 rounded"
        value={formData.headline}
        onChange={(e) => handleChange(e, 'headline')}
      />
      <input
        type="text"
        placeholder="Current Company"
        className="border p-2 rounded"
        value={formData.curr_company}
        onChange={(e) => handleChange(e, 'curr_company')}
      />
      <input
        type="text"
        placeholder="Location"
        className="border p-2 rounded"
        value={formData.curr_location}
        onChange={(e) => handleChange(e, 'curr_location')}
      />
      <button
        onClick={handleSubmit}
        className="bg-blue-800 text-white py-2 px-4 rounded w-fit"
      >
        Save
      </button>
    </div>
  )
}

export default EditInfoModal
