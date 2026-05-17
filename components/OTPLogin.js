'use client'

import { useState } from 'react'
import {
  RecaptchaVerifier,
  signInWithPhoneNumber
} from 'firebase/auth'

import { auth } from '../firebase/config'

export default function OTPLogin() {
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [confirmation, setConfirmation] = useState(null)

  const sendOTP = async () => {
    try {
      window.recaptchaVerifier = new RecaptchaVerifier(
        auth,
        'recaptcha-container',
        {}
      )

      const confirmationResult = await signInWithPhoneNumber(
        auth,
        '+91' + phone,
        window.recaptchaVerifier
      )

      setConfirmation(confirmationResult)
      alert('OTP Sent')
    } catch (err) {
      alert(err.message)
    }
  }

  const verifyOTP = async () => {
    try {
      await confirmation.confirm(otp)
      alert('Login Successful')
    } catch (err) {
      alert('Invalid OTP')
    }
  }

  return (
    <div>
      <input
        placeholder='Enter Mobile Number'
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        style={{padding:'12px',width:'100%',marginBottom:'10px'}}
      />

      <button
        onClick={sendOTP}
        style={{
          padding:'12px 20px',
          background:'#7f1d1d',
          color:'white',
          border:'none',
          cursor:'pointer'
        }}
      >
        Send OTP
      </button>

      <br /><br />

      <input
        placeholder='Enter OTP'
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        style={{padding:'12px',width:'100%',marginBottom:'10px'}}
      />

      <button
        onClick={verifyOTP}
        style={{
          padding:'12px 20px',
          background:'green',
          color:'white',
          border:'none',
          cursor:'pointer'
        }}
      >
        Verify OTP
      </button>

      <div id='recaptcha-container'></div>
    </div>
  )
}
