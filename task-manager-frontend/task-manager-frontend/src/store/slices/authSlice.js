import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authAPI, usersAPI } from '../../services/api';

export const loginUser = createAsyncThunk('auth/login', async (credentials, { rejectWithValue }) => {
  try {
    const { data } = await authAPI.login(credentials);
    localStorage.setItem('access_token', data.access);
    localStorage.setItem('refresh_token', data.refresh);
    const { data: user } = await usersAPI.getMe();
    return { tokens: data, user };
  } catch (err) {
    return rejectWithValue(err.response?.data || { detail: 'Login failed' });
  }
});

export const registerUser = createAsyncThunk('auth/register', async (userData, { rejectWithValue }) => {
  try {
    const { data } = await authAPI.register(userData);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data || { detail: 'Registration failed' });
  }
});

export const fetchCurrentUser = createAsyncThunk('auth/fetchMe', async (_, { rejectWithValue }) => {
  try {
    const { data } = await usersAPI.getMe();
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data);
  }
});

export const updateProfile = createAsyncThunk('auth/updateProfile', async (profileData, { rejectWithValue }) => {
  try {
    const { data } = await usersAPI.updateProfile(profileData);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data);
  }
});

export const changePassword = createAsyncThunk('auth/changePassword', async (passData, { rejectWithValue }) => {
  try {
    const { data } = await usersAPI.changePassword(passData);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data);
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    isAuthenticated: !!localStorage.getItem('access_token'),
    loading: false,
    error: null,
    successMessage: null,
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.isAuthenticated = false;
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
    },
    clearMessages(state) {
      state.error = null;
      state.successMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(loginUser.fulfilled, (s, a) => { s.loading = false; s.isAuthenticated = true; s.user = a.payload.user; })
      .addCase(loginUser.rejected, (s, a) => { s.loading = false; s.error = a.payload; })

      .addCase(registerUser.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(registerUser.fulfilled, (s) => { s.loading = false; s.successMessage = 'Account created! Please log in.'; })
      .addCase(registerUser.rejected, (s, a) => { s.loading = false; s.error = a.payload; })

      .addCase(fetchCurrentUser.fulfilled, (s, a) => { s.user = a.payload; s.isAuthenticated = true; })
      .addCase(fetchCurrentUser.rejected, (s) => { s.isAuthenticated = false; s.user = null; })

      .addCase(updateProfile.pending, (s) => { s.loading = true; })
      .addCase(updateProfile.fulfilled, (s, a) => { s.loading = false; s.user = a.payload.user; s.successMessage = 'Profile updated!'; })
      .addCase(updateProfile.rejected, (s, a) => { s.loading = false; s.error = a.payload; })

      .addCase(changePassword.pending, (s) => { s.loading = true; })
      .addCase(changePassword.fulfilled, (s) => { s.loading = false; s.successMessage = 'Password changed successfully!'; })
      .addCase(changePassword.rejected, (s, a) => { s.loading = false; s.error = a.payload; });
  },
});

export const { logout, clearMessages } = authSlice.actions;
export default authSlice.reducer;
