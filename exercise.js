import fs from "fs/promises";
import fsn from "fs";
import path from "path";
// in the base variable you sholud give the path where you want to sort. You  can put all your files in any order.
const base= "d:\\web dev course\\express";
let files= await fs.readdir(base);
console.log(files);
for (const item of files) {
    let ext =item.split(".")[item.split(".").length-1];
    if(fsn.existsSync(path.join(base,ext))){
        await fs.rename(path.join(base,item),path.join(base,ext,item));
    }
    else{
        await fs.mkdir(path.join(base, ext));
    }
}
