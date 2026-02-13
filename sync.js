// const fs=require('fs');
// // fs.writeFileSyc('read.txt','this is my first file',(err)=>{
// //     console.log('file is created');
// // });
// const data=fs.readFileSync('read.txt','utf-8');
// console.log(data);



//Async

// const fs=require('fs');
// const { resourceLimits } = require('worker_threads');
// //fs.writeFile("./.a.txt", "abes college is", () => {});  //i interview we have to tell this
// fs.readFile("./.a.txt", "utf-8", (err,result)=>{
//     if(err){                                         
//         console.log(err);
//     }
//      else{
//         console.log(result);
//      }
//     })




const fs=require('fs');
//fs.readeFile("./.a.txt", "abes college is", () => {});  //in interview we have to tell this
fs.writeFile("./b.txt", "cse 6th sem", (err)=>{
    if(err){                                         
        console.log(err);
    }
        else{
        console.log("file is created"); 
        }
    })