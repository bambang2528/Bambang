import db from "../config/db.js";

// GET all vendor_kriteria
export const getVendorKriteria = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT vk.id, vk.id_vendor, v.name as vendor_name, 
             vk.id_kriteria, c.name as kriteria_name, vk.nilai
      FROM vendor_kriteria vk
      JOIN vendor v ON vk.id_vendor = v.id
      JOIN criteria c ON vk.id_kriteria = c.id
      ORDER BY vk.id_vendor, vk.id_kriteria
    `);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal mengambil data vendor_kriteria" });
  }
};

// POST add/update vendor_kriteria
export const addOrUpdateVendorKriteria = async (req, res) => {
  try {
    const { id_vendor, id_kriteria, nilai } = req.body;

    // Insert atau update jika sudah ada
    await db.query(`
      INSERT INTO vendor_kriteria (id_vendor, id_kriteria, nilai)
      VALUES (?, ?, ?)
      ON DUPLICATE KEY UPDATE nilai=VALUES(nilai)
    `, [id_vendor, id_kriteria, nilai]);

    res.json({ message: "Nilai vendor_kriteria berhasil disimpan" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal menyimpan nilai vendor_kriteria" });
  }
};

// DELETE vendor_kriteria
export const deleteVendorKriteria = async (req, res) => {
  try {
    const { id } = req.params;
    await db.query("DELETE FROM vendor_kriteria WHERE id=?", [id]);
    res.json({ message: "Data vendor_kriteria berhasil dihapus" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal menghapus data vendor_kriteria" });
  }
};
