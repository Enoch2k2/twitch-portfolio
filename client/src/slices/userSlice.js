import { createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
  name: 'user',
  initialState: {
    loggedIn: false,
    currentUser: null
  },
  reducers: {
    loginUser: (state, action) => ({currentUser: action.payload, loggedIn: true }),
    logoutUser: (state, action) => ({ user: null, loggedIn: false })
  },
});

export const { loginUser, logoutUser } = userSlice.actions;
export default userSlice.reducer;