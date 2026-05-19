import React from 'react'
import '../App.css'

export default function Block({ value, onClick }) {
  return (
    <div className="Block" onClick={onClick}>
      {value}
    </div>
  )
}
