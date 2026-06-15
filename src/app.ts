import express, { type Application, type Request, type Response } from "express";
import cors from "cors";
import { initDB } from "./db/index.js";
import { userRoute } from "./modules/user/user.router.js";
import { matchRoute } from "./modules/match/match.router.js";
import { bookingRoute } from "./modules/booking/booking.router.js";
import { pool } from "./db/index.js";

const app: Application = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Initialize DB Tables and Seeding
initDB();

// Global greeting
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Football Ticket Booking System API is running successfully!",
  });
});

// Modular Routes
app.use("/api/users", userRoute);
app.use("/api/matches", matchRoute);
app.use("/api/bookings", bookingRoute);

// Unified endpoint for assignment queries
app.get("/api/queries/:queryNum", async (req: Request, res: Response) => {
  const queryNum = parseInt((req.params.queryNum as string) || "0", 10);
  try {
    let sql = "";
    let description = "";

    switch (queryNum) {
      case 1:
        sql = `
          SELECT match_id, fixture, base_ticket_price
          FROM Matches
          WHERE tournament_category = 'Champions League' AND match_status = 'Available'
        `;
        description = "Retrieve all upcoming football matches belonging to the 'Champions League' where the match status is 'Available'.";
        break;
      case 2:
        sql = `
          SELECT user_id, full_name, email
          FROM Users
          WHERE full_name ILIKE 'Tanvir%' OR full_name ILIKE '%Haque%'
        `;
        description = "Search for all users whose full names start with 'Tanvir' or contain the phrase 'Haque' (case-insensitive).";
        break;
      case 3:
        sql = `
          SELECT booking_id, user_id, match_id, COALESCE(payment_status, 'Action Required') AS systematic_status
          FROM Bookings
          WHERE payment_status IS NULL
        `;
        description = "Retrieve all booking records where the payment status is missing (NULL), replacing the empty result with 'Action Required'.";
        break;
      case 4:
        sql = `
          SELECT b.booking_id, u.full_name, m.fixture, b.total_cost
          FROM Bookings b
          INNER JOIN Users u ON b.user_id = u.user_id
          INNER JOIN Matches m ON b.match_id = m.match_id
        `;
        description = "Retrieve match booking details along with the User's full name and the scheduled Match fixture teams.";
        break;
      case 5:
        sql = `
          SELECT u.user_id, u.full_name, b.booking_id
          FROM Users u
          LEFT JOIN Bookings b ON u.user_id = b.user_id
        `;
        description = "Display a comprehensive list of all users and their booking IDs, ensuring that fans who have never bought a ticket are still listed.";
        break;
      case 6:
        sql = `
          SELECT booking_id, match_id, total_cost
          FROM Bookings
          WHERE total_cost > (SELECT AVG(total_cost) FROM Bookings)
        `;
        description = "Find all ticket bookings where the total cost is strictly higher than the average cost of all ticket bookings.";
        break;
      case 7:
        sql = `
          SELECT match_id, fixture, base_ticket_price
          FROM Matches
          ORDER BY base_ticket_price DESC
          LIMIT 2 OFFSET 1
        `;
        description = "Retrieve the top 2 most expensive matches sorted by base ticket price, skipping the absolute highest premium match.";
        break;
      default:
        return res.status(400).json({
          success: false,
          message: "Invalid query number. Please select a query from 1 to 7.",
        });
    }

    const result = await pool.query(sql);
    res.status(200).json({
      success: true,
      queryNumber: queryNum,
      description,
      sql: sql.replace(/\s+/g, " ").trim(),
      count: result.rowCount,
      data: result.rows,
    });
  } catch (error: any) {
    console.error(`Error running Query ${queryNum}:`, error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
      error,
    });
  }
});

// 404 Route handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: `API Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Global Error Handler
app.use((err: any, req: Request, res: Response, next: any) => {
  console.error("Unhandle global error:", err);
  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
    error: err,
  });
});

export default app;
