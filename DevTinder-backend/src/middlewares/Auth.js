const jwt = require("jsonwebtoken");
const User = require("../models/user");

const userauth = async(req, res, next) => {

  try {
    //take token from cookies
    const token = req.cookies.token;
    
    if (!token) {
      return res.status(401).send("please login");
    }

    const decodedobj = jwt.verify(token,process.env.JWT_SECRET_KEY);
    
    const _id  = decodedobj.id;
    
    const user = await User.findById(_id);
   
    if (!user) {
      return res.status(404).send("User not found");
    }

    req.user = user;
    next();
    
  }
  catch(err) {
    return res.status(401).send("Unauthorized "+err.message);
  }
};

module.exports = {
  userauth
};