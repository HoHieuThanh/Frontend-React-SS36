import FilterControls from "./components/FilterControls";
import TaskForm from "./components/TaskForm";
import TaskItem from "./components/TaskItem";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "./hook/hook";
import {
  addTask,
  deleteTask,
  getAllTask,
  updateTask,
} from "./slices/taskSlice";

const App = () => {
  const { data: tasks, error, status } = useAppSelector((state) => state.task);
  const dispatch = useAppDispatch();
  const [editingTask, setEditingTask] = useState<any | null>(null);

  useEffect(() => {
    dispatch(getAllTask());
  }, [dispatch]);

  const [filters, setFilters] = useState({
    status: "all",
    priority: "all",
    search: "",
  });

  const handleAdd = (taskName: string, priority: "low" | "medium" | "high") => {
    if (!taskName.trim()) {
      alert("Tên công việc không được để trống!");
      return;
    }
    if (
      tasks.some((t) => t.taskName.toLowerCase() === taskName.toLowerCase())
    ) {
      alert("Tên công việc đã tồn tại!");
      return;
    }
    if (!priority) {
      alert("Vui lòng chọn độ ưu tiên!");
      return;
    }
    dispatch(addTask({ taskName, priority }));
  };

  const handleDelete = (id: number) => {
    dispatch(deleteTask(id));
  };

  const handleToggle = (task: any) => {
    dispatch(updateTask({ ...task, completed: !task.completed }));
  };

  const filteredTasks = tasks.filter((t) => {
    const matchStatus =
      filters.status === "all" ||
      (filters.status === "completed" && t.completed) ||
      (filters.status === "active" && !t.completed);

    const matchPriority =
      filters.priority === "all" || t.priority === filters.priority;

    const matchSearch = t.taskName
      .toLowerCase()
      .includes(filters.search.toLowerCase());

    return matchStatus && matchPriority && matchSearch;
  });

  if (status === "pending") return <div className="loader"></div>;
  if (error) {
    alert("Đã có lỗi xảy ra!");
    return <></>;
  }

  return (
    <div className="max-w-2xl mx-auto p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-center">📝 Task Manager</h1>
      <TaskForm
        onAdd={handleAdd}
        editingTask={editingTask}
        onUpdate={(updatedTask) => {
          dispatch(updateTask(updatedTask));
          setEditingTask(null);
        }}
      />
      <FilterControls
        status={filters.status}
        priority={filters.priority}
        search={filters.search}
        onStatusChange={(status) => setFilters({ ...filters, status })}
        onPriorityChange={(priority) => setFilters({ ...filters, priority })}
        onSearchChange={(search) => setFilters({ ...filters, search })}
      />
      <div>
        {filteredTasks.map((task) => (
          <TaskItem
            key={task.id}
            {...task}
            onToggle={() => handleToggle(task)}
            onDelete={() => handleDelete(task.id)}
            onEdit={() => setEditingTask(task)}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
