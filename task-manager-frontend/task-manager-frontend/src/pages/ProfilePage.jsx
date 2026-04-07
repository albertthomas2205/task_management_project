import React, { useState } from 'react';
import {
  Box, Card, CardContent, Typography, TextField, Button, Grid, Alert,
  Avatar, Divider, Tab, Tabs, IconButton, InputAdornment, useTheme
} from '@mui/material';
import { Edit, Save, Visibility, VisibilityOff, Lock, Person } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { updateProfile, changePassword, clearMessages } from '../store/slices/authSlice';

export default function ProfilePage() {
  const dispatch = useDispatch();
  const theme = useTheme();
  const { user, loading, error, successMessage } = useSelector((s) => s.auth);
  const [tab, setTab] = useState(0);
  const [editing, setEditing] = useState(false);
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);

  const [profileForm, setProfileForm] = useState({
    first_name: user?.first_name || '',
    last_name: user?.last_name || '',
    email: user?.email || '',
    bio: user?.profile?.bio || '',
  });

  const [passForm, setPassForm] = useState({
    old_password: '', new_password: '', confirm_password: '',
  });
  const [passError, setPassError] = useState('');

  const handleProfileSubmit = () => {
    dispatch(updateProfile(profileForm));
    setEditing(false);
  };

  const handlePasswordSubmit = () => {
    dispatch(clearMessages());
    setPassError('');
    if (passForm.new_password !== passForm.confirm_password) {
      setPassError('Passwords do not match'); return;
    }
    if (passForm.new_password.length < 8) {
      setPassError('New password must be at least 8 characters'); return;
    }
    dispatch(changePassword({ old_password: passForm.old_password, new_password: passForm.new_password }));
    setPassForm({ old_password: '', new_password: '', confirm_password: '' });
  };

  const initials = user
    ? `${user.first_name?.[0] || user.username?.[0] || '?'}${user.last_name?.[0] || ''}`.toUpperCase()
    : '?';

  return (
    <Box maxWidth={700}>
      <Typography variant="h4" fontWeight={800} gutterBottom>Profile</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
        Manage your account settings
      </Typography>

      {/* Avatar Card */}
      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 3 }}>
          <Avatar sx={{
            width: 80, height: 80, fontSize: 28, fontWeight: 800,
            background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
          }}>
            {initials}
          </Avatar>
          <Box>
            <Typography variant="h5" fontWeight={800}>{user?.first_name} {user?.last_name}</Typography>
            <Typography variant="body2" color="text.secondary">@{user?.username}</Typography>
            <Typography variant="body2" color="text.secondary">{user?.email}</Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Card>
        <Tabs value={tab} onChange={(_, v) => { setTab(v); dispatch(clearMessages()); }}
          sx={{ px: 2, borderBottom: `1px solid ${theme.palette.divider}` }}>
          <Tab icon={<Person />} iconPosition="start" label="Profile Info" />
          <Tab icon={<Lock />} iconPosition="start" label="Password" />
        </Tabs>

        <CardContent sx={{ p: 3 }}>
          {/* Messages */}
          {successMessage && <Alert severity="success" sx={{ mb: 2, borderRadius: 2 }}>{successMessage}</Alert>}
          {(error || passError) && (
            <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
              {passError || (typeof error === 'string' ? error : error?.detail || JSON.stringify(error))}
            </Alert>
          )}

          {tab === 0 && (
            <Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h6" fontWeight={700}>Personal Information</Typography>
                <Button startIcon={<Edit />} onClick={() => setEditing(!editing)} variant="outlined" size="small">
                  {editing ? 'Cancel' : 'Edit'}
                </Button>
              </Box>
              <Grid container spacing={2.5}>
                <Grid item xs={12} sm={6}>
                  <TextField label="First Name" fullWidth value={profileForm.first_name}
                    onChange={(e) => setProfileForm({ ...profileForm, first_name: e.target.value })}
                    disabled={!editing} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField label="Last Name" fullWidth value={profileForm.last_name}
                    onChange={(e) => setProfileForm({ ...profileForm, last_name: e.target.value })}
                    disabled={!editing} />
                </Grid>
                <Grid item xs={12}>
                  <TextField label="Email" type="email" fullWidth value={profileForm.email}
                    onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                    disabled={!editing} />
                </Grid>
                <Grid item xs={12}>
                  <TextField label="Username" fullWidth value={user?.username || ''} disabled />
                </Grid>
                <Grid item xs={12}>
                  <TextField label="Bio" multiline rows={3} fullWidth value={profileForm.bio}
                    onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                    disabled={!editing} placeholder="Tell us about yourself..." />
                </Grid>
              </Grid>
              {editing && (
                <Button variant="contained" startIcon={<Save />} onClick={handleProfileSubmit}
                  disabled={loading} sx={{ mt: 3 }}>
                  {loading ? 'Saving...' : 'Save Changes'}
                </Button>
              )}
            </Box>
          )}

          {tab === 1 && (
            <Box>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 3 }}>Change Password</Typography>
              <Grid container spacing={2.5}>
                {[
                  { label: 'Current Password', field: 'old_password', show: showOld, toggle: () => setShowOld(!showOld) },
                  { label: 'New Password', field: 'new_password', show: showNew, toggle: () => setShowNew(!showNew) },
                  { label: 'Confirm New Password', field: 'confirm_password', show: showNew, toggle: () => setShowNew(!showNew) },
                ].map(({ label, field, show, toggle }) => (
                  <Grid item xs={12} key={field}>
                    <TextField
                      label={label} type={show ? 'text' : 'password'} fullWidth
                      value={passForm[field]}
                      onChange={(e) => setPassForm({ ...passForm, [field]: e.target.value })}
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton onClick={toggle} edge="end">
                              {show ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        )
                      }}
                    />
                  </Grid>
                ))}
              </Grid>
              <Button variant="contained" color="secondary" onClick={handlePasswordSubmit}
                disabled={loading || !passForm.old_password || !passForm.new_password}
                sx={{ mt: 3 }}>
                {loading ? 'Updating...' : 'Update Password'}
              </Button>
            </Box>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
