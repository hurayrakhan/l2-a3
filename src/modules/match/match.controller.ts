import type { Request, Response } from "express";
import { matchService } from "./match.service.js";

const createMatch = async (req: Request, res: Response) => {
  try {
    const result = await matchService.createMatch(req.body);
    res.status(201).json({
      success: true,
      message: "Match created successfully!",
      data: result,
    });
  } catch (error: any) {
    console.error("Error creating match:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
      error,
    });
  }
};

const getAllMatches = async (req: Request, res: Response) => {
  try {
    const result = await matchService.getAllMatches();
    res.status(200).json({
      success: true,
      message: "Matches retrieved successfully!",
      data: result,
    });
  } catch (error: any) {
    console.error("Error fetching matches:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
      error,
    });
  }
};

const getMatchById = async (req: Request, res: Response) => {
  try {
    const id = parseInt((req.params.id as string) || "0", 10);
    const result = await matchService.getMatchById(id);
    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Match not found!",
        data: null,
      });
    }
    res.status(200).json({
      success: true,
      message: "Match retrieved successfully!",
      data: result,
    });
  } catch (error: any) {
    console.error("Error fetching match by id:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
      error,
    });
  }
};

const updateMatch = async (req: Request, res: Response) => {
  try {
    const id = parseInt((req.params.id as string) || "0", 10);
    const result = await matchService.updateMatch(id, req.body);
    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Match not found or update failed!",
        data: null,
      });
    }
    res.status(200).json({
      success: true,
      message: "Match updated successfully!",
      data: result,
    });
  } catch (error: any) {
    console.error("Error updating match:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
      error,
    });
  }
};

const deleteMatch = async (req: Request, res: Response) => {
  try {
    const id = parseInt((req.params.id as string) || "0", 10);
    const result = await matchService.deleteMatch(id);
    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Match not found or deletion failed!",
        data: null,
      });
    }
    res.status(200).json({
      success: true,
      message: "Match deleted successfully!",
      data: result,
    });
  } catch (error: any) {
    console.error("Error deleting match:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
      error,
    });
  }
};

const getQuery1Matches = async (req: Request, res: Response) => {
  try {
    const result = await matchService.getQuery1Matches();
    res.status(200).json({
      success: true,
      message: "Matches matching Query 1 (Champions League & Available) retrieved successfully!",
      data: result,
    });
  } catch (error: any) {
    console.error("Error executing query 1:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
      error,
    });
  }
};

const getQuery7Matches = async (req: Request, res: Response) => {
  try {
    const result = await matchService.getQuery7Matches();
    res.status(200).json({
      success: true,
      message: "Matches matching Query 7 (skip highest, top 2) retrieved successfully!",
      data: result,
    });
  } catch (error: any) {
    console.error("Error executing query 7:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
      error,
    });
  }
};

export const matchController = {
  createMatch,
  getAllMatches,
  getMatchById,
  updateMatch,
  deleteMatch,
  getQuery1Matches,
  getQuery7Matches,
};
