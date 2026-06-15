import { Pool } from "pg";
import config from "../config/index.js";

if (!config.connectionString) {
  throw new Error("DATABASE_URL / CONNECTION_STRING environment variable is missing!");
}

const pool = new Pool({
  connectionString: config.connectionString,
});

pool.on("connect", () => {
  console.log("PostgreSQL database pool connected successfully");
});

pool.on("error", (err: Error) => {
  console.error("Unexpected database error on idle client", err);
});

const initDB = async () => {
  try {
    // 1. Create Users Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS Users (
        user_id INT PRIMARY KEY,
        full_name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        role VARCHAR(50) CHECK (role IN ('Ticket Manager', 'Football Fan')) NOT NULL,
        phone_number VARCHAR(20)
      );
    `);

    // 2. Create Matches Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS Matches (
        match_id INT PRIMARY KEY,
        fixture VARCHAR(255) NOT NULL,
        tournament_category VARCHAR(100) NOT NULL,
        base_ticket_price DECIMAL(10, 2) CHECK (base_ticket_price >= 0) NOT NULL,
        match_status VARCHAR(50) CHECK (match_status IN ('Available', 'Selling Fast', 'Sold Out', 'Postponed')) NOT NULL
      );
    `);

    // 3. Create Bookings Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS Bookings (
        booking_id INT PRIMARY KEY,
        user_id INT REFERENCES Users(user_id) NOT NULL,
        match_id INT REFERENCES Matches(match_id) NOT NULL,
        seat_number VARCHAR(50),
        payment_status VARCHAR(50) CHECK (payment_status IN ('Pending', 'Confirmed', 'Cancelled', 'Refunded')),
        total_cost DECIMAL(10, 2) CHECK (total_cost >= 0) NOT NULL
      );
    `);

    console.log("Database tables checked/initialized successfully");

    // Optional: Seed the database if Users table is empty
    const userCheck = await pool.query("SELECT COUNT(*) FROM Users");
    if (parseInt(userCheck.rows[0].count, 10) === 0) {
      console.log("Database empty. Seeding initial data...");

      // Seed Users
      await pool.query(`
        INSERT INTO Users (user_id, full_name, email, role, phone_number) VALUES
        (1, 'Tanvir Rahman', 'tanvir@mail.com', 'Football Fan', '+8801711111111'),
        (2, 'Asif Haque', 'asif@mail.com', 'Football Fan', '+8801722222222'),
        (3, 'Sajjad Rahman', 'sajjad@mail.com', 'Ticket Manager', '+8801733333333'),
        (4, 'Jannat Ara', 'jannat@mail.com', 'Football Fan', NULL);
      `);

      // Seed Matches
      await pool.query(`
        INSERT INTO Matches (match_id, fixture, tournament_category, base_ticket_price, match_status) VALUES
        (101, 'Real Madrid vs Barcelona', 'Champions League', 150.00, 'Available'),
        (102, 'Man City vs Liverpool', 'Premier League', 120.00, 'Selling Fast'),
        (103, 'Bayern Munich vs PSG', 'Champions League', 130.00, 'Available'),
        (104, 'AC Milan vs Inter Milan', 'Serie A', 90.00, 'Sold Out'),
        (105, 'Juventus vs Roma', 'Serie A', 80.00, 'Available');
      `);

      // Seed Bookings
      await pool.query(`
        INSERT INTO Bookings (booking_id, user_id, match_id, seat_number, payment_status, total_cost) VALUES
        (501, 1, 101, 'A-12', 'Confirmed', 150.00),
        (502, 1, 102, 'B-04', 'Confirmed', 120.00),
        (503, 2, 101, 'A-13', 'Confirmed', 150.00),
        (504, 2, 101, NULL, NULL, 150.00),
        (505, 3, 102, 'C-20', 'Pending', 120.00);
      `);

      console.log("Database seeded successfully.");
    }
  } catch (error) {
    console.error("Error during database initialization/seeding:", error);
  }
};

export { pool, initDB };
