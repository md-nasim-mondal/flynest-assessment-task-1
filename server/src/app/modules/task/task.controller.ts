import { NextFunction, Request, Response } from "express";
import httpStatus from "http-status-codes";
import { Task } from "./task.model";

const createTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await Task.create(req.body);
    res.status(httpStatus.CREATED).json({
      success: true,
      message: "Task created successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getAllTasks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email } = req.query;
    if (!email) {
      res.status(httpStatus.BAD_REQUEST).json({
        success: false,
        message: "Email query parameter is required",
      });
      return;
    }
    const result = await Task.find({ userEmail: email }).sort({
      createdAt: -1,
    });
    res.status(httpStatus.OK).json({
      success: true,
      message: "Tasks retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getSingleTask = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const result = await Task.findById(id);
    res.status(httpStatus.OK).json({
      success: true,
      message: "Task retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const updateTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const result = await Task.findByIdAndUpdate(id, req.body, { new: true });
    res.status(httpStatus.OK).json({
      success: true,
      message: "Task updated successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const result = await Task.findByIdAndUpdate(
      id,
      { isDeleted: true },
      { new: true },
    );
    res.status(httpStatus.OK).json({
      success: true,
      message: "Task deleted successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const TaskController = {
  createTask,
  getAllTasks,
  getSingleTask,
  updateTask,
  deleteTask,
};
