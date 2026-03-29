import mongoose from "mongoose";

const StudentSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  collegeId: String
});

export default mongoose.models.Student ||
  mongoose.model("Student", StudentSchema);
