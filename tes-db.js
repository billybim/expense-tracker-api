import pool from "./db.js";

const hasil = await pool.query("SELECT SUM(nominal) AS total FROM pengeluaran");
const totalPengeluaran = Number(hasil.rows[0].total);

console.log(totalPengeluaran);

await pool.end();