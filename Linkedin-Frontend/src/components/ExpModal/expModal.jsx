import React, { useState } from 'react'

const ExpModal = ({ user, handleSave }) => {
  const [experience, setExperience] = useState({
    designation: '',
    company_name: '',
    duration: '',
    location: '',
  })

  const handleChange = (e, key) => {
    setExperience({ ...experience, [key]: e.target.value })
  }

  const handleSubmit = () => {
    handleSave(experience)
    setExperience({ designation: '', company_name: '', duration: '', location: '' })
  }

  return (
    <div className="p-5 bg-white rounded-lg shadow-md flex flex-col gap-3">
      <input
        type="text"
        placeholder="Designation"
        className="border p-2 rounded"
        value={experience.designation}
        onChange={(e) => handleChange(e, 'designation')}
      />
      <input
        type="text"
        placeholder="Company Name"
        className="border p-2 rounded"
        value={experience.company_name}
        onChange={(e) => handleChange(e, 'company_name')}
      />
      <input
        type="text"
        placeholder="Duration"
        className="border p-2 rounded"
        value={experience.duration}
        onChange={(e) => handleChange(e, 'duration')}
      />
      <input
        type="text"
        placeholder="Location"
        className="border p-2 rounded"
        value={experience.location}
        onChange={(e) => handleChange(e, 'location')}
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

export default ExpModal
