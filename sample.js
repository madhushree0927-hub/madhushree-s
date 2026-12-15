console.log("hello Node JS!!");
const fs = require('fs');
fs.appendFileSync("sample.txt","\n how r u")
console.log("added");
fs.writeFileSync("sample.txt","Hello madhu!");
console.log("file is created!!");
const data = fs.readFileSync("sample.txt","utf-8");
console.log(data);