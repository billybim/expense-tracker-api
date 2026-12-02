import { validasiPengeluaran,validasiId } from "../utils/validasi.js";
import pool from "../db.js";


export async function tambahPengeluaran(req,res) {
   try {
        const {ket, nominal} = req.body;
        const cek = validasiPengeluaran(ket,nominal);
        if(cek) {
            return res.status(400).json({pesan: cek});

        } 

        const tambah = await pool.query("INSERT INTO pengeluaran (ket, nominal, user_id) VALUES ($1, $2, $3) RETURNING *", [ket.trim(), nominal, req.user.id]);
        return res.status(201).json({data: tambah.rows[0]});

   } catch(error) {
        console.error(error);
        res.status(500).json({pesan: "Terjadi kesalahan di server!"});
   }
}

export async function ambilTotal(req,res) {
    try {
        const hasil = await pool.query("SELECT COALESCE(SUM(nominal),0) AS total FROM pengeluaran WHERE user_id = $1", [req.user.id]);
        res.json({total: Number(hasil.rows[0].total)});

    } catch(error) {
        console.error(error);
        res.status(500).json({pesan: "Terjadi kesalahan di server!"});
    }
}

export async function ambilSemuaPengeluaran (req,res) {
    try {
        const hasil = await pool.query("SELECT * FROM pengeluaran WHERE user_id = $1 ORDER BY id", [req.user.id]);
        res.json({data: hasil.rows});

    } catch(error) {
        console.error(error);
        res.status(500).json({pesan: "Terjadi kesalahan di server!"});
    }
}

export async function ambilSatuPengeluaran (req,res) {
    try {
        const idPar = Number(req.params.id);
        const cekID = validasiId(idPar);
        if(cekID) {
            return res.status(400).json({pesan: cekID});
        }

        const ambil = await pool.query("SELECT * FROM pengeluaran WHERE id = $1 AND user_id = $2", [idPar, req.user.id]);

        if (ambil.rows.length===0) {
            return res.status(404).json({pesan: "Data tidak ditemukan!"});
        } 

        res.json({data: ambil.rows[0]});

    } catch(error) {
        console.error(error);
        res.status(500).json({pesan: "Terjadi kesalahan di server!"});
    }
}

export async function hapusPengeluaran (req,res) {
    try {
        const idPar = Number(req.params.id);
        const cekID = validasiId(idPar);
        if(cekID) {
            return res.status(400).json({pesan: cekID});
        }

        const hapus = await pool.query("DELETE FROM pengeluaran WHERE id = $1 AND user_id = $2 RETURNING *", [idPar, req.user.id]);

        if(hapus.rows.length===0) {
            return res.status(404).json({pesan: "Data tidak ditemukan!"});
        }
        res.status(200).json({pesan: "Data berhasil dihapus!", data: hapus.rows[0]});

    } catch (error) {
        console.error(error);
        res.status(500).json({pesan: "Terjadi kesalahan di server!"});
    }
}

export async function ubahPengeluaran (req,res) {
    try {
        const idPar = Number(req.params.id);
        const cekID = validasiId(idPar);
        if(cekID) {
            return res.status(400).json({pesan: cekID});
        }
        
        const {ket, nominal} = req.body;
        const cek = validasiPengeluaran(ket,nominal);
        if(cek) {
            return res.status(400).json({pesan: cek});
        } 
    
        const ubah = await pool.query("UPDATE pengeluaran SET ket=$1, nominal=$2 WHERE id=$3 AND user_id=$4 RETURNING *", [ket.trim(),nominal,idPar,req.user.id]);

        if(ubah.rows.length===0) {
            return res.status(404).json({pesan: "Data tidak ditemukan!"});
        }
        res.status(200).json({pesan: "Data berhasil diubah", data: ubah.rows[0]});

    } catch (error) {
        console.error(error);
        res.status(500).json({pesan: "Terjadi kesalahan di server!"});
    }
}

