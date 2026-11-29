import pool from "../db.js";
import { validasiLogin, validasiRegis } from "../utils/validasi.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import "dotenv/config";


export async function registrasi(req,res) {
    try {
        const {email, password} = req.body;

        const cek = validasiRegis(email,password);
        if(cek) {
            return res.status(400).json({pesan: cek});
        }

        const emailBersih = email.trim().toLowerCase();
        const cekEmail = await pool.query("SELECT email FROM users WHERE email = $1", [emailBersih]);
        if (cekEmail.rows.length > 0) {
            return res.status(409).json({pesan: "Email sudah terdaftar!"});
        }

        const hashPassword = await bcrypt.hash(password,10);
        const regis = await pool.query("INSERT INTO users (email,password_hash) VALUES ($1,$2) RETURNING id, email", [emailBersih, hashPassword]);

        res.status(201).json({pesan: "Berhasil registrasi!", data: regis.rows[0]});

    } catch(error) {
        if (error.code==="23505") {
            return res.status(409).json({pesan: "Email telah terdaftar!"});
        }
        console.error(error);
        res.status(500).json({pesan: "Terjadi kesalahan di server!"});
    }
}

export async function login(req,res) {
    try {
        const {email, password} = req.body;
        const cek = validasiLogin(email, password);
        if(cek) {
            return res.status(400).json({pesan: cek});
        }
        const emailBersih = email.trim().toLowerCase();

        const cariUser = await pool.query("SELECT id,email,password_hash FROM users WHERE email = $1", [emailBersih]);

        if (cariUser.rows.length===0) {
            return res.status(401).json({pesan: "Email atau Password salah!"});
        }

        const user = cariUser.rows[0];
        const isMatch = await bcrypt.compare(password, user.password_hash);

        if (!isMatch) {
            return res.status(401).json({pesan: "Email atau Password salah!"})
        }

        if (!process.env.JWT_SECRET) {
            throw new Error("JWT secret belum diisi di .env!");
        }

        const token = jwt.sign(
            {id: user.id},
            process.env.JWT_SECRET,
            {expiresIn: "1d"}
        );

        res.json({token});

    } catch(error) {
        console.error(error);
        res.status(500).json({pesan: "Terjadi kesalahan di server!"});
    }
}
