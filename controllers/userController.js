import pool from "../config/db.js";
import bcrypt from "bcrypt";

// ✅ Get semua user
export const getUsers = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT id, nama, email, role, created_at FROM users");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Tambah user baru (oleh admin)
export const addUser = async (req, res) => {
  const { nama, email, password, role } = req.body;
  try {
    const [exist] = await pool.query("SELECT * FROM users WHERE email=?", [email]);
    if (exist.length) return res.status(400).json({ message: "Email sudah digunakan" });

    const hash = await bcrypt.hash(password, 10);
    await pool.query("INSERT INTO users (nama, email, password, role) VALUES (?, ?, ?, ?)", [nama, email, hash, role]);
    res.json({ message: "User berhasil ditambahkan" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Update user (nama, role, password optional)
export const updateUser = async (req, res) => {
  const { id } = req.params;
  const { nama, email, password, role } = req.body;
  try {
    const fields = [];
    const values = [];

    if (nama) { fields.push("nama=?"); values.push(nama); }
    if (email) { fields.push("email=?"); values.push(email); }
    if (role) { fields.push("role=?"); values.push(role); }

    if (password) {
      const hash = await bcrypt.hash(password, 10);
      fields.push("password=?");
      values.push(hash);
    }

    if (!fields.length) return res.status(400).json({ message: "Tidak ada data untuk diupdate" });

    values.push(id);
    await pool.query(`UPDATE users SET ${fields.join(", ")} WHERE id=?`, values);

    res.json({ message: "User berhasil diperbarui" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Hapus user
export const deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM users WHERE id=?", [id]);
    res.json({ message: "User berhasil dihapus" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
