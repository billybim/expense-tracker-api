import jwt from "jsonwebtoken";
import { validasiHeader } from "../utils/validasi.js";
import "dotenv/config";

export function wajibLogin(req,res,next) {
    const header = req.headers.authorization;
    const cek = validasiHeader(header);
    if(cek) {
        return res.status(401).json({pesan: cek});
    }
    const token = header.split(" ")[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();

    } catch(error) {
        return res.status(401).json({pesan: "Token tidak valid atau sudah kadaluarsa!"});
    }
}