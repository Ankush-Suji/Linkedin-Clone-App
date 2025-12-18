import React, { useState } from 'react'

const AddModal = ({ handleSave }) => {
  const [form, setForm] = useState({ title: '', description: '' })

  const handleChange = (e, key) => {
    setForm({ ...form, [key]: e.target.value })
  }

  const handleSubmit = () => {
    handleSave(form)
    setForm({ title: '', description: '' })
  }

  return (
    <div className="p-5 bg-white rounded-lg shadow-lg flex flex-col gap-3 w-full">
      <input
        type="text"
        placeholder="Title"
        className="border p-2 rounded"
        value={form.title}
        onChange={(e) => handleChange(e, 'title')}
      />
      <textarea
        placeholder="Description"
        className="border p-2 rounded"
        value={form.description}
        onChange={(e) => handleChange(e, 'description')}
      />
      <button
        onClick={handleSubmit}
        className="bg-blue-800 text-white py-2 px-4 rounded w-fit"
      >
        Add
      </button>
    </div>
  )
}

export default AddModal
