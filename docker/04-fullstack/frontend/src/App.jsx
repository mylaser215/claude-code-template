import { useState, useEffect } from 'react'

function App() {
  const [count, setCount] = useState(0)
  const [backendResponse, setBackendResponse] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchBackendHealth()
  }, [])

  const fetchBackendHealth = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/health')
      const data = await response.json()
      setBackendResponse(data.status)
    } catch (error) {
      setBackendResponse(`Error: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.container}>
      <h1>Hello from React!</h1>
      <p>This is a fullstack application with React, FastAPI, PostgreSQL, and Nginx.</p>
      
      <div style={styles.section}>
        <button 
          onClick={() => setCount(count + 1)}
          style={styles.button}
        >
          Count: {count}
        </button>
        <p>Click the button to increment the counter</p>
      </div>

      <div style={styles.section}>
        <button 
          onClick={fetchBackendHealth}
          style={styles.button}
        >
          {loading ? 'Fetching...' : 'Check Backend Health'}
        </button>
        {backendResponse && (
          <p style={styles.response}>Backend Status: {backendResponse}</p>
        )}
      </div>

      <div style={styles.links}>
        <p>Useful links:</p>
        <ul>
          <li><a href="http://localhost/api/docs">API Documentation (Swagger)</a></li>
          <li><a href="http://localhost/api/redoc">API Documentation (ReDoc)</a></li>
        </ul>
      </div>
    </div>
  )
}

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '40px 20px',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    backgroundColor: '#f5f5f5',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  section: {
    marginTop: '30px',
    padding: '20px',
    backgroundColor: 'white',
    borderRadius: '6px',
  },
  button: {
    padding: '10px 20px',
    fontSize: '16px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    marginRight: '10px',
  },
  response: {
    marginTop: '15px',
    padding: '10px',
    backgroundColor: '#e8f4f8',
    borderLeft: '4px solid #007bff',
    fontFamily: 'monospace',
  },
  links: {
    marginTop: '30px',
    padding: '20px',
    backgroundColor: '#f0f0f0',
    borderRadius: '6px',
  },
}

export default App
