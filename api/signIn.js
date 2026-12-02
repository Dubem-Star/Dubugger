import connectDb from "./db.js";
import setCors from "./cors.js";
import { ChatHistory, User } from "../models.js";
import { v4 as uuidv4 } from "uuid";
import bcrypt from "bcrypt";

const signIn = async (req, res) => {
  try {
    setCors(res);
    if (req.method === "OPTIONS") {
      return res.status(200).end();
    }
    await connectDb();
    const { userData, userHistory, mode } = req.body;

    const user = await User.findOne({
      email: userData.email,
    });

    // IF USER IS LOGGING IN     // IF USER IS LOGGING IN     // IF USER IS LOGGING IN
    if (!user && mode === "Log in") {
      return res
        .status(404)
        .json({ status: false, message: "Invalid email or password" });
    }

    console.log(userData);

    if (mode === "Log in") {
      const isMatch = user
        ? await bcrypt.compare(userData.password, user.password)
        : false;

      if (!isMatch) {
        return res
          .status(400)
          .json({ status: false, message: "Invalid email or password" });
      } else {
        return res.status(200).json({
          status: true,
          message: "User logged in successfully",
          user: user,
        });
      }
    }

    // IF USER IS SIGNING UP     // IF USER IS SIGNING UP     // IF USER IS SIGNING UP

    if (user) {
      return res
        .status(409)
        .json({
          status: false,
          message: "An account with this email already exists.",
        });
    }
    const hashedPassword = await bcrypt.hash(userData.password, 10);

    await User.create({
      name: userData.name,
      email: userData.email,
      password: hashedPassword,
      messages: userHistory,
    });

    res
      .status(200)
      .json({ status: true, message: "User signed in successfully" });
  } catch (e) {
    console.error(e);
    if (e.code === 11000) {
      return res
        .status(409)
        .json({
          status: false,
          message: "An account with this email already exists.",
        });
    }

    return res
      .status(500)
      .json({ status: false, message: "Internal server error" });
  }
};

export default signIn;
