import React from 'react'

const Resume = () => {
  const user = JSON.parse(localStorage.getItem('userInfo'))

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Resume</h2>
      {user.resume ? (
        <iframe src={user.resume} title="Resume" className="w-full h-[600px]" />
      ) : (
        <p>No Resume Uploaded</p>
      )}
    </div>
  )
}

export default Resume
  