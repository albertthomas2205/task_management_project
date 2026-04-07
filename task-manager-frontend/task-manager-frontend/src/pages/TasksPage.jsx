import React, { useEffect, useState } from 'react';
import {
  Box, Card, CardContent, Typography, Button, TextField, Grid,
  Chip, IconButton, Tooltip, FormControl, InputLabel, Select, MenuItem,
  InputAdornment, Menu, ListItemIcon, Skeleton, Alert, ToggleButtonGroup,
  ToggleButton, useTheme, alpha, Fade
} from '@mui/material';
import {
  Add, Search, Edit, Delete, CheckCircle, RadioButtonUnchecked,
  MoreVert, FilterList, ViewList, ViewModule, SortByAlpha, Flag
} from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import {
  fetchTasks, deleteTask, markCompleted, markPending, setFilters
} from '../store/slices/tasksSlice';
import TaskFormDialog from '../components/tasks/TaskFormDialog';
import { format } from 'date-fns';

const priorityConfig = {
  high: { color: 'error', label: 'High', dot: '🔴' },
  medium: { color: 'warning', label: 'Medium', dot: '🟡' },
  low: { color: 'success', label: 'Low', dot: '🟢' },
};

function TaskCard({ task, onEdit, onDelete, onToggle }) {
  const theme = useTheme();
  const [menuAnchor, setMenuAnchor] = useState(null);
  const pc = priorityConfig[task.priority] || priorityConfig.medium;
  const isCompleted = task.status === 'completed';

  return (
    <Card sx={{
      opacity: isCompleted ? 0.8 : 1,
      borderLeft: `4px solid ${isCompleted ? theme.palette.success.main : theme.palette[pc.color]?.main || theme.palette.warning.main}`,
    }}>
      <CardContent sx={{ p: 2.5 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, flexGrow: 1, minWidth: 0 }}>
            <Tooltip title={isCompleted ? 'Mark pending' : 'Mark completed'}>
              <IconButton size="small" onClick={() => onToggle(task)} sx={{ mt: -0.5, color: isCompleted ? 'success.main' : 'action.disabled', flexShrink: 0 }}>
                {isCompleted ? <CheckCircle /> : <RadioButtonUnchecked />}
              </IconButton>
            </Tooltip>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="subtitle1" fontWeight={700}
                sx={{ textDecoration: isCompleted ? 'line-through' : 'none', color: isCompleted ? 'text.disabled' : 'text.primary', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {task.title}
              </Typography>
              {task.description && (
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                  {task.description}
                </Typography>
              )}
            </Box>
          </Box>
          <IconButton size="small" onClick={(e) => setMenuAnchor(e.currentTarget)} sx={{ flexShrink: 0, ml: 1 }}>
            <MoreVert fontSize="small" />
          </IconButton>
          <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={() => setMenuAnchor(null)}
            PaperProps={{ sx: { borderRadius: 2, minWidth: 160 } }}>
            <MenuItem onClick={() => { onEdit(task); setMenuAnchor(null); }} sx={{ gap: 1.5, borderRadius: 1, m: 0.5 }}>
              <ListItemIcon><Edit fontSize="small" /></ListItemIcon>Edit
            </MenuItem>
            <MenuItem onClick={() => { onToggle(task); setMenuAnchor(null); }} sx={{ gap: 1.5, borderRadius: 1, m: 0.5 }}>
              <ListItemIcon>{isCompleted ? <RadioButtonUnchecked fontSize="small" /> : <CheckCircle fontSize="small" color="success" />}</ListItemIcon>
              {isCompleted ? 'Mark Pending' : 'Mark Complete'}
            </MenuItem>
            <MenuItem onClick={() => { onDelete(task.id); setMenuAnchor(null); }} sx={{ gap: 1.5, borderRadius: 1, m: 0.5, color: 'error.main' }}>
              <ListItemIcon><Delete fontSize="small" color="error" /></ListItemIcon>Delete
            </MenuItem>
          </Menu>
        </Box>

        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', alignItems: 'center' }}>
          <Chip label={pc.dot + ' ' + pc.label} size="small" color={pc.color} variant="outlined" sx={{ height: 22, fontSize: 11, fontWeight: 700 }} />
          <Chip label={isCompleted ? '✅ Done' : '⏳ Pending'} size="small"
            color={isCompleted ? 'success' : 'default'} sx={{ height: 22, fontSize: 11 }} />
          {task.due_date && (
            <Typography variant="caption" color="text.secondary" sx={{ ml: 'auto' }}>
              📅 {format(new Date(task.due_date), 'MMM dd, yyyy')}
            </Typography>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}

export default function TasksPage() {
  const dispatch = useDispatch();
  const location = useLocation();
  const { items, loading, error, filters } = useSelector((s) => s.tasks);
  const [openForm, setOpenForm] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [viewMode, setViewMode] = useState('grid');
  const [localSearch, setLocalSearch] = useState('');

  // Parse URL params
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const statusParam = params.get('status') || '';
    dispatch(setFilters({ status: statusParam }));
  }, [location.search, dispatch]);

  useEffect(() => {
    const params = {};
    if (filters.status) params.status = filters.status;
    if (filters.priority) params.priority = filters.priority;
    if (localSearch) params.search = localSearch;
    dispatch(fetchTasks(params));
  }, [filters.status, filters.priority, localSearch, dispatch]);

  const handleEdit = (task) => { setEditTask(task); setOpenForm(true); };
  const handleCloseForm = () => { setOpenForm(false); setEditTask(null); };
  const handleDelete = (id) => dispatch(deleteTask(id));
  const handleToggle = (task) => {
    if (task.status === 'completed') dispatch(markPending(task.id));
    else dispatch(markCompleted(task.id));
  };

  const displayedItems = items;

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" fontWeight={800} gutterBottom>Tasks</Typography>
          <Typography variant="body2" color="text.secondary">
            {displayedItems.length} task{displayedItems.length !== 1 ? 's' : ''} found
          </Typography>
        </Box>
        <Button variant="contained" color="primary" startIcon={<Add />}
          onClick={() => setOpenForm(true)} sx={{ height: 44 }}>
          New Task
        </Button>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{String(error)}</Alert>}

      {/* Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ p: 2 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} sm={5}>
              <TextField fullWidth placeholder="Search tasks..." size="small" value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                InputProps={{ startAdornment: <InputAdornment position="start"><Search fontSize="small" /></InputAdornment> }}
              />
            </Grid>
            <Grid item xs={6} sm={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Status</InputLabel>
                <Select value={filters.status} onChange={(e) => dispatch(setFilters({ status: e.target.value }))} label="Status">
                  <MenuItem value="">All</MenuItem>
                  <MenuItem value="pending">Pending</MenuItem>
                  <MenuItem value="completed">Completed</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={6} sm={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Priority</InputLabel>
                <Select value={filters.priority || ''} onChange={(e) => dispatch(setFilters({ priority: e.target.value }))} label="Priority">
                  <MenuItem value="">All</MenuItem>
                  <MenuItem value="high">🔴 High</MenuItem>
                  <MenuItem value="medium">🟡 Medium</MenuItem>
                  <MenuItem value="low">🟢 Low</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={1} sx={{ display: 'flex', justifyContent: { xs: 'flex-start', sm: 'flex-end' } }}>
              <ToggleButtonGroup value={viewMode} exclusive onChange={(_, v) => v && setViewMode(v)} size="small">
                <ToggleButton value="grid"><ViewModule fontSize="small" /></ToggleButton>
                <ToggleButton value="list"><ViewList fontSize="small" /></ToggleButton>
              </ToggleButtonGroup>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Task List */}
      {loading ? (
        <Grid container spacing={2}>
          {Array.from({ length: 6 }).map((_, i) => (
            <Grid item xs={12} sm={viewMode === 'grid' ? 6 : 12} md={viewMode === 'grid' ? 4 : 12} key={i}>
              <Skeleton height={130} sx={{ borderRadius: 2 }} />
            </Grid>
          ))}
        </Grid>
      ) : displayedItems.length === 0 ? (
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 8 }}>
            <Flag sx={{ fontSize: 60, color: 'action.disabled', mb: 2 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>No tasks found</Typography>
            <Typography variant="body2" color="text.disabled">Try adjusting your filters or create a new task</Typography>
            <Button variant="contained" startIcon={<Add />} onClick={() => setOpenForm(true)} sx={{ mt: 3 }}>
              Create First Task
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Grid container spacing={2}>
          {displayedItems.map((task) => (
            <Fade key={task.id} in timeout={300}>
              <Grid item xs={12} sm={viewMode === 'grid' ? 6 : 12} md={viewMode === 'grid' ? 4 : 12}>
                <TaskCard task={task} onEdit={handleEdit} onDelete={handleDelete} onToggle={handleToggle} />
              </Grid>
            </Fade>
          ))}
        </Grid>
      )}

      <TaskFormDialog open={openForm} onClose={handleCloseForm} editTask={editTask} />
    </Box>
  );
}
