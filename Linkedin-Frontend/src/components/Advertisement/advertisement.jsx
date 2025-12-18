import React from 'react'

const Advertisement = ({ imageUrl, link }) => {
  return (
    <div className="border rounded-lg overflow-hidden w-full mb-4">
      <a href={link} target="_blank" rel="noopener noreferrer">
        <img src={imageUrl} alt="Ad" className="w-full h-auto" />
      </a>
    </div>
  )
}

export default Advertisement
