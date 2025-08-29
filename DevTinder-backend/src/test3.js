
//get user by email
app.get("/user", async (req, res) => {
    try {
      const user = await User.findOne({ email: req.body.email });
  
      console.log(user);
      if (!user) {
        return res.status(404).send("User not found");
      } else {
        res.send(user);
      }
    } catch (err) {
      res.status(400).send(err.message);
    }
  });
  
  //Feed api -get all users
  app.get("/users", async (req, res) => {
    try {
      const users = await User.find();
      if (!users) {
        return res.status(404).send("No users found");
      }
      res.send(users);
    } catch (err) {
      res.status(400).send(err.message);
    }
  });
  
  //delete user by id
  app.delete("/user/:id", async (req, res) => {
    try {
      if (!req.params?.id) {
        return res.status(400).send("User id is required");
      }
  
      const user = await User.findByIdAndDelete(req.params?.id);
      if (!user) {
        return res.status(404).send("User not found");
      }
      res.send("User deleted successfully");
    } catch (err) {
      res.status(400).send(err.message);
    }
  });
  
  //update user by id
  app.patch("/user/:id", async (req, res) => {
    const userid = req.params?.id;
    const data = req.body;
    try {
      const ALLOWED_UPDATES = [
        "firstName",
        "lastName",
        "password",
        "age",
        "gender",
        "photourl",
        "skills",
      ];
  
      const updateallowed = Object.keys(data).every((k) =>
        ALLOWED_UPDATES.includes(k)
      );
  
      if (!updateallowed) {
        return res.status(400).send("update not allowed");
      }
  
      const user = await User.findByIdAndUpdate(userid, data, {
        runvalidators: true,
      });
  
      //it returns the before updated document ,want to return the updated document add options field make new:true
      console.log(user);
      if (!user) {
        return res.status(404).send("User not found");
      }
      res.send("User updated successfully");
    } catch (err) {
      res.status(400).send(err.message);
    }
  });
  
  //update user by email
  app.patch("/user", async (req, res) => {
    const email = req.query.email;
    const data = req.body;
  
    try {
      const ALLOWED_UPDATES = [
        "firstName",
        "lastName",
        "password",
        "age",
        "gender",
        "photourl",
        "skills",
      ];
      const updateallowed = Object.keys(data).every((k) =>
        ALLOWED_UPDATES.includes(k)
      );
      if (!updateallowed) {
        return res.status(400).send("update not allowed");
      }
  
      const user = await User.updateOne({ email: email }, data, {
        runvalidaators: true,
      });
  
      if (!user) {
        return res.status(404).send("User not found");
      }
      res.send("User updated successfully");
      console.log(user);
    } catch (err) {
      res.status(400).send(err.message);
    }
  });