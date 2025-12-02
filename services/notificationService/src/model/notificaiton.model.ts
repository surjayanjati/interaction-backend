import mongoose, { Document, Schema } from "mongoose";

export interface Notification extends Document {
  senderId: string;
  content: string;
  title: string;
  imageUrl: string;
  receiverIds: [string];
  data: Record<string, any>;
}

const notificationSchema = new Schema<Notification>(
  {
    senderId: { type: String, required: true },
    content: { type: String, required: true },
    title: { type: String, required: true },
    imageUrl: { type: String },
    receiverIds: { type: [String] },
    data: { type: Schema.Types.Mixed }, // flexible key/value pairs
  },
  {
    timestamps: true, // adds createdAt and updatedAt
  }
);
notificationSchema.index({ senderId: 1 });

export const NotificationModel = mongoose.model<Notification>(
  "notification",
  notificationSchema
);
