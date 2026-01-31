import React from 'react'

function ControlPanel({ onSort, onGenerateNew }) {
  return (
    <div>
      <button onClick={onSort}>Sort by Price</button>
      <button onClick={onGenerateNew} style={{ marginLeft: '10px' }}>
        Generate New Random Code
      </button>
    </div>
  )
}

export default ControlPanel
