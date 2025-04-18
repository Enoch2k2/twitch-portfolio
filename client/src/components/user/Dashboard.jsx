import React, { useEffect } from 'react'
import { Typography } from '@mui/material'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {
  const { loggedIn } = useSelector(state => state.user)
  const navigate = useNavigate()

  useEffect(() => {
    if(!loggedIn) {
      navigate("/login")
    }
  }, [])

  return (
    <div>
      <Typography variant="h4">User Dashboard</Typography>
    </div>
  )
}

export default Dashboard