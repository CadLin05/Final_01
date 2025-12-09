import pool from "./connection.js";

export const getUserByUsername = async (username) => {
    if (!username) return null;
    const [rows] = await pool.execute(`SELECT * FROM users WHERE username = ?`,[username]);
    return rows[0] || null;
};

