import React from 'react'

const ImageModal = ({ imageUrl, handleClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-2 rounded">
        <img src={imageUrl} alt="Zoomed" className="max-h-[80vh] max-w-[80vw]" />
        <button
          onClick={handleClose}
          className="mt-2 bg-red-600 text-white px-4 py-2 rounded"
        >
          Close
        </button>
      </div>
    </div>
  )
}

export default ImageModal
