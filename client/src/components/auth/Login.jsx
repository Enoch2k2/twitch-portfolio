import React, { useState, useEffect } from 'react';
import * as yup from 'yup';
import { useFormik } from 'formik';
import { Box, TextField, Button, Typography, Container, Paper } from '@mui/material';
import { useLoginMutation } from '../../services/userApi';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../../slices/userSlice';

const Login = () => {
  const [error, setError] = useState(null)
  const { loggedIn, currentUser } = useSelector(state => state.user)
  const [login, { isLoading }] = useLoginMutation();
  const dispatch = useDispatch()
  const navigate = useNavigate()


  useEffect(() => {
    if(loggedIn) {
      navigate(`/profile/${currentUser.username}`)
    }
  }, [])

  const initialValues = {
    username: '',
    password: ''
  };

  const validationSchema = yup.object({
    username: yup.string().min(3, 'Minimum 3 characters').max(25, 'Maximum 25 characters').required('Username is required'),
    password: yup.string().min(3, 'Minimum 3 characters').max(25, 'Maximum 25 characters').required('Password is required'),
  });

  const handleSubmit = async ({ username, password }) => {
    try {
      const data = await login({ username, password }).unwrap()
      dispatch(loginUser(data))
      navigate(`/profile/${data.username}`)
    }
    catch (err) {
      setError(err.data.error)
    }
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    validateOnChange: false,
    onSubmit: handleSubmit,
  });

  return (
    <Container maxWidth="sm" sx={{ marginTop: 8 }}>
      <Paper elevation={3} sx={{ padding: 4 }}>
        { error ? <Typography variant="p" component="p" align="center" sx={{color: 'red'}} gutterBottom>
          {error}
        </Typography> : null}
        <Typography variant="h4" component="h1" align="center" gutterBottom>
          Login to account
        </Typography>
        <form onSubmit={formik.handleSubmit}>
          <Box sx={{ marginBottom: 2 }}>
            <TextField
              fullWidth
              label="Username"
              name="username"
              value={formik.values.username}
              onChange={formik.handleChange}
              error={formik.touched.username && Boolean(formik.errors.username)}
              helperText={formik.touched.username && formik.errors.username}
            />
          </Box>
          <Box sx={{ marginBottom: 2 }}>
            <TextField
              fullWidth
              label="Password"
              type="password"
              name="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              error={formik.touched.password && Boolean(formik.errors.password)}
              helperText={formik.touched.password && formik.errors.password}
            />
          </Box>
          <Button type="submit" variant="contained" color="primary" disabled={isLoading} fullWidth>
            Login
          </Button>
        </form>
      </Paper>
    </Container>
  );
};

export default Login;