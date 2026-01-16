import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGOOSE_CONNECTIONTRING);
    console.log("Kết nối CSDL thành công");
  } catch (error) {
    console.error("Kết nối CSDL thất bại", error);
    process.exit(1);
  }
};
