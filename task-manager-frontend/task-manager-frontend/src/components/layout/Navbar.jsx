import React, { useState } from 'react';
import {
  AppBar, Toolbar, Typography, IconButton, Box, Menu, MenuItem,
  Avatar, Tooltip, Chip, useTheme, Divider, ListItemIcon
} from '@mui/material';
import {
  TaskAlt, LightMode, DarkMode, Palette, Person, Logout,
  Settings, Menu as MenuIcon, Close
} from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../../store/slices/authSlice';
import { setTheme } from '../../store/slices/themeSlice';

const themeOptions = [
  { value: 'light', label: 'Light', icon: <LightMode fontSize="small" /> },
  { value: 'dark', label: 'Dark', icon: <DarkMode fontSize="small" /> },
  { value: 'colorful', label: 'Colorful', icon: <Palette fontSize="small" /> },
];

export default function Navbar({ onMenuClick }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const theme = useTheme();
  const { user } = useSelector((s) => s.auth);
  const { mode } = useSelector((s) => s.theme);
  const [anchorEl, setAnchorEl] = useState(null);
  const [themeAnchor, setThemeAnchor] = useState(null);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const initials = user
    ? `${user.first_name?.[0] || user.username?.[0] || '?'}${user.last_name?.[0] || ''}`.toUpperCase()
    : '?';

  return (
    <AppBar position="fixed" elevation={0}>
      <Toolbar sx={{ px: { xs: 2, sm: 3 } }}>
        {onMenuClick && (
          <IconButton edge="start" color="inherit" onClick={onMenuClick} sx={{ mr: 1, display: { md: 'none' } }}>
            <MenuIcon />
          </IconButton>
        )}

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexGrow: 1 }}>
          <TaskAlt sx={{ fontSize: 28 }} />
          <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: '-0.02em', display: { xs: 'none', sm: 'block' } }}>
            TaskFlow
          </Typography>
        </Box>

        {/* Theme Switcher */}
        <Tooltip title="Change Theme">
          <IconButton color="inherit" onClick={(e) => setThemeAnchor(e.currentTarget)} sx={{ mr: 1 }}>
            {mode === 'dark' ? <DarkMode /> : mode === 'colorful' ? <Palette /> : <LightMode />}
          </IconButton>
        </Tooltip>
        <Menu anchorEl={themeAnchor} open={Boolean(themeAnchor)} onClose={() => setThemeAnchor(null)}
          PaperProps={{ sx: { mt: 1, borderRadius: 2, minWidth: 140 } }}>
          {themeOptions.map((t) => (
            <MenuItem key={t.value} onClick={() => { dispatch(setTheme(t.value)); setThemeAnchor(null); }}
              selected={mode === t.value} sx={{ gap: 1.5, borderRadius: 1, mx: 0.5 }}>
              {t.icon}{t.label}
            </MenuItem>
          ))}
        </Menu>

        {/* User Menu */}
        <Tooltip title={user?.username || 'Account'}>
          <IconButton onClick={(e) => setAnchorEl(e.currentTarget)} sx={{ p: 0.5 }}>
            <Avatar sx={{
              width: 36, height: 36, fontSize: 14, fontWeight: 700,
              bgcolor: theme.palette.secondary.main,
              color: theme.palette.mode === 'light' ? 'white' : theme.palette.background.default,
            }}>
              {initials}
            </Avatar>
          </IconButton>
        </Tooltip>
        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}
          PaperProps={{ sx: { mt: 1, borderRadius: 2, minWidth: 200 } }}>
          <Box sx={{ px: 2, py: 1.5 }}>
            <Typography variant="subtitle2" fontWeight={700}>{user?.first_name} {user?.last_name}</Typography>
            <Typography variant="caption" color="text.secondary">@{user?.username}</Typography>
          </Box>
          <Divider />
          <MenuItem onClick={() => { navigate('/profile'); setAnchorEl(null); }} sx={{ gap: 1.5, borderRadius: 1, m: 0.5 }}>
            <ListItemIcon><Person fontSize="small" /></ListItemIcon>Profile
          </MenuItem>
          <MenuItem onClick={handleLogout} sx={{ gap: 1.5, borderRadius: 1, m: 0.5, color: 'error.main' }}>
            <ListItemIcon><Logout fontSize="small" color="error" /></ListItemIcon>Logout
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
}
