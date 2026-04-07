import React, { useState, useEffect } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField,
  FormControl, InputLabel, Select, MenuItem, Grid, Alert, IconButton,
  Typography, Box, useTheme
} from '@mui/material';
import { Close, Add, Edit } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { createTask, updateTask } from '../../store/slices/tasksSlice';
import { clearError } from '../../store/slices/tasksSlice';

const defaultForm = {
  title: '', description: '', status: 'pending', priority: 'medium', due_date: '',
};

export default function TaskFormDialog({ open, onClose, editTask = null }) {
  const dispatch = useDispatch();
  const theme = useTheme();
  const { loading, error } = useSelector((s) => s.tasks);
  const [form, setForm] = useState(defaultForm);

  useEffect(() => {
    if (editTask) {
      setForm({
        title: editTask.title || '',
        description: editTask.description || '',
        status: editTask.status || 'pending',
        priority: editTask.priority || 'medium',
        due_date: editTask.due_date ? editTask.due_date.slice(0, 16) : '',
      });
    } else {
      setForm(defaultForm);
    }
  }, [editTask, open]);

  useEffect(() => {
    if (!open) dispatch(clearError());
  }, [open, dispatch]);

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async () => {
    const payload = { ...form };
    if (!payload.due_date) delete payload.due_date;

    let result;
    if (editTask) {
      result = await dispatch(updateTask({ id: editTask.id, data: payload }));
    } else {
      result = await dispatch(createTask(payload));
    }
    if (!result.error) onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth
      PaperProps={{ sx: { borderRadius: 3 } }}>
      <DialogTitle sx={{ pb: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box sx={{
            p: 1, borderRadius: 1.5,
            background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
          }}>
            {editTask ? <Edit sx={{ color: 'white', fontSize: 18 }} /> : <Add sx={{ color: 'white', fontSize: 18 }} />}
          </Box>
          <Typography variant="h6" fontWeight={700}>
            {editTask ? 'Edit Task' : 'Create New Task'}
          </Typography>
        </Box>
        <IconButton onClick={onClose} size="small"><Close /></IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 2 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
            {typeof error === 'string' ? error : JSON.stringify(error)}
          </Alert>
        )}

        <Grid container spacing={2.5}>
          <Grid item xs={12}>
            <TextField label="Task Title" fullWidth required value={form.title}
              onChange={handleChange('title')} placeholder="What needs to be done?" autoFocus />
          </Grid>
          <Grid item xs={12}>
            <TextField label="Description" fullWidth multiline rows={3} value={form.description}
              onChange={handleChange('description')} placeholder="Add more details..." />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel>Priority</InputLabel>
              <Select value={form.priority} onChange={handleChange('priority')} label="Priority"
                sx={{ borderRadius: 2 }}>
                <MenuItem value="low">🟢 Low</MenuItem>
                <MenuItem value="medium">🟡 Medium</MenuItem>
                <MenuItem value="high">🔴 High</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Select value={form.status} onChange={handleChange('status')} label="Status"
                sx={{ borderRadius: 2 }}>
                <MenuItem value="pending">⏳ Pending</MenuItem>
                <MenuItem value="completed">✅ Completed</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12}>
            <TextField label="Due Date & Time" type="datetime-local" fullWidth value={form.due_date}
              onChange={handleChange('due_date')} InputLabelProps={{ shrink: true }} />
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3, gap: 1.5 }}>
        <Button onClick={onClose} variant="outlined" sx={{ borderRadius: 2 }}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained" color="primary" disabled={loading || !form.title}
          sx={{ borderRadius: 2, minWidth: 120 }}>
          {loading ? 'Saving...' : editTask ? 'Save Changes' : 'Create Task'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
