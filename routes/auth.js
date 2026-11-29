import express from "express";
import { login, registrasi } from "../controllers/auth.js";

const router = express.Router();

router.post("/register", registrasi);
router.post("/login", login);

export default router;