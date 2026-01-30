import { z } from "zod";

const createTaskSchema = z.object({
  body: z.object({
    title: z.string().min(1, "Title is required"),
    description: z.string().min(1, "Description is required"),
    dueDate: z.string().min(1, "Due date is required"),
    status: z.enum(["Pending", "Completed"]).optional(),
    priority: z.enum(["Low", "Medium", "High"]).optional(),
    userEmail: z.string().email("Invalid email address"),
  }),
});

const updateTaskSchema = z.object({
  body: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    dueDate: z.string().optional(),
    status: z.enum(["Pending", "Completed"]).optional(),
    priority: z.enum(["Low", "Medium", "High"]).optional(),
  }),
});

export const TaskValidation = {
  createTaskSchema,
  updateTaskSchema,
};
