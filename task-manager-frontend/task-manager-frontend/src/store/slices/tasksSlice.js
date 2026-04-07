import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { tasksAPI } from '../../services/api';

export const fetchTasks = createAsyncThunk('tasks/fetchAll', async (params, { rejectWithValue }) => {
  try {
    const { data } = await tasksAPI.getAll(params);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data);
  }
});

export const fetchSummary = createAsyncThunk('tasks/summary', async (_, { rejectWithValue }) => {
  try {
    const { data } = await tasksAPI.getSummary();
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data);
  }
});

export const createTask = createAsyncThunk('tasks/create', async (taskData, { rejectWithValue }) => {
  try {
    const { data } = await tasksAPI.create(taskData);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data);
  }
});

export const updateTask = createAsyncThunk('tasks/update', async ({ id, data: taskData }, { rejectWithValue }) => {
  try {
    const { data } = await tasksAPI.update(id, taskData);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data);
  }
});

export const deleteTask = createAsyncThunk('tasks/delete', async (id, { rejectWithValue }) => {
  try {
    await tasksAPI.delete(id);
    return id;
  } catch (err) {
    return rejectWithValue(err.response?.data);
  }
});

export const markCompleted = createAsyncThunk('tasks/markCompleted', async (id, { rejectWithValue }) => {
  try {
    const { data } = await tasksAPI.markCompleted(id);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data);
  }
});

export const markPending = createAsyncThunk('tasks/markPending', async (id, { rejectWithValue }) => {
  try {
    const { data } = await tasksAPI.markPending(id);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data);
  }
});

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: {
    items: [],
    summary: { total: 0, pending: 0, completed: 0 },
    loading: false,
    error: null,
    filters: { status: '', priority: '', search: '' },
  },
  reducers: {
    setFilters(state, action) {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    const setLoading = (s) => { s.loading = true; s.error = null; };
    const setError = (s, a) => { s.loading = false; s.error = a.payload; };

    builder
      .addCase(fetchTasks.pending, setLoading)
      .addCase(fetchTasks.fulfilled, (s, a) => { s.loading = false; s.items = a.payload.results || a.payload; })
      .addCase(fetchTasks.rejected, setError)

      .addCase(fetchSummary.fulfilled, (s, a) => { s.summary = a.payload; })

      .addCase(createTask.pending, setLoading)
      .addCase(createTask.fulfilled, (s, a) => { s.loading = false; s.items.unshift(a.payload); s.summary.total++; s.summary.pending++; })
      .addCase(createTask.rejected, setError)

      .addCase(updateTask.pending, setLoading)
      .addCase(updateTask.fulfilled, (s, a) => {
        s.loading = false;
        const idx = s.items.findIndex(t => t.id === a.payload.id);
        if (idx !== -1) s.items[idx] = a.payload;
      })
      .addCase(updateTask.rejected, setError)

      .addCase(deleteTask.pending, setLoading)
      .addCase(deleteTask.fulfilled, (s, a) => {
        const task = s.items.find(t => t.id === a.payload);
        s.loading = false;
        s.items = s.items.filter(t => t.id !== a.payload);
        if (task) { s.summary.total--; task.status === 'completed' ? s.summary.completed-- : s.summary.pending--; }
      })
      .addCase(deleteTask.rejected, setError)

      .addCase(markCompleted.fulfilled, (s, a) => {
        const idx = s.items.findIndex(t => t.id === a.payload.id);
        if (idx !== -1) { s.items[idx] = a.payload; s.summary.pending--; s.summary.completed++; }
      })
      .addCase(markPending.fulfilled, (s, a) => {
        const idx = s.items.findIndex(t => t.id === a.payload.id);
        if (idx !== -1) { s.items[idx] = a.payload; s.summary.completed--; s.summary.pending++; }
      });
  },
});

export const { setFilters, clearError } = tasksSlice.actions;
export default tasksSlice.reducer;
