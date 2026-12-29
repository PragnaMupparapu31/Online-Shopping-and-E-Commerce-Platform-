const http=require('node:http'),fs=require('node:fs'),{Readable}=require('node:stream');
const students=[{id:1,name:'Asha'},{id:2,name:'Ravi'}];
http.createServer((req,res)=>{if(req.url==='/students'){res.writeHead(200,{'Content-Type':'application/json'});Readable.from([Buffer.from(JSON.stringify(students))]).pipe(res)}else if(req.url==='/readme'){fs.createReadStream(__filename).pipe(res)}else{res.writeHead(404);res.end('Not found')}}).listen(3001,()=>console.log('Student JSON at http://localhost:3001/students'));
