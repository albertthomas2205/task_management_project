import React from 'react';
import {
  Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText,
  Box, Typography, Divider, useTheme, Chip
} from '@mui/material';
import { Dashboard, CheckCircle, RadioButtonUnchecked, Person, TaskAlt } from '@mui/icons-material';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const DRAWER_WIDTH = 240;

const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: <Dashboard /> },
  { label: 'All Tasks', path: '/tasks', icon: <TaskAlt /> },
  { label: 'Pending', path: '/tasks?status=pending', icon: <RadioButtonUnchecked /> },
  { label: 'Completed', path: '/tasks?status=completed', icon: <CheckCircle /> },
  { label: 'Profile', path: '/profile', icon: <Person /> },
];

function SidebarContent({ onNavigate }) {
  const location = useLocation();
  const navigate = useNavigate();
  const theme = useTheme();
  const { summary } = useSelector((s) => s.tasks);

  const handleNav = (path) => {
    navigate(path);
    onNavigate?.();
  };

  const isActive = (path) => {
    const basePath = path.split('?')[0];
    return location.pathname === basePath && (!path.includes('?') || location.search === '?' + path.split('?')[1]);
  };

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', pt: 1 }}>
      <Box sx={{ px: 2.5, py: 2, display: { md: 'none' } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <TaskAlt color="primary" />
          <Typography variant="h6" fontWeight={800}>TaskFlow</Typography>
        </Box>
      </Box>

      <Divider sx={{ display: { md: 'none' } }} />

      <Box sx={{ px: 2, pt: 2, pb: 1 }}>
        <Typography variant="overline" color="text.secondary" sx={{ px: 1, fontSize: '0.7rem', letterSpacing: '0.1em' }}>
          Navigation
        </Typography>
      </Box>

      <List sx={{ px: 1.5, flexGrow: 1 }}>
        {navItems.map((item) => (
          <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              onClick={() => handleNav(item.path)}
              selected={isActive(item.path)}
              sx={{
                borderRadius: 2,
                '&.Mui-selected': {
                  bgcolor: theme.palette.primary.main,
                  color: theme.palette.primary.contrastText,
                  '& .MuiListItemIcon-root': { color: theme.palette.primary.contrastText },
                  '&:hover': { bgcolor: theme.palette.primary.dark },
                },
                '&:not(.Mui-selected):hover': { bgcolor: theme.palette.action.hover },
              }}
            >
              <ListItemIcon sx={{ minWidth: 38 }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: isActive(item.path) ? 700 : 500, fontSize: 14 }} />
              {item.label === 'Pending' && summary.pending > 0 && (
                <Chip label={summary.pending} size="small" color={isActive(item.path) ? 'default' : 'warning'} sx={{ height: 20, fontSize: 11, fontWeight: 700 }} />
              )}
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      <Box sx={{ px: 2.5, py: 2, mt: 'auto' }}>
        <Box sx={{ p: 2, borderRadius: 2, bgcolor: theme.palette.action.hover }}>
          <Typography variant="caption" color="text.secondary" fontWeight={600}>Task Progress</Typography>
          <Box sx={{ mt: 1, display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="h6" fontWeight={800}>{summary.total}</Typography>
            <Typography variant="body2" color="success.main" fontWeight={600}>
              {summary.completed} done
            </Typography>
          </Box>
          <Box sx={{ mt: 1, height: 4, borderRadius: 2, bgcolor: 'divider', overflow: 'hidden' }}>
            <Box sx={{
              height: '100%', borderRadius: 2,
              width: summary.total > 0 ? `${(summary.completed / summary.total) * 100}%` : '0%',
              bgcolor: 'success.main',
              transition: 'width 0.5s ease',
            }} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default function Sidebar({ mobileOpen, onClose }) {
  const theme = useTheme();

  return (
    <>
      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box', mt: '64px' },
        }}
      >
        <SidebarContent onNavigate={onClose} />
      </Drawer>

      {/* Desktop Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH, boxSizing: 'border-box', mt: '64px', height: 'calc(100% - 64px)',
            borderRight: `1px solid ${theme.palette.divider}`,
            background: theme.palette.background.paper,
          },
        }}
        open
      >
        <SidebarContent />
      </Drawer>
    </>
  );
}

export { DRAWER_WIDTH };
