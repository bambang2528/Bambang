import db from "../config/db.js";

export const hitungSAW = async (req, res) => {
  try {
    // Ambil kriteria & vendor
    const [kriteria] = await db.query("SELECT * FROM criteria");
    const [vendor] = await db.query("SELECT * FROM vendor");

    // Ambil nilai vendor per kriteria
    const [penilaian] = await db.query("SELECT id_vendor, id_kriteria, nilai FROM vendor_kriteria");

    // Matriks awal
    const matriks = {};
    vendor.forEach(v => (matriks[v.id] = {}));
    penilaian.forEach(p => (matriks[p.id_vendor][p.id_kriteria] = p.nilai));

    // Normalisasi
    const normalisasi = {};
    for (let k of kriteria) {
      const nilaiKriteria = penilaian.filter(p => p.id_kriteria === k.id).map(p => p.nilai);
      const max = Math.max(...nilaiKriteria);
      const min = Math.min(...nilaiKriteria);

      vendor.forEach(v => {
        const nilai = matriks[v.id][k.id];
        if (!normalisasi[v.id]) normalisasi[v.id] = {};
        normalisasi[v.id][k.id] = k.type === "benefit" ? nilai / max : min / nilai;
      });
    }

    // Hitung skor akhir
const hasil = vendor.map(v => {
  let total = 0;
  kriteria.forEach(k => {
    total += normalisasi[v.id][k.id] * k.weight;
  });
  return { name: v.name, score: total }; // pastikan key "score"
});

    hasil.sort((a, b) => b.score - a.score);

    // Kirim hasil + kriteria agar frontend pie chart bisa jalan
    res.json({
      success: true,
      hasil,
      criteria: kriteria.map(k => ({ name: k.name, weight: k.weight }))
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Gagal menghitung SAW" });
  }
};
