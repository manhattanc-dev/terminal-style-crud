import React from 'react'

function ProcessId({ randomCode, onGenerateNew }) {
  return (
    <p style={{
      fontFamily: 'monospace',
      color: '#00ff41',
      backgroundColor: '#000',
      padding: '5px 10px',
      display: 'inline-block',
      marginBottom: '20px',
      letterSpacing: '2px'
    }}>
      &gt; PROCESS_ID: {randomCode}
    </p>
  )
}

export default ProcessId
