import React, { useState } from 'react'
import axios from 'axios'

const AboutModal = ({ handleEditFunc, selfData }) => {
  const [formData, setFormData] = useState({
    about: selfData?.about || '',
    skillInp: selfData?.skills ? selfData.skills.join(',') : '',
    resume: selfData?.resume || ''
  })
  const [loading, setLoading] = useState(false)

  const onChangeHandle = (e, key) => {
    setFormData({ ...formData, [key]: e.target.value })
  }

  const handleInputImage = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    const data = new FormData()
    data.append('file', file)
    data.append('upload_preset', 'linkedInClone')
    try {
      setLoading(true)
      const res = await axios.post(
        'https://api.cloudinary.com/v1_1/mashhuudanny/image/upload',
        data
      )
      setFormData({ ...formData, resume: res.data.secure_url })
    } catch (err) {
      console.error(err)
      alert('Resume upload failed')
    } finally {
      setLoading(false)
    }
  }

  const handleOnSave = () => {
    const skillsArray = formData.skillInp
      .split(',')
      .map((skill) => skill.trim())
      .filter((skill) => skill.length > 0)
    const updatedData = { ...selfData, about: formData.about, skills: skillsArray, resume: formData.resume }
    handleEditFunc(updatedData)
  }

  return (
    <div className="my-8 flex flex-col gap-4">
      <div>
        <label className="block font-medium mb-1">About</label>
        <textarea
          value={formData.about}
          onChange={(e) => onChangeHandle(e, 'about')}
          className="w-full border rounded-lg p-2 min-h-[100px]"
          placeholder="Write about yourself..."
        />
      </div>

      <div>
        <label className="block font-medium mb-1">Skills (comma separated)</label>
        <input
          type="text"
          value={formData.skillInp}
          onChange={(e) => onChangeHandle(e, 'skillInp')}
          className="w-full border rounded-lg p-2"
          placeholder="React, Node, Java, SQL"
        />
      </div>

      <div>
        <label
          htmlFor="resumeUpload"
          className="inline-block px-4 py-2 bg-blue-800 text-white rounded-lg cursor-pointer"
        >
          {loading ? 'Uploading...' : 'Upload Resume'}
        </label>
        <input id="resumeUpload" type="file" className="hidden" onChange={handleInputImage} />
        {formData.resume && <p className="mt-2 text-sm text-blue-700 break-all">{formData.resume}</p>}
      </div>

      <button onClick={handleOnSave} className="bg-blue-900 text-white px-6 py-2 rounded-2xl w-fit">
        Save
      </button>
    </div>
  )
}

export default AboutModal
