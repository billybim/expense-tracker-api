const genap = [2,4,6,8];

const indexTiga = genap.findIndex((x)=> x>4);
//console.log(indexTiga);

const physicist = ["Issac Newton", "Albert Einstein", "Maxwell", "Bohr"];

const delItem = physicist.splice(0,2);
//console.log(delItem);
//console.log(physicist);

const angka = "asd";
const kalimat = 7;

if (typeof angka!=="number") {
    console.log("harusnya angka")
} else if (typeof kalimat!=="string") {
    console.log("harusnya string")
} else {
    console.log("sudah oke")
} 