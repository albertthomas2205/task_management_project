import React, { useState, useEffect } from 'react';
import {
  Box, Card, CardContent, TextField, Button, Typography,
  Alert, InputAdornment, IconButton, Link, Grid, useTheme
} from '@mui/material';
import { Visibility, VisibilityOff, TaskAlt } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { registerUser, clearMessages } from '../store/slices/authSlice';

export default function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const theme = useTheme();
  const { loading, error, successMessage } = useSelector((s) => s.auth);

  const [form, setForm] = useState({
    username: '', email: '', password: '', password2: '',
    first_name: '', last_name: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState('');

  useEffect(() => {
    if (successMessage) { setTimeout(() => navigate('/login'), 1500); }
    return () => dispatch(clearMessages());
  }, [successMessage, navigate, dispatch]);

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLocalError('');
    if (form.password !== form.password2) { setLocalError('Passwords do not match'); return; }
    if (form.password.length < 8) { setLocalError('Password must be at least 8 characters'); return; }
    dispatch(registerUser(form));
  };

  const getErrorText = (field) => {
    if (!error || typeof error === 'string') return '';
    return Array.isArray(error[field]) ? error[field][0] : error[field] || '';
  };

  return (
    <Box sx={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: theme.palette.background.default, px: 2, py: 4, position: 'relative', overflow: 'hidden',
    }}>
      <Box sx={{
        position: 'absolute', top: '-5%', left: '20%', width: 400, height: 400, borderRadius: '50%',
        background: `radial-gradient(circle, ${theme.palette.secondary.main}10, transparent 70%)`,
        pointerEvents: 'none',
      }} />

      <Card sx={{ maxWidth: 520, width: '100%', borderRadius: 3 }}>
        <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Box sx={{
              width: 64, height: 64, borderRadius: '50%', mx: 'auto', mb: 2,
              background: `linear-gradient(135deg, ${theme.palette.secondary.main}, ${theme.palette.primary.main})`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 8px 24px ${theme.palette.secondary.main}40`,
            }}>
              <TaskAlt sx={{ fontSize: 32, color: 'white' }} />
            </Box>
            <Typography variant="h4" fontWeight={800} gutterBottom>Create Account</Typography>
            <Typography variant="body2" color="text.secondary">Join TaskFlow and get organized</Typography>
          </Box>

          {(error?.detail || localError) && (
            <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
              {localError || (typeof error === 'string' ? error : error.detail)}
            </Alert>
          )}
          {successMessage && (
            <Alert severity="success" sx={{ mb: 2, borderRadius: 2 }}>{successMessage}</Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField label="First Name" fullWidth value={form.first_name}
                  onChange={handleChange('first_name')} error={!!getErrorText('first_name')} helperText={getErrorText('first_name')} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField label="Last Name" fullWidth value={form.last_name}
                  onChange={handleChange('last_name')} error={!!getErrorText('last_name')} helperText={getErrorText('last_name')} />
              </Grid>
              <Grid item xs={12}>
                <TextField label="Username" fullWidth required value={form.username}
                  onChange={handleChange('username')} error={!!getErrorText('username')} helperText={getErrorText('username')} />
              </Grid>
              <Grid item xs={12}>
                <TextField label="Email" type="email" fullWidth required value={form.email}
                  onChange={handleChange('email')} error={!!getErrorText('email')} helperText={getErrorText('email')} />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Password" type={showPassword ? 'text' : 'password'} fullWidth required
                  value={form.password} onChange={handleChange('password')}
                  error={!!getErrorText('password')} helperText={getErrorText('password') || 'Minimum 8 characters'}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    )
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Confirm Password" type={showPassword ? 'text' : 'password'} fullWidth required
                  value={form.password2} onChange={handleChange('password2')}
                />
              </Grid>
            </Grid>

            <Button type="submit" variant="contained" color="secondary" size="large" fullWidth
              disabled={loading} sx={{ mt: 3, py: 1.5, fontSize: 16 }}>
              {loading ? 'Creating account...' : 'Create Account'}
            </Button>
          </Box>

          <Box sx={{ textAlign: 'center', mt: 3 }}>
            <Typography variant="body2" color="text.secondary">
              Already have an account?{' '}
              <Link component={RouterLink} to="/login" fontWeight={600} color="primary.main" underline="hover">
                Sign in
              </Link>
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
