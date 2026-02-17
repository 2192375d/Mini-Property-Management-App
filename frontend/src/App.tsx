// import { useState } from 'react'
import AppRoutes from './routes/AppRoutes'
import NavBar from './components/NavBar'

function App() {
  const shellStyle: React.CSSProperties = {
    maxWidth: '960px',
    margin: '0 auto',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    fontFamily: 'system-ui, sans-serif',
    color: '#111',
  }



  const mainStyle: React.CSSProperties = {
    background: '#fff',
    border: '1px solid #e6e6e6',
    borderRadius: '8px',
    padding: '24px',
  }

  return (
    <div style={shellStyle}>
      <NavBar />
      <main style={mainStyle}>
        <AppRoutes />
      </main>
    </div>
  )
}

export default App
