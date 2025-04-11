import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/nav/Navbar'
import Signup from './components/auth/Signup'
import Login from './components/auth/Login'
import { Container } from '@mui/material'
import Landing from './components/static/Landing'
import Dashboard from './components/user/Dashboard'

function App() {
  return (
    <>
      <Router>
        <Navbar />
        <Container>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/profile/:username" element={<Dashboard />} />
          </Routes>
        </Container>
      </Router>
    </>
  )
}

export default App
