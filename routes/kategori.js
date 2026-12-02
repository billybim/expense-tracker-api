import express from "express";
import { ambilSemuaKategori, hapusKategori, tambahKategori } from "../controllers/kategori.js";
import { wajibLogin } from "../middleware/auth.js";


const router = express.Router();

router.use(wajibLogin);

router.post("/", tambahKategori);
router.get("/", ambilSemuaKategori);
router.delete("/:id", hapusKategori);

export default router;