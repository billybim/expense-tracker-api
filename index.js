import express from "express";
import pengeluaranRouter from "./routes/pengeluaran.js";
import authRouter from "./routes/auth.js";

const app = express();
const port = 5000;


app.use(express.json());

app.get("/", (req,res)=> {
    res.json({pesan: "Hallo World!!!"});
});

app.get("/halo/:nama", (req,res)=> {
    res.json({pesan: `Haloo, ${req.params.nama}`});
});

app.use("/pengeluaran", pengeluaranRouter);
app.use("/auth", authRouter);

app.listen(port, ()=> {
    console.log(`Server berjalan di port ${port}`);
});

//keterangan error : Cannot read properties