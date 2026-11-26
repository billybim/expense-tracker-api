export function validasiPengeluaran (ket, nominal) {
    if (typeof ket!=="string" || ket.trim()==='' ) {
        return "Keterangan wajib diisi!";
    }
    if (ket.trim().length>255) {
        return "Keterangan tidak bisa melebihi 255 karakter!"
    }
        
    if (!Number.isInteger(nominal) || nominal <= 0) {
        return "Nominal harus berupa bilangan bulat positif!";
    }
    if (nominal > 2147483647) {
        return "Nominal melebihi batas!"
    }
    return null;
}

export function validasiId(id) {
    if(!Number.isInteger(id) || id <= 0 ) {
        return "ID harus berupa angka bulat positif!";
    }
    if (id > 2147483647) {
        return "ID melebihi batas!"
    }
    return null;
}