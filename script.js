// const fs = require('fs');
// fs.writeFile("myfile.txt", "welcome to class", 
//     function(err){
//         if(err)
//             console.log(err);
//         else
//             console.log("done");
//     });

//     fs.appendFile("myfile.txt","next apend data",
//         function(err){
//             if(err)
//                 console.error(err);
//             else
//                 console.log("no error");
//         }
//     )

//     fs.rename("myfile.txt", "newfile.txt", function(err){
//         if(err)
//             console.error(err);
//         else
//             console.log("file renamed");
//     })

//     fs.copyFile("newfile.txt","./new/anotherfile.txt",
//         function(err){
//             if(err)
//                 console.error(err);
//             else
//                 console.log("no error");
//         }
//     )

//     fs.rm("./new2",{recursive: true},
//         function(err){
//             if(err)
//                 console.error(err);
//             else
//                 console.log("removed");
//         }
//     )

//     const http=require("http");

//     const server=http.createServer((req,res)=>{
//         if(req.url=="/"){
//             res.end("This is Home Page")
//         }
//         if(req.url=="/about"){
//         }
//         if(req.url=="/profile"){
//             res.end("This is profile page")
//         }
//     })
//     server.listen(3000);

 const express=require('express')
 const app=express()

// app.get("/",function(req,res){
//     res.send("This is my Homepage")
// })

// app.listen(3000);

app.get("/",function(req,res){
    res.send("This is my about page")
})
app.get("/profile",function(req,res){

})

app.listen(3000);

