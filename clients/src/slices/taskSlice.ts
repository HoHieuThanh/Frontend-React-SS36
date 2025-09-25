import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export interface Task {
  id: number;
  taskName: string;
  priority: "low" | "medium" | "high";
  completed: boolean;
}

interface TaskState {
  data: Task[];
  status: "idle" | "pending" | "succeeded" | "failed";
  error: string | null;
}

const initialState: TaskState = {
  data: [],
  status: "idle",
  error: null,
};

const API_URL = "http://localhost:8080/tasks";

export const getAllTask = createAsyncThunk("tasks/getAll", async () => {
  const res = await axios.get(API_URL);
  return res.data;
});

export const addTask = createAsyncThunk(
  "tasks/add",
  async (newTask: { taskName: string; priority: "low" | "medium" | "high" }) => {
    const res = await axios.post(API_URL, {
      ...newTask,
      completed: false,
    });
    return res.data;
  }
);

export const deleteTask = createAsyncThunk(
  "tasks/delete",
  async (id: number) => {
    await axios.delete(`${API_URL}/${id}`);
    return id; // trả về number
  }
);


export const updateTask = createAsyncThunk(
  "tasks/update",
  async (task: Task) => {
    if (!task.id) throw new Error("Task không có id");
    const res = await axios.put(`${API_URL}/${task.id}`, task);
    return res.data;
  }
);

const taskSlice = createSlice({
  name: "task",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllTask.pending, (state) => {
        state.status = "pending";
      })
      .addCase(getAllTask.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload;
      })
      .addCase(getAllTask.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Lỗi khi lấy công việc";
      })

      .addCase(addTask.fulfilled, (state, action) => {
        state.data.push(action.payload);
      })

      .addCase(deleteTask.fulfilled, (state, action) => {
        state.data = state.data.filter((t) => t.id !== action.payload);
      })
      

      .addCase(updateTask.fulfilled, (state, action) => {
        const index = state.data.findIndex((t) => t.id === action.payload.id);
        if (index !== -1) {
          state.data[index] = action.payload;
        }
      });
  },
});

export default taskSlice.reducer;
