import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/nav/Navbar'
import Signup from './components/auth/Signup'
import Login from './components/auth/Login'
import { Container } from '@mui/material'
import Landing from './components/static/Landing'
import { useEffect } from 'react'

function App() {

  useEffect(() => {
    fetch('/api/welcome')
      .then(resp => resp.json())
      .then(data => console.log(data))
  }, [])

  return (
    <>
      <Router>
        <Navbar />
        <Container>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </Container>
      </Router>
    </>
  )
}

export default App
