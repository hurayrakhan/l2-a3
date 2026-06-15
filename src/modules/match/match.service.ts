import { pool } from "../../db/index.js";
import type { Match } from "./match.interface.js";

const createMatch = async (payload: Match) => {
  const { match_id, fixture, tournament_category, base_ticket_price, match_status } = payload;
  const result = await pool.query(
    `INSERT INTO Matches (match_id, fixture, tournament_category, base_ticket_price, match_status)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [match_id, fixture, tournament_category, base_ticket_price, match_status]
  );
  return result.rows[0];
};

const getAllMatches = async () => {
  const result = await pool.query("SELECT * FROM Matches");
  return result.rows;
};

const getMatchById = async (id: number) => {
  const result = await pool.query("SELECT * FROM Matches WHERE match_id = $1", [id]);
  return result.rows[0];
};

const updateMatch = async (id: number, payload: Partial<Match>) => {
  const { fixture, tournament_category, base_ticket_price, match_status } = payload;
  const result = await pool.query(
    `UPDATE Matches
     SET
       fixture = COALESCE($1, fixture),
       tournament_category = COALESCE($2, tournament_category),
       base_ticket_price = COALESCE($3, base_ticket_price),
       match_status = COALESCE($4, match_status)
     WHERE match_id = $5
     RETURNING *`,
    [fixture, tournament_category, base_ticket_price, match_status, id]
  );
  return result.rows[0];
};

const deleteMatch = async (id: number) => {
  const result = await pool.query("DELETE FROM Matches WHERE match_id = $1 RETURNING *", [id]);
  return result.rows[0];
};

const getQuery1Matches = async () => {
  const result = await pool.query(
    `SELECT match_id, fixture, base_ticket_price
     FROM Matches
     WHERE tournament_category = 'Champions League' AND match_status = 'Available'`
  );
  return result.rows;
};

const getQuery7Matches = async () => {
  const result = await pool.query(
    `SELECT match_id, fixture, base_ticket_price
     FROM Matches
     ORDER BY base_ticket_price DESC
     LIMIT 2 OFFSET 1`
  );
  return result.rows;
};

export const matchService = {
  createMatch,
  getAllMatches,
  getMatchById,
  updateMatch,
  deleteMatch,
  getQuery1Matches,
  getQuery7Matches,
};
