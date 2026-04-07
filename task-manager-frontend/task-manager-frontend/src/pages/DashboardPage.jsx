import React, { useEffect } from 'react';
import {
  Box, Grid, Card, CardContent, Typography, Button, LinearProgress,
  Chip, IconButton, Tooltip, useTheme, alpha, Skeleton
} from '@mui/material';
import {
  Add, CheckCircle, RadioButtonUnchecked, Assignment, TrendingUp,
  ArrowForward, MoreVert, Flag
} from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchTasks, fetchSummary, markCompleted, markPending } from '../store/slices/tasksSlice';
import TaskFormDialog from '../components/tasks/TaskFormDialog';
import { useState } from 'react';
import { format } from 'date-fns';

const priorityConfig = {
  high: { color: 'error', label: 'High', icon: '🔴' },
  medium: { color: 'warning', label: 'Medium', icon: '🟡' },
  low: { color: 'success', label: 'Low', icon: '🟢' },
};

function StatCard({ title, value, icon, color, subtitle, loading }) {
  const theme = useTheme();
  return (
    <Card sx={{ height: '100%', position: 'relative', overflow: 'hidden' }}>
      <Box sx={{
        position: 'absolute', top: -20, right: -20, width: 100, height: 100, borderRadius: '50%',
        background: alpha(color || theme.palette.primary.main, 0.08),
      }} />
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Typography variant="body2" color="text.secondary" fontWeight={500} sx={{ mb: 1 }}>{title}</Typography>
            {loading ? <Skeleton width={60} height={50} /> : (
              <Typography variant="h3" fontWeight={800} color={color || 'text.primary'}>{value}</Typography>
            )}
            {subtitle && <Typography variant="caption" color="text.secondary">{subtitle}</Typography>}
          </Box>
          <Box sx={{
            p: 1.5, borderRadius: 2,
            background: alpha(color || theme.palette.primary.main, 0.12),
            color: color || theme.palette.primary.main,
          }}>
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

function TaskRow({ task, onToggle }) {
  const theme = useTheme();
  const pc = priorityConfig[task.priority] || priorityConfig.medium;

  return (
    <Box sx={{
      display: 'flex', alignItems: 'center', gap: 2, py: 1.5, px: 2,
      borderRadius: 2, transition: 'background 0.15s',
      '&:hover': { bgcolor: theme.palette.action.hover },
    }}>
      <Tooltip title={task.status === 'completed' ? 'Mark as pending' : 'Mark as completed'}>
        <IconButton size="small" onClick={() => onToggle(task)} sx={{ color: task.status === 'completed' ? 'success.main' : 'action.disabled' }}>
          {task.status === 'completed' ? <CheckCircle /> : <RadioButtonUnchecked />}
        </IconButton>
      </Tooltip>
      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <Typography variant="body2" fontWeight={600}
          sx={{ textDecoration: task.status === 'completed' ? 'line-through' : 'none', color: task.status === 'completed' ? 'text.disabled' : 'text.primary', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {task.title}
        </Typography>
        {task.due_date && (
          <Typography variant="caption" color="text.secondary">
            Due {format(new Date(task.due_date), 'MMM dd')}
          </Typography>
        )}
      </Box>
      <Chip label={pc.label} size="small" color={pc.color} variant="outlined" sx={{ fontSize: 11, height: 22 }} />
    </Box>
  );
}

export default function DashboardPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const theme = useTheme();
  const { items, summary, loading } = useSelector((s) => s.tasks);
  const { user } = useSelector((s) => s.auth);
  const [openForm, setOpenForm] = useState(false);

  useEffect(() => {
    dispatch(fetchTasks());
    dispatch(fetchSummary());
  }, [dispatch]);

  const recentTasks = items.slice(0, 6);
  const completionRate = summary.total > 0 ? Math.round((summary.completed / summary.total) * 100) : 0;
  const greeting = new Date().getHours() < 12 ? 'Good morning' : new Date().getHours() < 18 ? 'Good afternoon' : 'Good evening';

  const handleToggle = (task) => {
    if (task.status === 'completed') dispatch(markPending(task.id));
    else dispatch(markCompleted(task.id));
  };

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={800} gutterBottom>
          {greeting}, {user?.first_name || user?.username}! 👋
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {summary.pending > 0
            ? `You have ${summary.pending} pending task${summary.pending !== 1 ? 's' : ''} to complete`
            : 'All tasks completed! Great work.'}
        </Typography>
      </Box>

      {/* Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard title="Total Tasks" value={summary.total} loading={loading}
            icon={<Assignment />} color={theme.palette.primary.main} />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard title="Pending" value={summary.pending} loading={loading}
            icon={<RadioButtonUnchecked />} color={theme.palette.warning.main} />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard title="Completed" value={summary.completed} loading={loading}
            icon={<CheckCircle />} color={theme.palette.success.main} />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard title="Completion Rate" value={`${completionRate}%`} loading={loading}
            icon={<TrendingUp />} color={theme.palette.info?.main || theme.palette.secondary.main}
            subtitle="Keep it up!" />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Recent Tasks */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" fontWeight={700}>Recent Tasks</Typography>
                <Button endIcon={<ArrowForward />} size="small" onClick={() => navigate('/tasks')} color="secondary">
                  View All
                </Button>
              </Box>
              {loading ? (
                Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} height={56} sx={{ borderRadius: 2, mb: 0.5 }} />)
              ) : recentTasks.length > 0 ? (
                recentTasks.map((task) => <TaskRow key={task.id} task={task} onToggle={handleToggle} />)
              ) : (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <Assignment sx={{ fontSize: 48, color: 'action.disabled', mb: 1 }} />
                  <Typography color="text.secondary">No tasks yet</Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Progress Panel */}
        <Grid item xs={12} md={4}>
          <Card sx={{ mb: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={700} gutterBottom>Progress</Typography>
              <Box sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" color="text.secondary">Completion</Typography>
                  <Typography variant="body2" fontWeight={700}>{completionRate}%</Typography>
                </Box>
                <LinearProgress variant="determinate" value={completionRate} color="success"
                  sx={{ height: 8, borderRadius: 4 }} />
              </Box>
              {['high', 'medium', 'low'].map((p) => {
                const count = items.filter(t => t.priority === p).length;
                const pct = items.length > 0 ? (count / items.length) * 100 : 0;
                const cfg = priorityConfig[p];
                return (
                  <Box key={p} sx={{ mb: 1.5 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <Typography variant="caption">{cfg.icon}</Typography>
                        <Typography variant="caption" fontWeight={600}>{cfg.label} priority</Typography>
                      </Box>
                      <Typography variant="caption" color="text.secondary">{count}</Typography>
                    </Box>
                    <LinearProgress variant="determinate" value={pct} color={cfg.color}
                      sx={{ height: 5, borderRadius: 3 }} />
                  </Box>
                );
              })}
            </CardContent>
          </Card>

          <Button variant="contained" color="primary" fullWidth size="large" startIcon={<Add />}
            onClick={() => setOpenForm(true)} sx={{ py: 1.5 }}>
            Add New Task
          </Button>
        </Grid>
      </Grid>

      <TaskFormDialog open={openForm} onClose={() => setOpenForm(false)} />
    </Box>
  );
}
