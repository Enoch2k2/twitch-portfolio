import React, { useEffect } from 'react';
import * as yup from 'yup';
import { useFormik } from 'formik';
import { Box, TextField, Button, Typography, Container, Paper } from '@mui/material';
import { useSignupMutation } from '../../services/userApi';
import { loginUser } from '../../slices/userSlice';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const [signup, { isLoading, error }] = useSignupMutation();
  const { loggedIn, currentUser } = useSelector(state => state.user)

  const dispatch = useDispatch()
  const navigate = useNavigate()

  useEffect(() => {
    if(loggedIn) {
      navigate(`/profile/${currentUser.username}`)
    }
  }, [])

  const initialValues = {
    username: '',
    password: '',
    confirmPassword: '',
  };

  const validationSchema = yup.object({
    username: yup.string().min(3, 'Minimum 3 characters').max(25, 'Maximum 25 characters').required('Username is required'),
    password: yup.string().min(3, 'Minimum 3 characters').max(25, 'Maximum 25 characters').required('Password is required'),
    confirmPassword: yup
      .string()
      .oneOf([yup.ref('password'), null], 'Passwords must match')
      .required('Confirm Password is required'),
  });

  const handleSubmit = async ({ username, password }) => {
    const user = await signup({ username, password }).unwrap()
    dispatch(loginUser(user))
    navigate(`/profile/${user.username}`)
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
        <Typography variant="h4" component="h1" align="center" gutterBottom>
          Create Account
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
          <Box sx={{ marginBottom: 2 }}>
            <TextField
              fullWidth
              label="Confirm Password"
              type="password"
              name="confirmPassword"
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
              error={formik.touched.confirmPassword && Boolean(formik.errors.confirmPassword)}
              helperText={formik.touched.confirmPassword && formik.errors.confirmPassword}
            />
          </Box>
          <Button type="submit" variant="contained" color="primary" disabled={isLoading} fullWidth>
            Create Account
          </Button>
        </form>
      </Paper>
    </Container>
  );
};

export default Signup;