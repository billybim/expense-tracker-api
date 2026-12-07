import pool from "../db.js";
import { validasiId, validasiKategori } from "../utils/validasi.js";


export async function tambahKategori(req,res) {
    try {
        const nama = req.body.nama;
        const cek = validasiKategori(nama);
        if(cek) {
            return res.status(400).json({pesan: cek});
        }
        const tambah = await pool.query("INSERT INTO kategori (nama, user_id) VALUES ($1, $2) RETURNING *", [nama.trim(),req.user.id]);

        res.status(201).json({pesan: "Kategori berhasil dibuat!", data: tambah.rows[0]});

    } catch(error) {
        if (error.code==="23505") {
            return res.status(409).json({pesan: "Kategori yang dimasukan sudah ada!"});
        }

        console.error(error);
        res.status(500).json({pesan: "Terjadi kesalahan di server!"});
    }
}

export async function ambilSemuaKategori(req,res) {
    try {
        const hasil = await pool.query("SELECT * FROM kategori WHERE user_id = $1 ORDER BY id", [req.user.id]);
        res.json({data: hasil.rows});

    } catch(error) {
        console.error(error);
        res.status(500).json({pesan: "Terjadi kesalahan di server!"});
    }
}

export async function hapusKategori(req,res) {
    try {
        const idPar = Number(req.params.id);
        const cekID = validasiId(idPar);
        if (cekID) {
            return res.status(400).json({pesan: cekID});
        }

        const hapus = await pool.query("DELETE FROM kategori WHERE id = $1 AND user_id = $2 RETURNING *", [idPar, req.user.id]);

    if (hapus.rows.length === 0) {
        return res.status(404).json({pesan: "Data tidak ditemukan!"});
    }
    res.status(200).json({pesan: "Data berhasil dihapus!", data: hapus.rows[0]});

    } catch(error) {
        console.error(error);
        res.status(500).json({pesan: "Terjadi kesalahan di server!"});
    }
}

export async function cekKategori(kategori_id, userId) {
    const kepemilikan = await pool.query("SELECT id FROM kategori WHERE id = $1 AND user_id = $2", [kategori_id, userId]);

    if (kepemilikan.rows.length === 0) {
        return "Data tidak ditemukan!";
    }
    return null;
    
}