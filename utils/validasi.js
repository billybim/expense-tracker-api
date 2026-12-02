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

export function validasiRegis(email, pass) {
    if (typeof email!=="string" || email.trim()==="") {
        return "Email wajib diisi!";
    }
    if (!email.includes("@")) {
        return "Format email tidak sesuai!";
    }
    if (email.trim().length>255) {
        return "Email melebihi batas!";
    }
    if (typeof pass!=="string" || pass.trim()==="") {
        return "Password wajib diisi!";
    }
    if (pass.length<8) {
        return "Password minimal mempunyai 8 karakter!";
    }
    if (pass.length > 72) {
        return "Password maksimal 72 karakter"
    }
    return null;
}

export function validasiLogin(email,pass) {
    if (typeof email!=="string" || email.trim()==="") {
        return "Email wajib diisi!";
    }
     if (typeof pass!=="string" || pass.trim()==="") {
        return "Password wajib diisi!";
     }
     return null;
}

export function validasiHeader(header) {
    if (typeof header!=="string" || header.trim()==="" || !header.startsWith("Bearer ")) {
        return "Token tidak ada!";
    }
    return null;
}

export function validasiKategori(nama) {
    if (typeof nama!=="string" || nama.trim()==="") {
        return "Kategori wajib diisi!";
    } 
    if (nama.trim().length>100) {
        return "Kategori maksimal 100 karakter!";
    }
    return null;
}