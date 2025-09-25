import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from '@mui/material';
import React, { useState, useRef, useEffect } from 'react';
import type { Task } from '../slices/taskSlice'; 
interface TaskFormProps {
  onAdd: (taskName: string, priority: 'low' | 'medium' | 'high') => void;
  editingTask?: Task | null;
  onUpdate?: (task: Task) => void;
}

const TaskForm: React.FC<TaskFormProps> = ({ onAdd, editingTask, onUpdate }) => {
  const [taskName, setTaskName] = useState(editingTask ? editingTask.taskName : '');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>(
    editingTask ? editingTask.priority : 'medium'
  );
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editingTask) {
      setTaskName(editingTask.taskName);
      setPriority(editingTask.priority);
      inputRef.current?.focus();
    }
  }, [editingTask]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskName.trim()) {
      alert("Tên công việc không được để trống!");
      return;
    }

    if (editingTask && onUpdate) {
      onUpdate({ ...editingTask, taskName, priority });
    } else {
      onAdd(taskName, priority);
    }

    setTaskName('');
    setPriority('medium');
    inputRef.current?.focus();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-4 items-center bg-white p-4 rounded-2xl shadow-md"
    >
      <TextField
        label="Công việc mới"
        variant="outlined"
        size="small"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
        className="flex-1"
        inputRef={inputRef}
      />
      <FormControl size="small" className="w-36">
        <InputLabel>Ưu tiên</InputLabel>
        <Select
          value={priority}
          onChange={(e) => setPriority(e.target.value as 'low' | 'medium' | 'high')}
          label="Ưu tiên"
        >
          <MenuItem value="low">Thấp</MenuItem>
          <MenuItem value="medium">Trung bình</MenuItem>
          <MenuItem value="high">Cao</MenuItem>
        </Select>
      </FormControl>
      <Button type="submit" variant="contained" color="primary">
        {editingTask ? "Cập nhật" : "Thêm"}
      </Button>
    </form>
  );
};

export default TaskForm;
