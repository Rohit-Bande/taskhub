import {
  createAsyncThunk,
  createSlice,
  isRejectedWithValue,
} from "@reduxjs/toolkit";

export const getTask = createAsyncThunk(
  "getTask",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch(
        "https://69aa8a33e051e9456fa1b38e.mockapi.io/taskhub/taskhub",
      );
      const data = await res.json();
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

export const createTask = createAsyncThunk(
  "createTask",
  async (task, { rejectWithValue }) => {
    try {
      const res = await fetch(
        "https://69aa8a33e051e9456fa1b38e.mockapi.io/taskhub/taskhub",
        {
          method: "POST",
          headers: {
            "Content-Type": "Application/json",
          },
          body: JSON.stringify(task),
        },
      );
      const data = await res.json();
      console.log(data);

      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

export const updateTask = createAsyncThunk(
  "updateTask",
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const res = await fetch(
        `https://69aa8a33e051e9456fa1b38e.mockapi.io/taskhub/taskhub/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status }),
        },
      );
      const data = await res.json();
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

export const taskSlice = createSlice({
  name: "taskSlice",
  initialState: {
    totalTask: [],
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(getTask.pending, (state) => {
        state.loading = true;
      })
      .addCase(getTask.fulfilled, (state, action) => {
        state.loading = false;
        state.totalTask = action.payload;
      })
      .addCase(getTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createTask.pending, (state) => {
        state.loading = true;
      })
      .addCase(createTask.fulfilled, (state, action) => {
        state.loading = false;
        state.totalTask.push(action.payload);
      })
      .addCase(createTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateTask.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.totalTask.findIndex(
          (task) => task.id === action.payload.id,
        );

        if (index !== -1) {
          state.totalTask[index] = action.payload;
        }
      });
  },
});

export default taskSlice.reducer;
