import express from "express";
import * as authController from "./auth.controller.js";

const authRouter = express();

authRouter.post("/register", authController.register);
authRouter.post("/usercheck", authController.checkname);

/*
// user login path
authRouter.post("/login", async (request, response) => {
  const { username, password } = request.body;

  if (!username || !password) {
    return response
      .status(400)
      .json({ error: "Username and password are required." });
  }

  try {
    const user = await User.findOne({ userName: username }).exec();
    console.log("user: ", user);

    if (!user) {
      return response
        .status(401)
        .json({ error: "Invalid username or password." });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return response
        .status(401)
        .json({ error: "Invalid username or password." });
    }

    return response.status(201).send(`user found: ${user.userName}`);
  } catch (error) {
    console.error("Login error:", error);
    return response.status(500).json({ error: "Internal server error." });
  }
});
*/

/*
//user register path
app.post("/register", async (request, response) => {
  const { username, password, password2 } = request.body;

  if (!username || !password || !password2) {
    console.log("Error creating user, empty fields");
    return response.status(400).send("all fields are required!");
  }

  if (password !== password2) {
    console.log("Error creating user, passwords didn't match");
    return response.status(400).send("Passwords do not match!");
  }

  try {
    const hashed = await bcrypt.hash(password, 10);

    const user = new User({ userName: username, password: hashed });
    await user.save();

    console.log("created account: ", username);
    response.send(`account ${username} registered!`);
  } catch (error) {
    if (error instanceof Error) {
      console.error("Error saving user:", error.message);
      response.status(500).send("Server error");
    } else {
      console.error("unknown error: ", error);
    }
  }
});
*/

export default authRouter;
