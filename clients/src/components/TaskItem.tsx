import { Checkbox, Chip, IconButton } from '@mui/material';
import { Delete, Edit } from '@mui/icons-material';
import React from 'react';

interface TaskItemProps {
  id: number;
  taskName: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  onToggle: () => void;    // 👈 không cần id, chỉ gọi hàm
  onDelete: () => void;    // 👈 không cần id, chỉ gọi hàm
  onEdit: () => void;      // 👈 không cần id, chỉ gọi hàm
}


const priorityColor = {
  low: 'success',
  medium: 'warning',
  high: 'error',
} as const;

const TaskItem: React.FC<TaskItemProps> = ({
  taskName,
  completed,
  priority,
  onToggle,
  onDelete,
  onEdit,
}) => {
  return (
    <div className="flex items-center justify-between bg-white p-3 rounded-xl shadow-sm mb-2">
      <div className="flex items-center gap-3">
        <Checkbox checked={completed} onChange={() => onToggle()} />
        <span className={` ${completed ? 'line-through text-gray-400' : ''}`}>
          {taskName}
        </span>
        <Chip
          label={priority.toUpperCase()}
          color={priorityColor[priority]}
          size="small"
          className="ml-2"
        />
      </div>
      <div>
        <IconButton onClick={() => onDelete()} color="error">
          <Delete />
        </IconButton>
        <IconButton color="primary" onClick={() => onEdit()}>
          <Edit />
        </IconButton>
      </div>
    </div>
  );
};

export default TaskItem;
