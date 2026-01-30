import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Plus, LogOut, Search, Filter } from "lucide-react";
import {
  useGetTasksQuery,
  useDeleteTaskMutation,
  type Task,
} from "../redux/features/tasks/taskApi";
import { logout } from "../redux/features/auth/authSlice";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { type RootState } from "../redux/store";
import { toast } from "sonner";
import { TaskModal } from "../components/TaskModal";

export default function Dashboard() {
  const { user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const { data: tasks, isLoading } = useGetTasksQuery(user?.email || "");
  const [deleteTask] = useDeleteTaskMutation();
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const handleLogout = () => {
    dispatch(logout());
    toast.success("Logged out successfully");
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this task?")) return;
    try {
      await deleteTask(id).unwrap();
      toast.success("Task deleted");
    } catch (err) {
      toast.error("Failed to delete task");
    }
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const filteredTasks = tasks?.filter((task) => {
    const matchesFilter = filter === "All" || task.status === filter;
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.description.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className='min-h-screen bg-gray-50'>
      <header className='bg-white shadow'>
        <div className='mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8'>
          <div className='flex items-center gap-2'>
            <h1 className='text-2xl font-bold text-gray-900'>TaskTracker</h1>
          </div>
          <div className='flex items-center gap-4'>
            <span className='text-sm text-gray-500'>{user?.email}</span>
            <Button variant='ghost' size='sm' onClick={handleLogout}>
              <LogOut className='mr-2 h-4 w-4' />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className='mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8'>
        <div className='mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
          <div>
            <h2 className='text-xl font-semibold text-gray-900'>My Tasks</h2>
            <p className='text-sm text-gray-500'>Manage your daily goals</p>
          </div>
          <Button onClick={handleAddNew}>
            <Plus className='mr-2 h-4 w-4' />
            New Task
          </Button>
        </div>

        <div className='mb-6 flex flex-col sm:flex-row gap-4'>
          <div className='relative flex-1 max-w-sm'>
            <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400' />
            <Input
              className='pl-10'
              placeholder='Search tasks...'
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className='flex items-center gap-2'>
            <Filter className='h-4 w-4 text-gray-500' />
            <select
              className='rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none'
              value={filter}
              onChange={(e) => setFilter(e.target.value)}>
              <option value='All'>All Status</option>
              <option value='Pending'>Pending</option>
              <option value='Completed'>Completed</option>
            </select>
          </div>
        </div>

        {isLoading ? (
          <div className='flex justify-center py-12'>
            <div className='h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent'></div>
          </div>
        ) : (
          <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
            {filteredTasks?.map((task: Task) => (
              <div
                key={task._id}
                className='rounded-lg border bg-white p-4 shadow-sm hover:shadow-md transition-shadow relative group'>
                <div className='absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10'>
                  <Button
                    variant='ghost'
                    size='sm'
                    onClick={() => handleEdit(task)}>
                    Edit
                  </Button>
                </div>
                <div className='flex justify-between items-start mb-2 pr-12'>
                  <h3
                    className='font-semibold text-gray-900 truncate w-full'
                    title={task.title}>
                    {task.title}
                  </h3>
                </div>
                <div className='flex gap-2 mb-3'>
                  <span
                    className={`px-2 py-0.5 rounded text-xs font-medium border ${
                      task.priority === "High"
                        ? "bg-red-50 text-red-700 border-red-200"
                        : task.priority === "Medium"
                          ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                          : "bg-green-50 text-green-700 border-green-200"
                    }`}>
                    {task.priority}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-xs font-medium border ${
                      task.status === "Completed"
                        ? "bg-blue-50 text-blue-700 border-blue-200"
                        : "bg-gray-50 text-gray-700 border-gray-200"
                    }`}>
                    {task.status}
                  </span>
                </div>
                <p className='text-sm text-gray-600 mb-4 line-clamp-2 h-10'>
                  {task.description}
                </p>
                <div className='flex items-center justify-between mt-auto pt-2 border-t border-gray-100'>
                  <span className='text-xs text-gray-500'>
                    Due: {new Date(task.dueDate).toLocaleDateString()}
                  </span>
                  <Button
                    variant='ghost'
                    size='sm'
                    onClick={() => handleDelete(task._id)}
                    className='text-red-500 hover:text-red-700 hover:bg-red-50 -mr-2'>
                    Delete
                  </Button>
                </div>
              </div>
            ))}
            {filteredTasks?.length === 0 && (
              <div className='col-span-full py-12 text-center text-gray-500 bg-white rounded-lg border border-dashed'>
                <div className='mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 mb-4'>
                  <Search className='h-6 w-6 text-gray-400' />
                </div>
                <h3 className='text-lg font-medium text-gray-900'>
                  No tasks found
                </h3>
                <p className='mt-1 text-sm text-gray-500'>
                  {search || filter !== "All"
                    ? "Try adjusting your filters"
                    : "Get started by creating a new task"}
                </p>
              </div>
            )}
          </div>
        )}
      </main>

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        taskToEdit={editingTask}
        userEmail={user?.email || ""}
      />
    </div>
  );
}
