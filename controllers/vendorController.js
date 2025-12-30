import db from "../config/db.js";

// Get semua vendor
export const getVendors = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM vendor");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal mengambil data vendor" });
  }
};

// Tambah vendor baru
export const addVendor = async (req, res) => {
  try {
    const { name, kontak, alamat } = req.body;
    const [result] = await db.query("INSERT INTO vendor (name, kontak, alamat) VALUES (?, ?, ?)", [name, kontak, alamat]);
    res.json({ id: result.insertId, name, kontak, alamat });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal menambahkan vendor" });
  }
};

// Update vendor
export const updateVendor = async (req, res) => {
  try {
    const { id } = req.params;
    const fields = req.body;
    const sets = Object.keys(fields).map(k => `${k}=?`).join(",");
    const values = Object.values(fields);
    values.push(id);

    await db.query(`UPDATE vendor SET ${sets} WHERE id=?`, values);
    res.json({ message: "Vendor berhasil diperbarui" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal memperbarui vendor" });
  }
};

// Delete vendor
export const deleteVendor = async (req, res) => {
  try {
    const { id } = req.params;
    await db.query("DELETE FROM vendor WHERE id=?", [id]);
    res.json({ message: "Vendor berhasil dihapus" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal menghapus vendor" });
  }
};
