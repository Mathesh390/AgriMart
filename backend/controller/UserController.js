import User from "../model/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const registerUser =
  async (req, res, next) => {
    try {
      const hashPassword =
        await bcrypt.hash(
          req.body.password,
          10
        );

      const user =
        await User.create({
          name: req.body.name,
          email: req.body.email,
          password: hashPassword,
          role: req.body.role,
        });

      res.status(201).json({
        message:
          "User registered successfully",
        user,
      });
    } catch (err) {
      next(err);
    }
  };

export const loginUser =
  async (req, res, next) => {
    try {
      const user =
        await User.findOne({
          email: req.body.email,
        });

      if (!user) {
        return res.status(404).json({
          message:
            "User not found",
        });
      }

      const isMatch =
        await bcrypt.compare(
          req.body.password,
          user.password
        );

      if (!isMatch) {
        return res.status(401).json({
          message:
            "Invalid credentials",
        });
      }

      const token = jwt.sign(
        {
          id: user._id,
          role: user.role,
        },
        process.env.JWT_SECRET,
        {
          expiresIn: "1d",
        }
      );

      res.cookie(
        "token",
        token,
        {
          httpOnly: true,
          sameSite: "lax",
          secure: false,
          maxAge:
            24 * 60 * 60 * 1000,
        }
      );

      res.status(200).json({
        message:
          "Login successful",
      });
    } catch (err) {
      next(err);
    }
  };

export const getProfile =
  async (req, res) => {
    const user =
      await User.findById(
        req.user.id
      ).select("-password");

    res.json(user);
  };