import { pool } from "../../db/index.js";
import type { Booking } from "./booking.interface.js";

const createBooking = async (payload: Booking) => {
  const { booking_id, user_id, match_id, seat_number, payment_status, total_cost } = payload;
  const result = await pool.query(
    `INSERT INTO Bookings (booking_id, user_id, match_id, seat_number, payment_status, total_cost)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [booking_id, user_id, match_id, seat_number, payment_status, total_cost]
  );
  return result.rows[0];
};

const getAllBookings = async () => {
  const result = await pool.query("SELECT * FROM Bookings");
  return result.rows;
};

const getBookingById = async (id: number) => {
  const result = await pool.query("SELECT * FROM Bookings WHERE booking_id = $1", [id]);
  return result.rows[0];
};

const updateBooking = async (id: number, payload: Partial<Booking>) => {
  const { user_id, match_id, seat_number, payment_status, total_cost } = payload;
  const result = await pool.query(
    `UPDATE Bookings
     SET
       user_id = COALESCE($1, user_id),
       match_id = COALESCE($2, match_id),
       seat_number = COALESCE($3, seat_number),
       payment_status = COALESCE($4, payment_status),
       total_cost = COALESCE($5, total_cost)
     WHERE booking_id = $6
     RETURNING *`,
    [user_id, match_id, seat_number, payment_status, total_cost, id]
  );
  return result.rows[0];
};

const deleteBooking = async (id: number) => {
  const result = await pool.query("DELETE FROM Bookings WHERE booking_id = $1 RETURNING *", [id]);
  return result.rows[0];
};

const getQuery3Bookings = async () => {
  const result = await pool.query(
    `SELECT booking_id, user_id, match_id, COALESCE(payment_status, 'Action Required') AS systematic_status
     FROM Bookings
     WHERE payment_status IS NULL`
  );
  return result.rows;
};

const getQuery4Bookings = async () => {
  const result = await pool.query(
    `SELECT b.booking_id, u.full_name, m.fixture, b.total_cost
     FROM Bookings b
     INNER JOIN Users u ON b.user_id = u.user_id
     INNER JOIN Matches m ON b.match_id = m.match_id`
  );
  return result.rows;
};

const getQuery5Bookings = async () => {
  const result = await pool.query(
    `SELECT u.user_id, u.full_name, b.booking_id
     FROM Users u
     LEFT JOIN Bookings b ON u.user_id = b.user_id`
  );
  return result.rows;
};

const getQuery6Bookings = async () => {
  const result = await pool.query(
    `SELECT booking_id, match_id, total_cost
     FROM Bookings
     WHERE total_cost > (SELECT AVG(total_cost) FROM Bookings)`
  );
  return result.rows;
};

export const bookingService = {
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
