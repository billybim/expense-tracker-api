import { validasiPengeluaran } from "../utils/validasi.js";
import pool from "../db.js";

const dataPengeluaran = [];

export async function tambahPengeluaran(req,res) {
   try {
        const {ket, nominal} = req.body;
        const cek = validasiPengeluaran(ket,nominal);
        if(cek) {
            return res.status(400).json({pesan: cek});

        } 

        const tambah = await pool.query("INSERT INTO pengeluaran (ket, nominal) VALUES ($1, $2) RETURNING*", [ket.trim(), nominal]);
        return res.status(201).json({data: tambah.rows[0]});

   } catch(error) {
        console.error(error);
        res.status(500).json({pesan: "Terjadi kesalahan di server!"});
   }
}

export async function ambilTotal(req,res) {
    try {
        const hasil = await pool.query("SELECT COALESCE(SUM(nominal),0) AS total FROM pengeluaran");
        res.json({total: Number(hasil.rows[0].total)});

    } catch(error) {
        console.error(error);
        res.status(500).json({pesan: "Terjadi kesalahan di server!"});
    }
}

export async function ambilSemuaPengeluaran (req,res) {
    try {
        const hasil = await pool.query("SELECT * FROM pengeluaran ORDER BY id");
        res.json({data: hasil.rows});

    } catch(error) {
        console.error(error);
        res.status(500).json({pesan: "Terjadi kesalahan di server!"});
    }
}

export async function ambilSatuPengeluaran (req,res) {
    try {
        const idPar = Number(req.params.id);
        if (!Number.isInteger(idPar) || idPar<=0) {
            return res.status(400).json({pesan: "ID harus berupa angka bulat positif!"});
        }

        const ambil = await pool.query("SELECT * FROM pengeluaran WHERE id = $1", [idPar]);

        if (ambil.rows.length===0) {
            return res.status(404).json({pesan: "Data tidak ditemukan!"});
        } 

        res.json({data: ambil.rows[0]});

    } catch(error) {
        console.error(error);
        res.status(500).json({pesan: "Terjadi kesalahan di server!"});
    }
}

export function hapusPengeluaran (req,res) {
    const idPar = Number(req.params.id);

    const idHapus = dataPengeluaran.findIndex((x)=>x.id===idPar);

    if (idHapus===-1) {
        return res.status(404).json({pesan: "Data tidak ditemukan!"});
    }

    dataPengeluaran.splice(idHapus,1);
    res.json({pesan:"Data berhasil dihapus!", data: dataPengeluaran});
}

export function ubahPengeluaran (req,res) {
    const idPar = Number(req.params.id);
    const {ket, nominal} = req.body;

    const posisi = dataPengeluaran.findIndex((x)=> x.id===idPar);

    if (posisi === -1) {
        return res.status(404).json({pesan: "Data tidak ditemukan"});
    }

    const cekError = validasiPengeluaran(ket, nominal);

    if(cekError) {
        return res.status(400).json({pesan: cekError})
    }

    dataPengeluaran[posisi].ket = ket.trim();
    dataPengeluaran[posisi].nominal = nominal;

    res.json({pesan: "Data berhasil diubah!", data:dataPengeluaran[posisi]});
}

