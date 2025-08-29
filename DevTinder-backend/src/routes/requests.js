const express = require("express");
const requestRouter = express.Router();
const { userauth } = require("../middlewares/Auth");
const ConnectionRequest = require("../models/connectionrequest");
const User = require("../models/user");

requestRouter.post(
  "/request/send/:status/:toUserId",
  userauth,
  async (req, res) => {
    try {
      //from middleware we get req.user
      const fromUserId = req.user._id;

      const toUserId = req.params.toUserId;
      const status = req.params.status;

      const allowedStatus = ["interested", "ignored"];
      if (!allowedStatus.includes(status)) {
        return res.status(400).json({
          message: "Invalid status type:" + status,
        });
      }

      const toUserIdExists = await User.findById(toUserId);
      if (!toUserIdExists) {
        return res.status(400).json({
          message: "User not found",
        });
      }

      //check if request already exists
      const existingConnectionRequest = await ConnectionRequest.findOne({
        //
        $or: [
          //fromUserId, toUserId are existing
          { fromUserId, toUserId },
          //fromUserId, toUserId are existing but reversed
          { fromUserId: toUserId, toUserId: fromUserId },
        ],
      });

      if (existingConnectionRequest) {
        return res.status(400).json({
          message: "ConnectionRequest already exists",
        });
      }

      //create new request
      const request = new ConnectionRequest({ fromUserId, toUserId, status });
      const data = await request.save();

      res.json({
        message:
          req.user.firstName + " is " + status + " " + toUserIdExists.firstName,
        data,
      });
    } catch (err) {
      res.status(400).send(err.message);
    }
  }
);

requestRouter.post(
  "/request/review/:status/:requestId",
  userauth,
  async (req, res) => {
    try {
      //validatate status
      //status:intrested
      //check if request exists , the request from user is interested in login user
      //if yes, update the status to accepted

      //from middleware we get req.user
      const loginUser = req.user;
      
      const requestId = req.params.requestId;
      const status = req.params.status;

      const allowedStatus = ["accepted", "rejected"];
      if (!allowedStatus.includes(status)) {
        return res.status(400).json({
          message: "Invalid status type:" + status,
        });
      }
      const connectionrequest = await ConnectionRequest.findOne({
         _id: requestId, 
         // then should pass _id  in the request from connection request collection

        //fromUserId: requestId, // then should pass fromUserId in the request from connection request collection
        
        toUserId: loginUser._id,
        status: "interested",
      });

      if (!connectionrequest) {
        return res.status(400).json({
          message: "ConnectionRequest not found",
        });
      }

      connectionrequest.status = status;

      await connectionrequest.save();

      res.json({
        message: "ConnectionRequest updated",
        data: connectionrequest,
      });
    } catch (err) {
      res.status(400).send(err.message);
    }
  }
);

module.exports = requestRouter;
