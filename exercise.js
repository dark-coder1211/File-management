import fs from "fs/promises";
let files= await fs.readdir( "d:\\web dev course\\express");
console.log(files);
