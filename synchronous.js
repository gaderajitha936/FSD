import fs from 'fs';
const data = "this is a sample text file created using synchronous file operations in node.js.";
fs.writeFileSync('Sample.txt',data,'utf8');
console.log("File created successfully using synchronous file operations:");
const readData=fs.readFileSync('Sample.txt','utf8');
console.log('file read successfully using synchronous file operations.');
console.log(readData);
const appendData="\nFile data appended successfully."
fs.appendFileSync('Sample.txt',appendData,'utf8');
console.log('file data appended successfully.');