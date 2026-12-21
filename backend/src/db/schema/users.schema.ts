import { model, Schema } from "mongoose";
import { IUser } from "../../types/user.types";

const UserSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
    },
    passwordHash: {
      type: String,
      required: true,
      select: false,
    },
    storageLimit: {
      type: Number,
      default: 200 * 1024 * 1024, // 200 MB,
      min: 0,
    },
    role: {
      type: String,
      enum: ["admin", "user"],
      default: "user",
    },
  },
  { timestamps: true },
);

const User = model<IUser>("User", UserSchema);
export default User;
