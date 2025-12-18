import React from 'react'
import { GoogleLogin } from '@react-oauth/google'
import jwt_decode from 'jwt-decode'

const GoogleLoginBtn = ({ handleLogin }) => {

  const handleSuccess = (credentialResponse) => {
    const decoded = jwt_decode(credentialResponse.credential)
    handleLogin(decoded)
  }

  const handleError = () => {
    alert("Google login failed")
  }

  return (
    <div>
      <GoogleLogin onSuccess={handleSuccess} onError={handleError} />
    </div>
  )
}

export default GoogleLoginBtn
