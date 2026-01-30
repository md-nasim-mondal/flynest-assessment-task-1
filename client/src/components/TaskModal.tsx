import { useState, useEffect } from "react";
import { X } from "lucide-react";
import {
  useAddTaskMutation,
  useUpdateTaskMutation,
  type Task,
} from "../redux/features/tasks/taskApi";
import { Button } from "./ui/Button";
import { Input } from "./ui/Input";
import { toast } from "sonner";

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  taskToEdit?: Task | null;
  userEmail: string;
}

export function TaskModal({
  isOpen,
  onClose,
  taskToEdit,
  userEmail,
}: TaskModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState<"Low" | "Medium" | "High">("Medium");
  const [status, setStatus] = useState<"Pending" | "Completed">("Pending");

  const [addTask, { isLoading: isAdding }] = useAddTaskMutation();
  const [updateTask, { isLoading: isUpdating }] = useUpdateTaskMutation();

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setDescription(taskToEdit.description);
      setDueDate(taskToEdit.dueDate);
      setPriority(taskToEdit.priority);
      setStatus(taskToEdit.status);
    } else {
      setTitle("");
      setDescription("");
      setDueDate("");
      setPriority("Medium");
      setStatus("Pending");
    }
  }, [taskToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const taskData = {
        title,
        description,
        dueDate,
        priority,
        status,
        userEmail,
      };

      if (taskToEdit) {
        await updateTask({ id: taskToEdit._id, data: taskData }).unwrap();
        toast.success("Task updated successfully");
      } else {
        await addTask(taskData).unwrap();
        toast.success("Task added successfully");
      }
      onClose();
    } catch (err) {
      toast.error("Failed to save task");
    }
  };

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm'>
      <div className='w-full max-w-lg rounded-xl bg-white p-6 shadow-2xl'>
        <div className='mb-6 flex items-center justify-between'>
          <h2 className='text-xl font-bold text-gray-900'>
            {taskToEdit ? "Edit Task" : "New Task"}
          </h2>
          <button
            onClick={onClose}
            className='rounded-full p-1 hover:bg-gray-100'>
            <X className='h-5 w-5 text-gray-500' />
          </button>
        </div>

        <form onSubmit={handleSubmit} className='space-y-4'>
          <div>
            <label className='mb-1 block text-sm font-medium text-gray-700'>
              Title
            </label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder='Task title'
            />
          </div>

          <div>
            <label className='mb-1 block text-sm font-medium text-gray-700'>
              Description
            </label>
            <textarea
              className='w-full rounded-md border border-gray-300 p-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500'
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              placeholder='Task description'
            />
          </div>

          <div className='grid grid-cols-2 gap-4'>
            <div>
              <label className='mb-1 block text-sm font-medium text-gray-700'>
                Due Date
              </label>
              <Input
                type='date'
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                required
              />
            </div>
            <div>
              <label className='mb-1 block text-sm font-medium text-gray-700'>
                Priority
              </label>
              <select
                className='w-full rounded-md border border-gray-300 p-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500'
                value={priority}
                onChange={(e) =>
                  setPriority(e.target.value as "Low" | "Medium" | "High")
                }>
                <option value='Low'>Low</option>
                <option value='Medium'>Medium</option>
                <option value='High'>High</option>
              </select>
            </div>
          </div>

          <div>
            <label className='mb-1 block text-sm font-medium text-gray-700'>
              Status
            </label>
            <select
              className='w-full rounded-md border border-gray-300 p-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500'
              value={status}
              onChange={(e) =>
                setStatus(e.target.value as "Pending" | "Completed")
              }>
              <option value='Pending'>Pending</option>
              <option value='Completed'>Completed</option>
            </select>
          </div>

          <div className='mt-6 flex justify-end gap-3'>
            <Button type='button' variant='ghost' onClick={onClose}>
              Cancel
            </Button>
            <Button type='submit' disabled={isAdding || isUpdating}>
              {isAdding || isUpdating ? "Saving..." : "Save Task"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
