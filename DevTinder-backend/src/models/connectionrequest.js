const mongoose = require("mongoose");

const connectionRequestSchema = new mongoose.Schema(
  {
    fromUserId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User", //reference to User model
    },
    toUserId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User", //reference to User model
    },
    status: {
      type: String,
      enum: {
        values: ["accepted", "interested", "rejected", "ignored"],
        message: `{VALUE} is incorrect status type`,
      },
    },
  },
  { timestamps: true }
);

connectionRequestSchema.index({ fromUserId: 1, toUserId: 1 });

connectionRequestSchema.pre("save", function (next) {

  const connectionrequest=this;

  //check if fromUserId and toUserId are same
  
  if(connectionrequest.fromUserId.equals(connectionrequest.toUserId)){
    throw new Error("fromUserId and toUserId cannot be same");
  }
  next();

});


const ConnectionRequestModel = mongoose.model(
  "ConnectionRequest",
  connectionRequestSchema
);

module.exports = ConnectionRequestModel;
