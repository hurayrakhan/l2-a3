import { Router } from "express";
import { bookingController } from "./booking.controller.js";

const router = Router();

router.post("/", bookingController.createBooking);
router.get("/", bookingController.getAllBookings);
router.get("/query3", bookingController.getQuery3Bookings);
router.get("/query4", bookingController.getQuery4Bookings);
router.get("/query5", bookingController.getQuery5Bookings);
router.get("/query6", bookingController.getQuery6Bookings);
router.get("/:id", bookingController.getBookingById);
router.patch("/:id", bookingController.updateBooking);
router.delete("/:id", bookingController.deleteBooking);

export const bookingRoute = router;
