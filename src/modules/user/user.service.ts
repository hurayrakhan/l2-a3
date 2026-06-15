import { pool } from "../../db/index.js";
import type { User } from "./user.interface.js";

const createUser = async (payload: User) => {
  const { user_id, full_name, email, role, phone_number } = payload;
  const result = await pool.query(
    `INSERT INTO Users (user_id, full_name, email, role, phone_number)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [user_id, full_name, email, role, phone_number]
  );
  return result.rows[0];
};

const getAllUsers = async () => {
  const result = await pool.query("SELECT * FROM Users");
  return result.rows;
};

const getUserById = async (id: number) => {
  const result = await pool.query("SELECT * FROM Users WHERE user_id = $1", [id]);
  return result.rows[0];
};

const updateUser = async (id: number, payload: Partial<User>) => {
  const { full_name, email, role, phone_number } = payload;
  const result = await pool.query(
    `UPDATE Users
     SET
       full_name = COALESCE($1, full_name),
       email = COALESCE($2, email),
       role = COALESCE($3, role),
       phone_number = COALESCE($4, phone_number)
     WHERE user_id = $5
     RETURNING *`,
    [full_name, email, role, phone_number, id]
  );
  return result.rows[0];
};

const deleteUser = async (id: number) => {
  const result = await pool.query("DELETE FROM Users WHERE user_id = $1 RETURNING *", [id]);
  return result.rows[0];
};

const getQuery2Users = async () => {
  const result = await pool.query(
    `SELECT user_id, full_name, email
     FROM Users
     WHERE full_name ILIKE 'Tanvir%' OR full_name ILIKE '%Haque%'`
  );
  return result.rows;
};

export const userService = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  getQuery2Users,
};
