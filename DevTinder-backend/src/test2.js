//code1:

app.use("/user",(req,res)=>{
    console.log("Middleware 1");
   },(req,res)=>{
     res.send("Hello");
   });
   
   //output: request runs infinite times


   //code2:
    app.use("/user",(req,res,next)=>{
     console.log("Middleware 1");
     next();
    },(req,res)=>{
      res.send("Hello");
    });
    //it will take the next middleware function as the second argument and it will run the next middleware function

    //code3:
    app.use("/user",(req,res,next)=>{
        console.log("Middleware 1");
        next();
       },(req,res)=>{
         console.log("Middleware 2");
      
       });
       //output: infinite request runs

       //code4:
       app.use("/user",(req,res,next)=>{
        console.log("Middleware 1");
        next();
       },(req,res)=>{
         console.log("Middleware 2");
      
       },(req,res)=>{
         console.log("Middleware 3"); 
         res.send("Hello");
       });

        //output: infinite request runs


        //code5:
        app.use("/user",(req,res,next)=>{
            console.log("Middleware 1");
            next();
           },(req,res,next)=>{
             console.log("Middleware 2");
             next();
          
           },(req,res)=>{
             console.log("Middleware 3"); 
             res.send("Hello");
           });

           //output:hello

              //code6:
              app.use("/user",[
                (req,res,next)=>{
                console.log("Middleware 1");
                next();
               },(req,res,next)=>{
                 console.log("Middleware 2");
                 next();
              
               }
            ],
            (req,res)=>{
                 console.log("Middleware 3"); 
                 res.send("Hello");
               });

                //output:hello
                //No change when [] is used
              
                //app.use('/user',r1,[r2,r3],r4) is same as app.use('/user',r1,r2,r3,r4);

                //it is same applicable for app.get,app.post,app.put,app.delete

         



