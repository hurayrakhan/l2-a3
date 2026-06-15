import type { Request, Response } from "express";
import { userService } from "./user.service.js";

const createUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.createUser(req.body);
    res.status(201).json({
      success: true,
      message: "User created successfully!",
      data: result,
    });
  } catch (error: any) {
    console.error("Error creating user:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
      error,
    });
  }
};

const getAllUsers = async (req: Request, res: Response) => {
  try {
    const result = await userService.getAllUsers();
    res.status(200).json({
      success: true,
      message: "Users retrieved successfully!",
      data: result,
    });
  } catch (error: any) {
    console.error("Error fetching users:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
      error,
    });
  }
};

const getUserById = async (req: Request, res: Response) => {
  try {
    const id = parseInt((req.params.id as string) || "0", 10);
    const result = await userService.getUserById(id);
    if (!result) {
      return res.status(404).json({
        success: false,
        message: "User not found!",
        data: null,
      });
    }
    res.status(200).json({
      success: true,
      message: "User retrieved successfully!",
      data: result,
    });
  } catch (error: any) {
    console.error("Error fetching user by id:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
      error,
    });
  }
};

const updateUser = async (req: Request, res: Response) => {
  try {
    const id = parseInt((req.params.id as string) || "0", 10);
    const result = await userService.updateUser(id, req.body);
    if (!result) {
      return res.status(404).json({
        success: false,
        message: "User not found or update failed!",
        data: null,
      });
    }
    res.status(200).json({
      success: true,
      message: "User updated successfully!",
      data: result,
    });
  } catch (error: any) {
    console.error("Error updating user:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
      error,
    });
  }
};

const deleteUser = async (req: Request, res: Response) => {
  try {
    const id = parseInt((req.params.id as string) || "0", 10);
    const result = await userService.deleteUser(id);
    if (!result) {
      return res.status(404).json({
        success: false,
        message: "User not found or deletion failed!",
        data: null,
      });
    }
    res.status(200).json({
      success: true,
      message: "User deleted successfully!",
      data: result,
    });
  } catch (error: any) {
    console.error("Error deleting user:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
      error,
    });
  }
};

const getQuery2Users = async (req: Request, res: Response) => {
  try {
    const result = await userService.getQuery2Users();
    res.status(200).json({
      success: true,
      message: "Users matching Query 2 retrieved successfully!",
      data: result,
    });
  } catch (error: any) {
    console.error("Error executing query 2:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
      error,
    });
  }
};

export const userController = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  getQuery2Users,
};
