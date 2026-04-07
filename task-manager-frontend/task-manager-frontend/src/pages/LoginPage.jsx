import React, { useState, useEffect } from 'react';
import {
  Box, Card, CardContent, TextField, Button, Typography,
  Alert, InputAdornment, IconButton, Link, Divider, Chip, useTheme
} from '@mui/material';
import { Visibility, VisibilityOff, TaskAlt, LightMode, DarkMode, Palette } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { loginUser, clearMessages } from '../store/slices/authSlice';
import { setTheme } from '../store/slices/themeSlice';

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const theme = useTheme();
  const { loading, error, isAuthenticated } = useSelector((s) => s.auth);
  const { mode } = useSelector((s) => s.theme);

  const [form, setForm] = useState({ username: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (isAuthenticated) navigate('/dashboard');
    return () => dispatch(clearMessages());
  }, [isAuthenticated, navigate, dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser(form));
  };

  const themeIcons = [
    { v: 'light', icon: <LightMode fontSize="small" />, label: 'Light' },
    { v: 'dark', icon: <DarkMode fontSize="small" />, label: 'Dark' },
    { v: 'colorful', icon: <Palette fontSize="small" />, label: 'Colorful' },
  ];

  return (
    <Box sx={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: theme.palette.background.default, px: 2, position: 'relative', overflow: 'hidden',
    }}>
      {/* Decorative blobs */}
      <Box sx={{
        position: 'absolute', top: '10%', right: '15%', width: 300, height: 300, borderRadius: '50%',
        background: `radial-gradient(circle, ${theme.palette.primary.main}18, transparent 70%)`,
        pointerEvents: 'none',
      }} />
      <Box sx={{
        position: 'absolute', bottom: '10%', left: '10%', width: 250, height: 250, borderRadius: '50%',
        background: `radial-gradient(circle, ${theme.palette.secondary.main}14, transparent 70%)`,
        pointerEvents: 'none',
      }} />

      {/* Theme switcher */}
      <Box sx={{ position: 'absolute', top: 20, right: 20, display: 'flex', gap: 1 }}>
        {themeIcons.map((t) => (
          <IconButton key={t.v} onClick={() => dispatch(setTheme(t.v))} size="small"
            sx={{ bgcolor: mode === t.v ? theme.palette.primary.main : theme.palette.action.hover,
              color: mode === t.v ? theme.palette.primary.contrastText : 'inherit',
              borderRadius: 2, '&:hover': { bgcolor: theme.palette.primary.light } }}>
            {t.icon}
          </IconButton>
        ))}
      </Box>

      <Card sx={{ maxWidth: 440, width: '100%', borderRadius: 3, overflow: 'visible', position: 'relative' }}>
        <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Box sx={{
              width: 64, height: 64, borderRadius: '50%', mx: 'auto', mb: 2,
              background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 8px 24px ${theme.palette.primary.main}40`,
            }}>
              <TaskAlt sx={{ fontSize: 32, color: 'white' }} />
            </Box>
            <Typography variant="h4" fontWeight={800} gutterBottom>Welcome back</Typography>
            <Typography variant="body2" color="text.secondary">Sign in to your TaskFlow account</Typography>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
              {typeof error === 'string' ? error : error.detail || 'Invalid credentials'}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <TextField
              label="Username" fullWidth required
              value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })}
              autoFocus
            />
            <TextField
              label="Password" type={showPassword ? 'text' : 'password'} fullWidth required
              value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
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

            <Button type="submit" variant="contained" color="primary" size="large" fullWidth
              disabled={loading} sx={{ py: 1.5, fontSize: 16, mt: 1 }}>
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </Box>

          <Divider sx={{ my: 3 }}>
            <Chip label="New here?" size="small" />
          </Divider>

          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              Don't have an account?{' '}
              <Link component={RouterLink} to="/register" fontWeight={600} color="secondary.main" underline="hover">
                Create account
              </Link>
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
