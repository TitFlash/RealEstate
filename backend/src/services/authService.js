import User from "../models/User.js";
import bcrypt from "bcryptjs";
import generateToken from "../utils/generateToken.js";

const register = async (data) => {
  const { name, email, password } = data;

  if (!name || !email || !password) {
    throw new Error("Missing fields");
  }

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new Error("Email already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: "user"
  });

  return {
    message: "Register success",
    token: generateToken(user)
  };
};

const login = async (data) => {
  const { email, password } = data;

  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    throw new Error("User not found");
  }

  const match = await bcrypt.compare(password, user.password);

  if (!match) {
    throw new Error("Invalid password");
  }

  return {
    message: "Login success",
    token: generateToken(user)
  };
};

export default { register, login };