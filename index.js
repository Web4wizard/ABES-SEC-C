const http = require('http');
const Myserver=http.createServer((req,res)=>{
    console.log("server1");
    if (req.url==='/'){
        res.end('this is my first server');
    }
    else if(req.url==='/about'){
        res.end('<img src="C:\\Users\\aryan\\OneDrive\\Attachments\\Desktop\\FSD 6th sem\\about.js" alt="about">');
    }   
    else{
        res.end('404 not found');
    }
});
Myserver.listen(8000,()=>{console.log('server is running')});
