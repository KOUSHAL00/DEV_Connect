const validator = require("validator");

const validateSingupdata = (req) => {
  const { firstName, lastName, email, password, age, gender, skills } =
    req.body;
  const errors = {};
  if (!firstName) {
    errors.firstName = "First name is required";
  }
  if (!lastName) {
    errors.lastName = "Last name is required";
  }
  if (!email) {
    errors.email = "Email is required";
  } else if (!validator.isEmail(email)) {
    errors.email = "Invalid email format";
  }
  if (!password) {
    errors.password = "Password is required";
  } else if (password.length < 8) {
    errors.password = "Password must be at least 8 characters long";
  }
  if (!age) {
    errors.age = "Age is required";
  } else if (isNaN(age)) {
    errors.age = "Age must be a number";
  }
  if (!gender) {
    errors.gender = "Gender is required";
  }
  if (Object.keys(errors).length > 0) {
    throw new Error(JSON.stringify(errors));
  }
  return true;
};

const validateEditProfileData = (req) => {
try{
  const allowedEditFields = [
    "firstName",
    "lastName",
    "photourl",
    "gender",
    "age",
    "about",
    // "skills",
  ];

  const isEditAllowed = Object.keys(req.body).every((field) =>
    allowedEditFields.includes(field)
  );
  if (!isEditAllowed) {
    throw new Error("Invalid edit request");
  }
  return isEditAllowed;
}
catch(err){
  throw new Error(err.message);
}

};

module.exports = { validateSingupdata, validateEditProfileData };
