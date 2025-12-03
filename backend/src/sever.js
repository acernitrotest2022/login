import express from "express";
import dotenv from "dotenv";
import { connectDataBase } from "./libs/dataBase.js";
import authRoute from "./routes/authRoute.js";
import cookieParser from "cookie-parser";
import userRoute from "./routes/userRoute.js";
import {protectedRoute} from "./middlewares/authMiddleware.js";
import cors from "cors";


dotenv.config();

// app express
const app = express();
const PORT = process.env.PORT;

// middlewares
app.use(express.json());
app.use(cookieParser());
app.use(cors({origin: process.env.CLIENT_URL, credentials: true}))


// routes public
app.use("/api/auth", authRoute);

// routes private
app.use(protectedRoute);
app.use("/api/users", userRoute)

// chay sever
connectDataBase().then(() => {
    app.listen(PORT, () => {
    console.log("Sever bat dau o cong" + " " + PORT);
})
})