import db from "../config/db.js";

// Ambil semua user
export const getUsers = async () => {
  const [rows] = await db.query("SELECT * FROM users");
  return rows;
};

// Ambil user berdasarkan ID
export const getUserById = async (id) => {
  const [rows] = await db.query("SELECT * FROM users WHERE id = ?", [id]);
  return rows[0];
};

// Tambah user baru
export const createUser = async (user) => {
  const { nama, email, username, password } = user;
  const [result] = await db.query(
    "INSERT INTO users (nama, email, username, password) VALUES (?, ?, ?, ?)",
    [nama, email, username, password]
  );
  return { id: result.insertId, ...user };
};

// Update user
export const updateUser = async (id, data) => {
  const { nama, email, username } = data;
  const [result] = await db.query(
    "UPDATE users SET nama=?, email=?, username=? WHERE id=?",
    [nama, email, username, id]
  );
  return result.affectedRows > 0;
};

// Hapus user
export const deleteUser = async (id) => {
  const [result] = await db.query("DELETE FROM users WHERE id = ?", [id]);
  return result.affectedRows > 0;
};
