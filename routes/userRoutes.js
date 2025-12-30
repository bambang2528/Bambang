import express from "express";
import { getUsers, addUser, updateUser, deleteUser } from "../controllers/userController.js";

const router = express.Router();

router.get("/", getUsers);       // GET semua user
router.post("/", addUser);       // Tambah user
router.put("/:id", updateUser);  // Update user
router.delete("/:id", deleteUser); // Hapus user

export default router;
