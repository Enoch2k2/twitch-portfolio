import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/nav/Navbar'
import Signup from './components/auth/Signup'
import Login from './components/auth/Login'
import { Container, Typography } from '@mui/material'
import Landing from './components/static/Landing'
import Dashboard from './components/user/Dashboard'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { loginUser } from './slices/userSlice'
import { useGetCurrentUserQuery } from './services/userApi'
import Games from './components/games/Games'
import Game from './components/games/Game'

function App() {
  const [loading, setLoading] = useState(true)
  const {
    data: user,
    isFetching,
    isLoading,
  } = useGetCurrentUserQuery()
  const dispatch = useDispatch()

  useEffect(() => {
    if(!isFetching) {
      if(user) {
        dispatch(loginUser(user))
      }
      setLoading(false)
    }
  }, [dispatch, isFetching])

  if(loading) {
    return <Typography variant='h4' component='h4'>Loading...</Typography>
  }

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
            <Route path="/games" element={<Games />} />
            <Route path="/games/:directory_name" element={<Game />} />
          </Routes>
        </Container>
      </Router>
    </>
  )
}

export default App
