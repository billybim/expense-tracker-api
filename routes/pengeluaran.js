import express from "express";
import { tambahPengeluaran, ambilTotal, ambilSemuaPengeluaran, ambilSatuPengeluaran, hapusPengeluaran, ubahPengeluaran } from "../controllers/pengeluaran.js";

const router = express.Router();


router.post("/", tambahPengeluaran);
router.get("/total", ambilTotal);
router.get("/", ambilSemuaPengeluaran);
router.get("/:id", ambilSatuPengeluaran);
router.delete("/:id", hapusPengeluaran);
router.put("/:id", ubahPengeluaran);


export default router;