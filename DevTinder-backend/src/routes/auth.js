const express = require("express");
const authRouter = express.Router();
const User = require("../models/user");
const bcrypt = require("bcrypt");
const  {validateSingupdata}  = require("../utils/validate");



//signup user
authRouter.post("/signup", async (req, res) => {
  try {
    //validation of data
    validateSingupdata(req);

    const { firstName, lastName, email, password, age, gender, skills,about } =
      req.body;

    //ecnrypt data
    const passwordHash = await bcrypt.hash(password, 10);

    //creating  new instance of user model
    const newUser = new User({
      firstName,
      lastName,
      email,
      password: passwordHash,
      age,
      gender,
      skills,
      about
    });

   const savedUser= await newUser.save();

   //create a jwt token
  
   const token = await savedUser.getJWT();
  
   //add the token to the cookie and send response back to user
   res.cookie("token", token, {
     httpsOnly: true,
     expires: new Date(Date.now() + 1000 * 60 * 60 * 24),
   });


    res.json({
      message: "User created successfully",
      data: savedUser,
    });

  } catch (err) {
    res.status(400).send(err.message);
  }
});


//login user
authRouter.post("/login", async (req, res) => {
    try {

      const { email, password } = req.body;
  
      const user = await User.findOne({ email: email });
  
      if (!user) {
        return res.status(404).send("Invalid email");
      }
  
      const isPasswordValid = await user.validatepassword(password);
  
      if (isPasswordValid) {
        //create a jwt token
  
        const token = await user.getJWT();
  
        //add the token to the cookie and send response back to user
        res.cookie("token", token, {
          httpsOnly: true,
          expires: new Date(Date.now() + 1000 * 60 * 60 * 24),
        });
  
       res.json({
          message: "User logged in successfully",
          data: user,
        });
       
      } else {
  
        res.status(401).send("Invalid password");
  
      }
    } catch (err) {
      res.status(400).send(err.message);
    }
  });

  //logout user
  authRouter.get("/logout", async (req, res) => {
    try {
      res.cookie("token",null, {
        expires: new Date(Date.now()),  //expire the cookie immediately
      });
      res.json({
        message: "User logged out successfully",
        
      });
    } catch (err) {
      res.status(400).send(err.message);
    }
  });

  module.exports = authRouter;