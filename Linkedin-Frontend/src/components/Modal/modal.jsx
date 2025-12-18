import React from 'react'

const Modal = ({ children, handleClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-5 rounded shadow-md relative">
        <button
          onClick={handleClose}
          className="absolute top-2 right-2 text-red-600 font-bold"
        >
          X
        </button>
        {children}
      </div>
    </div>
  )
}

export default Modal
