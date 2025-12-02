import mongoose, { Schema, Document } from "mongoose";

export interface USER extends Document {
  email: string;
  name: string;
  password: string;
  notificationTokenBrowser?: string;
  notificationTokenApp?: string;
  appleLoginIdentifier?: string;
  status: "active" | "inactive" | "dnd";
  profilePic: string;
}

const userSchema = new Schema<USER>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    notificationTokenBrowser: {
      type: String,
      default: "",
    },
    notificationTokenApp: {
      type: String,
      default: "",
    },
    appleLoginIdentifier: {
      type: String,
      default: "",
    },
    status: {
      type: String,

      default: "active",
    },
    profilePic: {
      type: String,
      required: false,
    },
  },
  {
    timestamps: true,
  }
);

export const UserModel = mongoose.model<USER>("User", userSchema);
