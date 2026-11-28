import pool from "../db.js";
import { validasiRegis } from "../utils/validasi.js";
import bcrypt from "bcrypt";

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

