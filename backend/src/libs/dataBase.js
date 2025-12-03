import mongoose from "mongoose";

// ket noi mongodb
export const connectDataBase = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("Ket noi dataBase thanh cong!");
    } catch (error) {
        console.log("Ket noi dataBase that bai:", error);

    }

}