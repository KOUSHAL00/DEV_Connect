const express = require('express');
const app = express();
const port = 3000;
//request handler: handling the incoming request and sending the response
//passing the control to the next middleware function


app.use('/home/2', (req, res) => {
    res.send("welcome to home page 2");
});

app.use('/home', (req, res) => {
    res.send("welcome to home page");
});



// Route for about
app.use('/about', (req, res) => {
    res.send("welcome to about page");
});

app.use('/', (req, res) => {
    res.send("welcome to my website");
});

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});


//practice2:


const {adminauth,userauth}=require('./middlewares/Auth.js');

app.use('/admin', adminauth);
app.use('/user', userauth);

app.get('/admin/getdata', (req, res) => {
  res.send('Hello, admin!!,get data');
});

app.get('/admin/deletedata', (req, res) => {
  res.send('Hello, admin!!,data deleted');
}
);

app.get('/user', (req, res,next) => {
    console.log(req.query);
     next();
}
,
(req, res) => {
    res.send('Hello, Express!2222');
  });

app.get('/user/:userId', (req, res) => {
    console.log(req.params);
    console.log(req.query);

  res.send('Hello, Express!');

});


app.post('/user', (req, res) => {
  res.send('Hell0');
});
app.delete('/user', (req, res) => {
  res.send('Express!');
});