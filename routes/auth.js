import express from "express";
import { registrasi } from "../controllers/auth.js";

const router = express.Router();

router.post("/register", registrasi);

export default router;