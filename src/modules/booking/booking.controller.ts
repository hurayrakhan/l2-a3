import type { Request, Response } from "express";
import { bookingService } from "./booking.service.js";

const createBooking = async (req: Request, res: Response) => {
  try {
    const result = await bookingService.createBooking(req.body);
    res.status(201).json({
      success: true,
      message: "Booking created successfully!",
      data: result,
    });
  } catch (error: any) {
    console.error("Error creating booking:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
      error,
    });
  }
};

const getAllBookings = async (req: Request, res: Response) => {
  try {
    const result = await bookingService.getAllBookings();
    res.status(200).json({
      success: true,
      message: "Bookings retrieved successfully!",
      data: result,
    });
  } catch (error: any) {
    console.error("Error fetching bookings:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
      error,
    });
  }
};

const getBookingById = async (req: Request, res: Response) => {
  try {
    const id = parseInt((req.params.id as string) || "0", 10);
    const result = await bookingService.getBookingById(id);
    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Booking not found!",
        data: null,
      });
    }
    res.status(200).json({
      success: true,
      message: "Booking retrieved successfully!",
      data: result,
    });
  } catch (error: any) {
    console.error("Error fetching booking by id:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
      error,
    });
  }
};

const updateBooking = async (req: Request, res: Response) => {
  try {
    const id = parseInt((req.params.id as string) || "0", 10);
    const result = await bookingService.updateBooking(id, req.body);
    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Booking not found or update failed!",
        data: null,
      });
    }
    res.status(200).json({
      success: true,
      message: "Booking updated successfully!",
      data: result,
    });
  } catch (error: any) {
    console.error("Error updating booking:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
      error,
    });
  }
};

const deleteBooking = async (req: Request, res: Response) => {
  try {
    const id = parseInt((req.params.id as string) || "0", 10);
    const result = await bookingService.deleteBooking(id);
    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Booking not found or deletion failed!",
        data: null,
      });
    }
    res.status(200).json({
      success: true,
      message: "Booking deleted successfully!",
      data: result,
    });
  } catch (error: any) {
    console.error("Error deleting booking:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
      error,
    });
  }
};

const getQuery3Bookings = async (req: Request, res: Response) => {
  try {
    const result = await bookingService.getQuery3Bookings();
    res.status(200).json({
      success: true,
      message: "Bookings matching Query 3 (NULL payment status -> Action Required) retrieved successfully!",
      data: result,
    });
  } catch (error: any) {
    console.error("Error executing query 3:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
      error,
    });
  }
};

const getQuery4Bookings = async (req: Request, res: Response) => {
  try {
    const result = await bookingService.getQuery4Bookings();
    res.status(200).json({
      success: true,
      message: "Bookings matching Query 4 (INNER JOIN names & fixtures) retrieved successfully!",
      data: result,
    });
  } catch (error: any) {
    console.error("Error executing query 4:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
      error,
    });
  }
};

const getQuery5Bookings = async (req: Request, res: Response) => {
  try {
    const result = await bookingService.getQuery5Bookings();
    res.status(200).json({
      success: true,
      message: "Bookings matching Query 5 (LEFT JOIN users & booking IDs) retrieved successfully!",
      data: result,
    });
  } catch (error: any) {
    console.error("Error executing query 5:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
      error,
    });
  }
};

const getQuery6Bookings = async (req: Request, res: Response) => {
  try {
    const result = await bookingService.getQuery6Bookings();
    res.status(200).json({
      success: true,
      message: "Bookings matching Query 6 (total cost > average) retrieved successfully!",
      data: result,
    });
  } catch (error: any) {
    console.error("Error executing query 6:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
      error,
    });
  }
};

export const bookingController = {
  createBooking,
  getAllBookings,
  getBookingById,
  updateBooking,
  deleteBooking,
  getQuery3Bookings,
  getQuery4Bookings,
  getQuery5Bookings,
  getQuery6Bookings,
};
