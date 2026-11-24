import { validasiPengeluaran } from "../utils/validasi.js";

const dataPengeluaran = [];

export function tambahPengeluaran(req,res) {
    const {ket, nominal} = req.body;
    const cekError = validasiPengeluaran(ket, nominal);

    if(cekError) {
        return res.status(400).json({pesan: cekError})
    }

    const newCost = {
        id: Date.now(),
        nominal: nominal,
        ket: ket.trim()
    };

    dataPengeluaran.push(newCost);
    res.status(201).json({pesan: "Data diterima", data:newCost});
}

export function ambilTotal(req,res) {
    const totalPengeluaran = dataPengeluaran.reduce((total,item)=>{
        return total + item.nominal;
    },0);

    res.json({total: totalPengeluaran});
}

export function ambilSemuaPengeluaran (req,res) {
    res.json({data: dataPengeluaran});
}

export function ambilSatuPengeluaran (req,res) {
    const id = Number(req.params.id);
    const item = dataPengeluaran.find((item)=>item.id===id);

    if (!item) {
        return res.status(404).json({pesan: "Data tidak ditemukan!"});
    }
    res.json({data: item});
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