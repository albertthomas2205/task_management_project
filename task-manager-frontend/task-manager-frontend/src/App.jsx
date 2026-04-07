import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { Provider, useSelector, useDispatch } from 'react-redux';
import { ThemeProvider, CssBaseline, Box, Toolbar } from '@mui/material';
import store from './store';
import { themes } from './theme/themes';
import { fetchCurrentUser } from './store/slices/authSlice';
import Navbar from './components/layout/Navbar';
import Sidebar, { DRAWER_WIDTH } from './components/layout/Sidebar';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import TasksPage from './pages/TasksPage';
import ProfilePage from './pages/ProfilePage';

function ProtectedLayout() {
  const { isAuthenticated } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (isAuthenticated) dispatch(fetchCurrentUser());
  }, [isAuthenticated, dispatch]);

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return (
    <Box sx={{ display: 'flex' }}>
      <Navbar onMenuClick={() => setMobileOpen(true)} />
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <Box component="main" sx={{
        flexGrow: 1, p: { xs: 2, sm: 3 },
        ml: { md: `${DRAWER_WIDTH}px` },
        minHeight: '100vh',
        bgcolor: 'background.default',
      }}>
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
}

function AppWithTheme() {
  const { mode } = useSelector((s) => s.theme);
  const theme = themes[mode] || themes.dark;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route element={<ProtectedLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/tasks" element={<TasksPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <AppWithTheme />
    </Provider>
  );
}
