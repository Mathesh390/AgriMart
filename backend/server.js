import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/db.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(
        `AgriMart backend running on port ${PORT}`
      );
    });
  } catch (error) {
    console.log(error.message);
  }
}

startServer();