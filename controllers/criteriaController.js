import db from "../config/db.js";

// CRUD Kriteria
export const getCriteria = async (req, res, next) => {
  try {
    const [rows] = await db.query("SELECT * FROM criteria ORDER BY id ASC");
    res.json(rows);
  } catch (err) { next(err); }
};

export const addCriteria = async (req, res, next) => {
  try {
    const { name, type, weight } = req.body;
    const [result] = await db.query(
      "INSERT INTO criteria(name,type,weight) VALUES(?,?,?)",
      [name, type, weight]
    );
    res.json({ id: result.insertId, name, type, weight });
  } catch (err) { next(err); }
};

export const updateCriteria = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, type, weight } = req.body;
    await db.query("UPDATE criteria SET name=?, type=?, weight=? WHERE id=?", [name, type, weight, id]);
    res.json({ message: "Kriteria updated" });
  } catch (err) { next(err); }
};

export const deleteCriteria = async (req, res, next) => {
  try {
    const { id } = req.params;
    await db.query("DELETE FROM criteria WHERE id=?", [id]);
    res.json({ message: "Kriteria deleted" });
  } catch (err) { next(err); }
};

// Vendor-Kriteria
export const getVendorKriteria = async (req, res, next) => {
  try {
    const { vendorId } = req.params;
    const [rows] = await db.query(
      `SELECT vk.id_kriteria, c.name, c.type, c.weight, vk.nilai
       FROM vendor_kriteria vk
       JOIN criteria c ON vk.id_kriteria = c.id
       WHERE vk.id_vendor = ?`,
      [vendorId]
    );
    res.json(rows);
  } catch (err) { next(err); }
};

export const setVendorKriteria = async (req, res, next) => {
  try {
    const { vendorId } = req.params;
    const values = req.body; // { id_kriteria: nilai, ... }

    for (const [id_kriteria, nilai] of Object.entries(values)) {
      // Cek apakah sudah ada
      const [exist] = await db.query(
        "SELECT * FROM vendor_kriteria WHERE id_vendor=? AND id_kriteria=?",
        [vendorId, id_kriteria]
      );

      if (exist.length) {
        await db.query(
          "UPDATE vendor_kriteria SET nilai=? WHERE id_vendor=? AND id_kriteria=?",
          [nilai, vendorId, id_kriteria]
        );
      } else {
        await db.query(
          "INSERT INTO vendor_kriteria(id_vendor,id_kriteria,nilai) VALUES(?,?,?)",
          [vendorId, id_kriteria, nilai]
        );
      }
    }

    res.json({ message: "Nilai vendor berhasil disimpan" });
  } catch (err) { next(err); }
};
