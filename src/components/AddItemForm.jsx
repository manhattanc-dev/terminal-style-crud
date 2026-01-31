import React, { useState } from 'react'

function AddItemForm({ onAdd }) {
  const [newPrice, setNewPrice] = useState('')

  const handleSubmit = () => {
    if (newPrice === '') return
    onAdd(parseInt(newPrice))
    setNewPrice('')
  }

  return (
    <div style={{ marginBottom: '20px' }}>
      <input
        type="number"
        value={newPrice}
        onChange={(e) => setNewPrice(e.target.value)}
        placeholder="Enter price"
        style={{
          backgroundColor: '#000',
          color: '#00ff41',
          border: '1px solid #00ff41',
          padding: '4px 8px',
          fontFamily: 'Courier New, monospace',
          marginRight: '10px'
        }}
      />
      <button onClick={handleSubmit}>Add Item</button>
    </div>
  )
}

export default AddItemForm
