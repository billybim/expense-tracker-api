import "dotenv/config";
import express from "express";
import cors from "cors";
import pengeluaranRouter from "./routes/pengeluaran.js";
import authRouter from "./routes/auth.js";
import kategoriRouter from "./routes/kategori.js";


const app = express();
const port = process.env.PORT || 5000;

app.use(cors({origin: process.env.FRONTEND_URL || "http://localhost:5173"}));
app.use(express.json());

app.get("/", (req,res)=> {
    res.json({pesan: "Hallo World!!!"});
});

app.get("/halo/:nama", (req,res)=> {
    res.json({pesan: `Haloo, ${req.params.nama}`});
});

app.use("/pengeluaran", pengeluaranRouter);
app.use("/auth", authRouter);
app.use("/kategori", kategoriRouter);

app.listen(port, ()=> {
    console.log(`Server berjalan di port ${port}`);
});

