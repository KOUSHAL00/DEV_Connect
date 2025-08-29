const mongoose = require("mongoose");
const validator = require("validator");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const userSchema = mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
      min: 2,
      lowercase: true,
    },
    lastName: {
      type: String,
      trim: true,
      min: 2,
      lowercase: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      lowercase: true,
      validate: (value) => {
        if (!validator.isEmail(value)) throw new Error("Invalid email");
      },
    },
    password: {
      type: String,
      required: true,
      trim: true,
      min: 4,
      validate: (value) => {
        if (!validator.isStrongPassword(value))
          throw new Error("Password not strong enough");
      },
    },
    age: {
      type: Number,
      required: true,
      trim: true,
      min: 18,
      max: 100,
    },
    gender: {
      type: String,
      required: true,
      trim: true,
      enum:{
        values: ["male", "female", "other"],
        message:`{VALUE} is not a Gender type`
      }

      // valdate: (value) => {
      //   if (!["male", "female", "other"].includes(value))
      //     throw new Error("Invalid gender");
      // },
      
    },
    photourl: {
      type: String,
      trim: true,
      default:
        "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png",
      validate(value) {
        if (!validator.isURL(value)) throw new Error("Invalid photo url");
      },
    },
    skills: {
      type: [String],
      trim: true,
      default: ["Javascript", "React", "Node"],
    },
    about: {
      type: String,
      trim: true,
      default: "I am a developer",
    }
  },
  {
    timestamps: true,
  }
);


//create jwt token
userSchema.methods.getJWT = async function () {
  const user = this;
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY, {
    expiresIn: "1d",
  });
  return token;
};

//comparing password with hashed password

userSchema.methods.validatepassword = async function (passwordInputByUser) {
  const user = this;
  const passwordHash = user.password;
  const isMatch = await bcrypt.compare(passwordInputByUser, passwordHash);
  return isMatch;
};

module.exports = mongoose.model("User", userSchema);
