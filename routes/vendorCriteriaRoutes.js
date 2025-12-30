import express from "express";
import { getVendorKriteria, addOrUpdateVendorKriteria, deleteVendorKriteria } from "../controllers/vendorCriteriaController.js";

const router = express.Router();

// GET all vendor_kriteria
router.get("/", getVendorKriteria);

// POST add/update nilai vendor kriteria
router.post("/", addOrUpdateVendorKriteria);

// DELETE vendor_kriteria
router.delete("/:id", deleteVendorKriteria);

export default router;
