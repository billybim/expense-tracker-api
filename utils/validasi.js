export function validasiPengeluaran (ket, nominal) {
    if (typeof ket!=="string" || ket.trim()==='' ) {
        return "Keterangan wajib diisi!";
    }
        
    if (typeof nominal!=="number" || nominal <= 0) {
        return "Data yg diinput tidak sesuai!";
    }
    return null;
}