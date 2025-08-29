const express= require("express");
const userRouter = express.Router();
const { userauth } = require("../middlewares/Auth");
const ConnectionRequest = require("../models/connectionrequest");
const User = require("../models/user");

const usersafedata=["firstName","lastName","photourl","about","skills","email","age","gender","_id"];

//get all pending requests
userRouter.get("/user/requests/received",userauth, async (req, res) => {

  try {
     const loginUser = req.user;
     const requests = await ConnectionRequest.find({
       toUserId: loginUser._id,
       status: "interested",
     }).populate("fromUserId",["firstName","lastName","photourl","about","skills","email"]); //write as string "firstName lastName"

     res.json({
       message: "Requests",
       data: requests,
     });
  } catch (err) {
    res.status(400).send(err.message);
  }
});

//get all connections
userRouter.get("/user/connections",userauth, async (req, res) => {
    try{
        const loginUser = req.user;
        const requests = await ConnectionRequest.find({
          $or: [
            { fromUserId: loginUser._id, status: "accepted" },
            { toUserId: loginUser._id, status: "accepted" },
          ],
        }).populate("fromUserId",usersafedata).populate("toUserId",usersafedata);

        const data=requests.map((row)=>{
            if(row.fromUserId._id.toString()===loginUser._id.toString()){
                return row.toUserId;
            }
            else{
                return row.fromUserId;
            }
        })

        res.json({
          message: "Connections",
          data: data,
        });

    }
    catch(err){
        res.status(400).send(err.message);
    }
});

//get all users
//user should see all the user cards except 
    //  - the user itself
    //  - the users that the user has already connected
    //  - the users that the user has already sent a request to
    //  - the users that the user has already received a request from
userRouter.get("/feed",userauth, async(req,res)=>{
  try{
    const loginUser=req.user;

    //for pagination
    const page=parseInt(req.query.page) || 1;
    let limit=parseInt(req.query.limit) || 10;
    limit=limit>50 ? 50 : limit;

    const skip=(page-1)*limit;

    const connectionrequests = await ConnectionRequest.find({
      $or: [
        { fromUserId: loginUser._id },
        { toUserId: loginUser._id },
      ],
    }).select("fromUserId toUserId");

    const hideusersfromfeed = new Set();

    connectionrequests.forEach((row)=>{
      hideusersfromfeed.add(row.fromUserId.toString());
      hideusersfromfeed.add(row.toUserId.toString());
    })

    const users = await User.find({
      $and: [
        { _id: { $ne: loginUser._id } },
        { _id: { $nin : Array.from(hideusersfromfeed) } },
      ]
    }).select(usersafedata).skip(skip).limit(limit); 
    
    res.json({
      message: "Feed",
      data: users,
    });
  }
  catch(err){
    res.status(400).send(err.message);
  }
})

module.exports = userRouter;