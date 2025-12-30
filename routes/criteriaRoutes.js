import express from "express";
import {
  getCriteria,
  addCriteria,
  updateCriteria,
  deleteCriteria,
  getVendorKriteria,
  setVendorKriteria
} from "../controllers/criteriaController.js";

const router = express.Router();

// CRUD Kriteria
router.get("/", getCriteria);
router.post("/", addCriteria);
router.put("/:id", updateCriteria);
router.delete("/:id", deleteCriteria);

// Vendor-Kriteria
router.get("/vendor/:vendorId", getVendorKriteria); // Ambil semua nilai vendor
router.post("/vendor/:vendorId", setVendorKriteria); // Simpan/update nilai vendor

export default router;
