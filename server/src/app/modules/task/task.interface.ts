export type TTaskStatus = "Pending" | "Completed";
export type TTaskPriority = "Low" | "Medium" | "High";

export interface ITask {
  title: string;
  description: string;
  dueDate: string;
  status: TTaskStatus;
  priority: TTaskPriority;
  isDeleted: boolean;
  userEmail: string; // Associate task with user by email (fake auth)
}
