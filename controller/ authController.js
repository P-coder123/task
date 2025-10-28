const User = require("../models/User");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const { validationResult } = require("express-validator");

const createToken = (user, secret, expiresIn) => {
  return jwt.sign({ id: user._id, role: user.role }, secret, { expiresIn });
};

exports.register = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { name, email, password, role } = req.body;
    console.log(role);

    const existing = await User.find({ email });
    if (existing.length > 0) {
      return res.status(400).json({ message: "Email already in use" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = new User({
      name,
      email,
      password: hashedPassword,
      role: role == "admin" ? "admin" : "user",
    });

    const token = createToken(
      user,
      process.env.JWT_SECRET,
      process.env.JWT_EXPIRES || "1d"
    );

    await user.save();
    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    next(error);
  }
};




exports.login = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (user.length == 0) {
      return res.status(400).json({ message: "Invalid User name or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid User name or password" });
    }

    const token = createToken(
      user,
      process.env.JWT_SECRET,
      process.env.JWT_EXPIRES || "1d"
    );

    res.status(200).json(
      {
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
      { message: "Login  successfully" }
    );
  } catch (error) {
    next(error);
  }
};
