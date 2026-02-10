import mongoose, { Schema, Model } from "mongoose";
import type { IUser } from '../types/user.js';
const UserSchema: Schema<IUser> = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    number: { type: String, required: true },
    password: { type: String, required: true },
  },
  { timestamps: true },
);

const User: Model<IUser> = mongoose.model<IUser>("User", UserSchema);

export default User;
