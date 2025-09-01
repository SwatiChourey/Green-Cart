// server.js
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import "dotenv/config";
import connectDB from "./configs/db.js";
import userRouter from "./routes/UserRoute.js";
import sellerRouter from "./routes/SellerRoute.js";
import connectCloudinary from "./configs/cloudinary.js";

import cartRouter from "./routes/CartRouter.js";
import productRouter from "./routes/productRoute.js";
import orderRouter from "./routes/orderRoute.js";
import addressRouter from "./routes/addressRouter.js";

const app = express();
const port = process.env.PORT || 4000;

//  Middlewares
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: ["http://localhost:5173"],
    credentials: true,
  })
);

//  Routes
app.use("/api/user", userRouter); // IMPORTANT LINE
app.use ('/api/seller', sellerRouter)
app.use('/api/product', productRouter)
app.use('/api/cart', cartRouter)
app.use('/api/order',orderRouter)
app.use('/api/address',addressRouter)
//  Root
app.get("/", (req, res) => res.send("API is working"));
 await connectCloudinary()
//  DB & Start server
const startServer = async () => {
  await connectDB();
  app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
  });
};


startServer();
