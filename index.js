const express=require("express");
const app=express();
const PORT=3000;
 app.use((req,res,next)=>{
  console.log("Middleware : Adding user to request");
  req.user='Guest';
  next();
 });
 app.get('/',(req,res)=>{
    const user=req.user;
   res.send(`<h1>Welcome, ${user}!</h1><p>The 'req.user' property was successfully added by the middleware.</p>`);
});
app.get('/welcome',(req,res)=>{
 const user=req.user;
 res.send(`<h1>Welcome,${user}!</h1>`)
})
app.get('/profile',(req,res)=>{
    const user=req.user;
    res.send(`<h2>This is the profile page for ${user}.</h2>`);
})


app.listen(PORT,()=>{
    console.log("Server is started at:",PORT);
})