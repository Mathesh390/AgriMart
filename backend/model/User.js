import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  password: {
    type: String,
    required: true,
  },

  role: {
    type: String,
    enum: ["admin", "member", "customer", "farmer"],
    default: "customer",
  },

  location: {
    type: String,
    default: "",
    trim: true,
  },

  district: {
    type: String,
    default: "",
    trim: true,
  },

  contact: {
    type: String,
    default: "",
    trim: true,
  },
});

const User = mongoose.model("User", userSchema);

export default User;