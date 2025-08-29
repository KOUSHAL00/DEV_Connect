const express = require('express');
const profileRouter = express.Router();
const { userauth } = require("../middlewares/Auth");
const {validateEditProfileData} = require("../utils/validate");

profileRouter.get("/profile/view", userauth, (req, res) => {
    try {
      //get the user from the request object which is set by the middleware Auth
      const user = req.user;
      res.json({
        message: "User data",
        data: user,
      });
      
    } catch (err) {
      res.status(400).send(err.message);
    }
  });

profileRouter.patch("/profile/edit", userauth, async(req, res) => {
 try{

  if (!validateEditProfileData(req)) {
    throw new Error("Invalid Edit Request");
  }
//get the user from the request object which is set by the middleware Auth
  const loggedInUser = req.user;

  Object.keys(req.body).forEach((key) => (loggedInUser[key] = req.body[key]));

   await loggedInUser.save();

  res.json({
    message: `${loggedInUser.firstName}, your profile updated successfuly`,
    data: loggedInUser,
  });
}
  catch(err){
    res.status(400).send(err.message);
  }

}
);

//forgot password


module.exports = profileRouter;
